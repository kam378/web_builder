// tree.js - Element tree view component

class ElementTreeView {
  constructor(containerElement, state) {
    this.container = containerElement;
    this.state = state;
    this.expandedNodes = new Set(); // Track which nodes are expanded
  }

  // Render the complete tree
  render() {
    console.log('Tree render called, elements:', this.state.elements.length);
    
    if (this.state.elements.length === 0) {
      this.container.innerHTML = '<div class="tree-empty">No elements yet</div>';
      return;
    }

    const rootElements = this.state.getRootElements();
    console.log('Root elements:', rootElements.length);
    
    let html = '<div class="element-tree">';
    rootElements.forEach(element => {
      html += this.renderNode(element, 0);
    });
    html += '</div>';

    console.log('Setting tree HTML');
    this.container.innerHTML = html;
    this.attachEventListeners();
  }

  // Render a single tree node and its children
  renderNode(element, depth) {
    const definition = ELEMENT_DEFINITIONS[element.type];
    const children = this.state.getChildren(element.id);
    const hasChildren = children.length > 0;
    const isExpanded = this.expandedNodes.has(element.id);
    const isSelected = this.state.selectedElement && this.state.selectedElement.id === element.id;

    // Get display text
    let displayText = definition.label;
    if (element.content) {
      const preview = element.content.substring(0, 30);
      displayText += `: "${preview}${element.content.length > 30 ? '...' : ''}"`;
    }

    // Build node HTML
    let html = `
      <div class="tree-node ${isSelected ? 'selected' : ''}" style="margin-left: ${depth * 20}px;">
        <div class="tree-node-content" data-element-id="${element.id}">
          ${hasChildren ? `
            <span class="tree-toggle" data-element-id="${element.id}">
              ${isExpanded ? '▼' : '▶'}
            </span>
          ` : '<span class="tree-spacer"></span>'}
          
          <span class="tree-icon">${this.getElementIcon(element.type)}</span>
          <span class="tree-label">${displayText}</span>
        </div>
    `;

    // Render children if expanded
    if (hasChildren && isExpanded) {
      html += '<div class="tree-children">';
      children.forEach(child => {
        html += this.renderNode(child, depth + 1);
      });
      html += '</div>';
    }

    html += '</div>';

    return html;
  }

  // Get icon for element type
  getElementIcon(type) {
    const icons = {
      header: '📋',
      footer: '📋',
      nav: '🧭',
      section: '📦',
      article: '📄',
      div: '□',
      span: '▭',
      heading: '📰',
      paragraph: '¶',
      link: '🔗',
      button: '🔘',
      image: '🖼️',
      ul: '• ',
      ol: '1.'
    };
    return icons[type] || '○';
  }

  // Attach click event listeners
  attachEventListeners() {
    // Toggle expand/collapse
    this.container.querySelectorAll('.tree-toggle').forEach(toggle => {
      toggle.addEventListener('click', (e) => {
        e.stopPropagation();
        const elementId = e.target.dataset.elementId;
        this.toggleNode(elementId);
      });
    });

    // Select element
    this.container.querySelectorAll('.tree-node-content').forEach(node => {
      node.addEventListener('click', (e) => {
        const elementId = e.currentTarget.dataset.elementId;
        this.selectElement(elementId);
      });
    });
  }

  // Toggle node expansion
  toggleNode(elementId) {
    if (this.expandedNodes.has(elementId)) {
      this.expandedNodes.delete(elementId);
    } else {
      this.expandedNodes.add(elementId);
    }
    this.render();
  }

  // Select element
  selectElement(elementId) {
    const event = new CustomEvent('elementSelected', { 
      detail: { elementId } 
    });
    document.dispatchEvent(event);
  }

  // Expand all nodes
  expandAll() {
    this.state.elements.forEach(element => {
      this.expandedNodes.add(element.id);
    });
    this.render();
  }

  // Collapse all nodes
  collapseAll() {
    this.expandedNodes.clear();
    this.render();
  }

  // Auto-expand to show selected element
  expandToElement(elementId) {
    let element = this.state.getElementById(elementId);
    
    // Expand all parents
    while (element && element.parentId) {
      this.expandedNodes.add(element.parentId);
      element = this.state.getElementById(element.parentId);
    }
    
    this.render();
  }
}

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { ElementTreeView };
}