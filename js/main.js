// main.js - Main application initialization and event handling

class WebBuilderApp {
  constructor() {
    // Initialize components
    this.state = new WebBuilderState();
    this.canvas = new CanvasRenderer(document.getElementById('canvas'));
    this.properties = new PropertiesPanel(document.getElementById('properties-panel'));
    this.exporter = new WebBuilderExporter(this.state);
    this.componentLibrary = new ComponentLibrary(this.state);
    
    // Get DOM elements
    this.elementSelect = document.getElementById('element-select');
    this.addElementBtn = document.getElementById('add-element-btn');
    this.duplicateElementBtn = document.getElementById('duplicate-element-btn');
    this.deleteElementBtn = document.getElementById('delete-element-btn');
    this.deselectBtn = document.getElementById('deselect-btn');
    this.clearCanvasBtn = document.getElementById('clear-canvas-btn');
    this.downloadBtn = document.getElementById('download-btn');
    this.saveProjectBtn = document.getElementById('save-project-btn');
    this.loadProjectBtn = document.getElementById('load-project-btn');
    this.componentSelect = document.getElementById('component-select');
    this.insertComponentBtn = document.getElementById('insert-component-btn');
    this.pageTabsContainer = document.getElementById('page-tabs');
    this.newPageBtn = document.getElementById('new-page-btn');
    
    this.init();
  }

  init() {
    // Load saved data
    console.log('Loading from localStorage...');
    this.state.loadFromLocalStorage();
    console.log('Current pages:', this.state.pages);
    console.log('Current page ID:', this.state.currentPageId);
    this.render();

    // Setup event listeners
    this.setupEventListeners();
    this.setupBreakpoints();
    this.setupCustomEvents();

    // Setup keyboard shortcuts
    this.setupKeyboardShortcuts();
  }

  setupEventListeners() {
    // Add element button
    this.addElementBtn.addEventListener('click', () => this.handleAddElement());

    // Delete element button
    this.deleteElementBtn.addEventListener('click', () => this.handleDeleteElement());

    // Duplicate element button
    if (this.duplicateElementBtn) {
      this.duplicateElementBtn.addEventListener('click', () => this.handleDuplicateElement());
    }

    // Deselect button
    this.deselectBtn.addEventListener('click', () => this.handleDeselect());

    // Clear canvas button
    this.clearCanvasBtn.addEventListener('click', () => this.handleClearCanvas());

    // Download button
    if (this.downloadBtn) {
      this.downloadBtn.addEventListener('click', () => this.handleDownload());
    }

    // Save project button
    if (this.saveProjectBtn) {
      this.saveProjectBtn.addEventListener('click', () => this.handleSaveProject());
    }

    // Load project button
    if (this.loadProjectBtn) {
      this.loadProjectBtn.addEventListener('click', () => this.handleLoadProject());
    }

    // Element select dropdown
    this.elementSelect.addEventListener('change', () => {
      this.addElementBtn.disabled = !this.elementSelect.value;
    });

    // Component select dropdown
    if (this.componentSelect) {
      this.componentSelect.addEventListener('change', () => {
        this.insertComponentBtn.disabled = !this.componentSelect.value;
      });
    }

    // Insert component button
    if (this.insertComponentBtn) {
      this.insertComponentBtn.addEventListener('click', () => this.handleInsertComponent());
      this.insertComponentBtn.disabled = true;
    }

    // New page button
    if (this.newPageBtn) {
      this.newPageBtn.addEventListener('click', () => this.handleNewPage());
    }
  }

  setupBreakpoints() {
    const breakpointBtns = document.querySelectorAll('.breakpoint-btn');
    
    breakpointBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        // Remove active class from all buttons
        breakpointBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const width = btn.dataset.width;
        
        if (width === 'custom') {
          const customWidth = prompt('Enter custom width (e.g., 1024px, 80%):', '1024px');
          if (customWidth) {
            this.canvas.setWidth(customWidth);
          }
        } else {
          this.canvas.setWidth(width);
        }
      });
    });
  }

  setupCustomEvents() {
    // Listen for element selection
    document.addEventListener('elementSelected', (e) => {
      this.handleElementSelect(e.detail.elementId);
    });

    // Listen for element updates
    document.addEventListener('elementUpdated', (e) => {
      this.handleElementUpdate(e.detail.elementId, e.detail.updates);
    });
  }

  setupKeyboardShortcuts() {
    document.addEventListener('keydown', (e) => {
      // Ctrl/Cmd + Z = Undo
      if ((e.ctrlKey || e.metaKey) && e.key === 'z' && !e.shiftKey) {
        e.preventDefault();
        this.handleUndo();
      }
      
      // Ctrl/Cmd + Shift + Z = Redo
      if ((e.ctrlKey || e.metaKey) && e.key === 'z' && e.shiftKey) {
        e.preventDefault();
        this.handleRedo();
      }

      // Ctrl/Cmd + D = Duplicate
      if ((e.ctrlKey || e.metaKey) && e.key === 'd' && this.state.selectedElement) {
        e.preventDefault();
        this.handleDuplicateElement();
      }

      // Delete key = Delete selected element
      if (e.key === 'Delete' && this.state.selectedElement) {
        e.preventDefault();
        this.handleDeleteElement();
      }

      // Escape = Deselect
      if (e.key === 'Escape') {
        e.preventDefault();
        this.handleDeselect();
      }
    });
  }

  // Handle adding new element
  handleAddElement() {
    const type = this.elementSelect.value;
    if (!type) return;

    const parentId = this.state.selectedElement ? this.state.selectedElement.id : null;
    const element = this.state.createElement(type, parentId);
    
    if (element) {
      this.state.selectElement(element.id);
      this.render();
      
      // Reset select dropdown
      this.elementSelect.value = '';
      this.addElementBtn.disabled = true;
    }
  }

  // Handle element selection
  handleElementSelect(elementId) {
    this.state.selectElement(elementId);
    this.render();
  }

  // Handle element update
  handleElementUpdate(elementId, updates) {
    this.state.updateElement(elementId, updates);
    // Only re-render canvas, NOT properties panel (to keep input focus)
    const selectedId = this.state.selectedElement ? this.state.selectedElement.id : null;
    this.canvas.render(this.state.elements, selectedId);
  }

  // Handle element deletion
  handleDeleteElement() {
    if (!this.state.selectedElement) return;
    
    if (confirm('Delete this element and all its children?')) {
      this.state.deleteElement(this.state.selectedElement.id);
      this.render();
    }
  }

  // Handle element duplication
  handleDuplicateElement() {
    if (!this.state.selectedElement) return;

    const duplicatedElement = this.state.duplicateElement(this.state.selectedElement.id);
    
    if (duplicatedElement) {
      // Select the duplicated element
      this.state.selectElement(duplicatedElement.id);
      this.render();
      this.showNotification('Element duplicated!');
    }
  }

  // Handle deselection
  handleDeselect() {
    this.state.deselectElement();
    this.render();
  }

  // Handle clear canvas
  handleClearCanvas() {
    if (confirm('Are you sure you want to clear the entire canvas?')) {
      this.state.clearAll();
      this.render();
    }
  }

  // Handle undo
  handleUndo() {
    if (this.state.undo()) {
      this.render();
      this.showNotification('Undo');
    }
  }

  // Handle redo
  handleRedo() {
    if (this.state.redo()) {
      this.render();
      this.showNotification('Redo');
    }
  }

  // Handle download
  async handleDownload() {
    if (this.state.elements.length === 0) {
      alert('Please add some elements before downloading!');
      return;
    }

    const projectName = prompt('Enter project name:', 'my-website');
    if (!projectName) return;

    this.showNotification('Generating files...');
    const success = await this.exporter.downloadProject(projectName);
    
    if (success) {
      this.showNotification('Download complete!');
    }
  }

  // Handle save project as JSON
  handleSaveProject() {
    if (this.state.elements.length === 0) {
      alert('Please add some elements before saving!');
      return;
    }

    const projectName = prompt('Enter project name:', 'project');
    if (!projectName) return;

    this.exporter.downloadJSON(projectName);
    this.showNotification('Project saved!');
  }

  // Handle load project from JSON
  handleLoadProject() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    
    input.onchange = (e) => {
      const file = e.target.files[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = (event) => {
        const project = this.exporter.importJSON(event.target.result);
        if (project) {
          this.state.importProject(project);
          this.render();
          this.showNotification('Project loaded!');
        }
      };
      reader.readAsText(file);
    };

    input.click();
  }

  // Handle insert component
  handleInsertComponent() {
    const componentName = this.componentSelect.value;
    console.log('Insert component clicked:', componentName);
    
    if (!componentName) {
      console.log('No component selected');
      return;
    }

    const parentId = this.state.selectedElement ? this.state.selectedElement.id : null;
    console.log('Parent ID:', parentId);
    
    const rootElement = this.componentLibrary.insertComponent(componentName, parentId);
    console.log('Root element created:', rootElement);
    
    if (rootElement) {
      this.render();
      this.showNotification(`${this.componentLibrary.components[componentName].name} inserted!`);
      
      // Reset component select
      this.componentSelect.value = '';
      this.insertComponentBtn.disabled = true;
    } else {
      console.error('Failed to create root element');
    }
  }

  // Handle new page
  handleNewPage() {
    const pageName = prompt('Enter page name:', 'New Page');
    if (!pageName) return;

    const newPage = this.state.createPage(pageName);
    this.state.switchPage(newPage.id);
    this.render();
    this.showNotification(`Page "${pageName}" created!`);
  }

  // Handle page switch
  handlePageSwitch(pageId) {
    this.state.switchPage(pageId);
    this.render();
  }

  // Handle page rename
  handlePageRename(pageId) {
    const page = this.state.pages.find(p => p.id === pageId);
    if (!page) return;

    const newName = prompt('Enter new page name:', page.name);
    if (!newName || newName === page.name) return;

    this.state.renamePage(pageId, newName);
    this.renderPageTabs();
    this.showNotification(`Page renamed to "${newName}"`);
  }

  // Handle page delete
  handlePageDelete(pageId) {
    const page = this.state.pages.find(p => p.id === pageId);
    if (!page) return;

    if (!confirm(`Delete page "${page.name}"?`)) return;

    if (this.state.deletePage(pageId)) {
      this.render();
      this.showNotification(`Page "${page.name}" deleted`);
    }
  }

  // Main render function
  render() {
    const selectedId = this.state.selectedElement ? this.state.selectedElement.id : null;
    
    // Render page tabs
    this.renderPageTabs();
    
    // Render canvas
    this.canvas.render(this.state.elements, selectedId);
    
    // Render properties panel
    this.properties.render(this.state.selectedElement);
    
    // Update delete button visibility
    this.deleteElementBtn.style.display = this.state.selectedElement ? 'block' : 'none';
    this.duplicateElementBtn.style.display = this.state.selectedElement ? 'block' : 'none';
  }

  // Render page tabs
  renderPageTabs() {
    console.log('Rendering page tabs...');
    console.log('Page tabs container:', this.pageTabsContainer);
    
    if (!this.pageTabsContainer) {
      console.error('Page tabs container not found!');
      return;
    }

    let html = '';
    this.state.pages.forEach(page => {
      const isActive = page.id === this.state.currentPageId;
      html += `
        <div class="page-tab ${isActive ? 'active' : ''}" data-page-id="${page.id}">
          <span class="page-tab-name" data-page-id="${page.id}">${page.name}</span>
          ${this.state.pages.length > 1 ? `<span class="page-tab-close" data-page-id="${page.id}">×</span>` : ''}
        </div>
      `;
    });

    console.log('Setting page tabs HTML:', html);
    this.pageTabsContainer.innerHTML = html;

    // Attach event listeners
    this.pageTabsContainer.querySelectorAll('.page-tab-name').forEach(tab => {
      tab.addEventListener('click', (e) => {
        this.handlePageSwitch(e.target.dataset.pageId);
      });
      tab.addEventListener('dblclick', (e) => {
        e.stopPropagation();
        this.handlePageRename(e.target.dataset.pageId);
      });
    });

    this.pageTabsContainer.querySelectorAll('.page-tab-close').forEach(closeBtn => {
      closeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.handlePageDelete(e.target.dataset.pageId);
      });
    });
  }

  // Show temporary notification (for undo/redo feedback)
  showNotification(message) {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
      position: fixed;
      bottom: 20px;
      right: 20px;
      background: #333;
      color: white;
      padding: 12px 24px;
      border-radius: 4px;
      font-size: 14px;
      z-index: 1000;
      animation: fadeInOut 1s ease-in-out;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => notification.remove(), 1000);
  }
}

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  window.app = new WebBuilderApp();
});

// Add CSS animation for notifications
const style = document.createElement('style');
style.textContent = `
  @keyframes fadeInOut {
    0% { opacity: 0; transform: translateY(10px); }
    20% { opacity: 1; transform: translateY(0); }
    80% { opacity: 1; transform: translateY(0); }
    100% { opacity: 0; transform: translateY(-10px); }
  }
`;
document.head.appendChild(style);

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { WebBuilderApp };
}