// state.js - Application state management

class WebBuilderState {
  constructor() {
    this.pages = [
      {
        id: 'page-1',
        name: 'Home',
        elements: []
      }
    ];
    this.currentPageId = 'page-1';
    this.selectedElement = null;
    this.elementIdCounter = 0;
    this.pageIdCounter = 1;
    this.history = [];
    this.historyIndex = -1;
    this.maxHistory = 50;
  }

  // Get current page
  getCurrentPage() {
    return this.pages.find(p => p.id === this.currentPageId);
  }

  // Get current page elements
  get elements() {
    const page = this.getCurrentPage();
    return page ? page.elements : [];
  }

  // Set current page elements
  set elements(newElements) {
    const page = this.getCurrentPage();
    if (page) {
      page.elements = newElements;
    }
  }

  // Switch to a different page
  switchPage(pageId) {
    const page = this.pages.find(p => p.id === pageId);
    if (page) {
      this.currentPageId = pageId;
      this.selectedElement = null;
      return true;
    }
    return false;
  }

  // Create a new page
  createPage(name = 'New Page') {
    const newPage = {
      id: `page-${++this.pageIdCounter}`,
      name: name,
      elements: []
    };
    this.pages.push(newPage);
    this.saveToLocalStorage();
    return newPage;
  }

  // Rename a page
  renamePage(pageId, newName) {
    const page = this.pages.find(p => p.id === pageId);
    if (page) {
      page.name = newName;
      this.saveToLocalStorage();
      return true;
    }
    return false;
  }

  // Delete a page
  deletePage(pageId) {
    if (this.pages.length <= 1) {
      alert('Cannot delete the last page!');
      return false;
    }

    const index = this.pages.findIndex(p => p.id === pageId);
    if (index !== -1) {
      this.pages.splice(index, 1);
      
      // Switch to another page if we deleted the current one
      if (this.currentPageId === pageId) {
        this.currentPageId = this.pages[0].id;
        this.selectedElement = null;
      }
      
      this.saveToLocalStorage();
      return true;
    }
    return false;
  }

  // Duplicate a page
  duplicatePage(pageId) {
    const page = this.pages.find(p => p.id === pageId);
    if (page) {
      const newPage = {
        id: `page-${++this.pageIdCounter}`,
        name: `${page.name} (Copy)`,
        elements: JSON.parse(JSON.stringify(page.elements)) // Deep clone
      };
      this.pages.push(newPage);
      this.saveToLocalStorage();
      return newPage;
    }
    return null;
  }

  // Create a new element
  createElement(type, parentId = null) {
    const definition = ELEMENT_DEFINITIONS[type];
    if (!definition) return null;

    const element = {
      id: `elem-${this.elementIdCounter++}`,
      type: type,
      tag: definition.tag,
      styles: { ...DEFAULT_ELEMENT_STYLES, ...(definition.defaultStyles || {}) },
      content: definition.hasContent ? definition.defaultContent : '',
      href: definition.hasHref ? '#' : '',
      src: definition.hasSrc ? (definition.isVideo || definition.isAudio || definition.isEmbed ? '' : 'https://via.placeholder.com/200') : '',
      level: definition.hasLevel ? 1 : null,
      parentId: parentId,
      responsive: {
        hideOnMobile: false,
        hideOnTablet: false,
        hideOnDesktop: false
      },
      customCSS: '', // Custom CSS field
      // Video properties
      videoControls: definition.isVideo ? true : undefined,
      videoAutoplay: definition.isVideo ? false : undefined,
      videoLoop: definition.isVideo ? false : undefined,
      videoMuted: definition.isVideo ? false : undefined,
      // Audio properties
      audioControls: definition.isAudio ? true : undefined,
      audioAutoplay: definition.isAudio ? false : undefined,
      audioLoop: definition.isAudio ? false : undefined
    };

    this.elements.push(element);
    this.saveHistory();
    this.saveToLocalStorage();
    return element;
  }

  // Get element by ID
  getElementById(id) {
    return this.elements.find(el => el.id === id);
  }

  // Update element properties
  updateElement(id, updates) {
    const element = this.getElementById(id);
    if (!element) return false;

    Object.keys(updates).forEach(key => {
      if (key === 'styles') {
        element.styles = { ...element.styles, ...updates.styles };
      } else {
        element[key] = updates[key];
      }
    });

    this.saveHistory();
    this.saveToLocalStorage();
    return true;
  }

  // Delete element and its children
  deleteElement(id) {
    const removeRecursive = (elementId) => {
      // Remove children first
      const children = this.elements.filter(el => el.parentId === elementId);
      children.forEach(child => removeRecursive(child.id));
      
      // Remove the element itself
      this.elements = this.elements.filter(el => el.id !== elementId);
    };

    removeRecursive(id);
    
    if (this.selectedElement && this.selectedElement.id === id) {
      this.selectedElement = null;
    }

    this.saveHistory();
    this.saveToLocalStorage();
  }

  // Duplicate element and its children
  duplicateElement(id) {
    const element = this.getElementById(id);
    if (!element) return null;

    // Create a mapping of old IDs to new IDs
    const idMap = {};

    // Recursive function to duplicate an element and its children
    const duplicateRecursive = (originalElement, newParentId) => {
      const newElement = {
        id: `elem-${this.elementIdCounter++}`,
        type: originalElement.type,
        tag: originalElement.tag,
        styles: { ...originalElement.styles },
        content: originalElement.content,
        href: originalElement.href,
        src: originalElement.src,
        level: originalElement.level,
        parentId: newParentId
      };

      // Store the mapping
      idMap[originalElement.id] = newElement.id;

      // Add to elements array
      this.elements.push(newElement);

      // Duplicate children
      const children = this.elements.filter(el => el.parentId === originalElement.id);
      children.forEach(child => {
        duplicateRecursive(child, newElement.id);
      });

      return newElement;
    };

    // Duplicate the element and all its descendants
    const duplicatedElement = duplicateRecursive(element, element.parentId);

    this.saveHistory();
    this.saveToLocalStorage();
    
    return duplicatedElement;
  }

  // Select an element
  selectElement(id) {
    this.selectedElement = this.getElementById(id);
    return this.selectedElement;
  }

  // Deselect current element
  deselectElement() {
    this.selectedElement = null;
  }

  // Get root elements (no parent)
  getRootElements() {
    return this.elements.filter(el => !el.parentId);
  }

  // Get children of an element
  getChildren(parentId) {
    return this.elements.filter(el => el.parentId === parentId);
  }

  // Clear all elements
  clearAll() {
    this.elements = [];
    this.selectedElement = null;
    this.saveHistory();
    this.saveToLocalStorage();
  }

  // History management for undo/redo
  saveHistory() {
    // Remove any history after current index (when making new changes after undo)
    this.history = this.history.slice(0, this.historyIndex + 1);
    
    // Add current state
    this.history.push(JSON.stringify({
      pages: this.pages,
      currentPageId: this.currentPageId,
      elementIdCounter: this.elementIdCounter,
      pageIdCounter: this.pageIdCounter
    }));
    
    // Limit history size
    if (this.history.length > this.maxHistory) {
      this.history.shift();
    } else {
      this.historyIndex++;
    }
  }

  // Undo
  undo() {
    if (this.historyIndex <= 0) return false;
    
    this.historyIndex--;
    const state = JSON.parse(this.history[this.historyIndex]);
    this.pages = state.pages;
    this.currentPageId = state.currentPageId;
    this.elementIdCounter = state.elementIdCounter;
    this.pageIdCounter = state.pageIdCounter;
    this.selectedElement = null;
    this.saveToLocalStorage();
    return true;
  }

  // Redo
  redo() {
    if (this.historyIndex >= this.history.length - 1) return false;
    
    this.historyIndex++;
    const state = JSON.parse(this.history[this.historyIndex]);
    this.pages = state.pages;
    this.currentPageId = state.currentPageId;
    this.elementIdCounter = state.elementIdCounter;
    this.pageIdCounter = state.pageIdCounter;
    this.selectedElement = null;
    this.saveToLocalStorage();
    return true;
  }

  // LocalStorage persistence
  saveToLocalStorage() {
    try {
      localStorage.setItem('webBuilderPages', JSON.stringify(this.pages));
      localStorage.setItem('webBuilderCurrentPage', this.currentPageId);
      localStorage.setItem('webBuilderElementCounter', this.elementIdCounter.toString());
      localStorage.setItem('webBuilderPageCounter', this.pageIdCounter.toString());
    } catch (e) {
      console.error('Failed to save to localStorage:', e);
    }
  }

  loadFromLocalStorage() {
    try {
      const savedPages = localStorage.getItem('webBuilderPages');
      const savedCurrentPage = localStorage.getItem('webBuilderCurrentPage');
      const elementCounter = localStorage.getItem('webBuilderElementCounter');
      const pageCounter = localStorage.getItem('webBuilderPageCounter');
      
      if (savedPages) {
        this.pages = JSON.parse(savedPages);
        this.currentPageId = savedCurrentPage || this.pages[0].id;
        this.elementIdCounter = elementCounter ? parseInt(elementCounter) : 0;
        this.pageIdCounter = pageCounter ? parseInt(pageCounter) : this.pages.length;
        this.saveHistory();
        return true;
      }
    } catch (e) {
      console.error('Failed to load from localStorage:', e);
    }
    return false;
  }

  // Export project as JSON
  exportProject() {
    return {
      pages: this.pages,
      currentPageId: this.currentPageId,
      version: '2.0',
      created: new Date().toISOString()
    };
  }

  // Import project from JSON
  importProject(projectData) {
    if (!projectData.pages) return false;
    
    this.pages = projectData.pages;
    this.currentPageId = projectData.currentPageId || this.pages[0].id;
    
    // Calculate counters
    this.elementIdCounter = 0;
    this.pages.forEach(page => {
      page.elements.forEach(el => {
        const id = parseInt(el.id.split('-')[1]);
        if (id > this.elementIdCounter) this.elementIdCounter = id;
      });
    });
    this.elementIdCounter++;
    
    this.pageIdCounter = this.pages.length;
    this.selectedElement = null;
    this.saveHistory();
    this.saveToLocalStorage();
    return true;
  }
}

// Create global state instance
const state = new WebBuilderState();

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { WebBuilderState, state };
}