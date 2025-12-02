// canvas.js - Canvas rendering and element creation

class CanvasRenderer {
  constructor(canvasElement) {
    this.canvas = canvasElement;
  }

  // Main render function - recreates entire canvas
  render(elements, selectedElementId = null) {
    // Clear canvas
    this.canvas.innerHTML = '';

    // Show empty state if no elements
    if (elements.length === 0) {
      this.canvas.innerHTML = '<div class="empty-state">Click "Add Element" to start building →</div>';
      return;
    }

    // Render root elements (no parent)
    const rootElements = elements.filter(el => !el.parentId);
    rootElements.forEach(element => {
      const domElement = this.createDOMElement(element, elements, selectedElementId);
      this.canvas.appendChild(domElement);
    });
  }

  // Create a DOM element from data
  createDOMElement(element, allElements, selectedElementId) {
    const definition = ELEMENT_DEFINITIONS[element.type];
    
    // Handle heading level changes
    let tag = element.tag;
    if (definition.hasLevel && element.level) {
      tag = `h${element.level}`;
    }

    const el = document.createElement(tag);
    el.className = 'canvas-element';
    el.dataset.id = element.id;
    el.dataset.type = element.type;
    
    // Add selected class
    if (selectedElementId && selectedElementId === element.id) {
      el.classList.add('selected');
    }

    // Apply styles
    this.applyStyles(el, element.styles);

    // Apply custom CSS (overrides styles above)
    if (element.customCSS) {
      this.applyCustomCSS(el, element.customCSS);
    }

    // Set content based on element type
    this.setElementContent(el, element, definition);

    // Add children recursively
    const children = allElements.filter(child => child.parentId === element.id);
    children.forEach(child => {
      el.appendChild(this.createDOMElement(child, allElements, selectedElementId));
    });

    // Add click handler for selection
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      
      // Prevent default for links
      if (e.target.tagName === 'A') {
        e.preventDefault();
      }
      
      // Trigger selection event
      const event = new CustomEvent('elementSelected', { 
        detail: { elementId: element.id } 
      });
      document.dispatchEvent(event);
    });

    return el;
  }

  // Apply styles to DOM element
  applyStyles(domElement, styles) {
    Object.entries(styles).forEach(([key, value]) => {
      if (value && value !== 'auto' && value !== '0' && value !== 'transparent' && value !== 'inherit') {
        domElement.style[key] = value;
      }
    });
    
    // Set default sizes for media elements if not specified
    if (domElement.tagName === 'VIDEO' && !styles.width) {
      domElement.style.width = '400px';
      domElement.style.height = 'auto';
    }
    if (domElement.tagName === 'AUDIO' && !styles.width) {
      domElement.style.width = '300px';
    }
    if (domElement.tagName === 'IFRAME' && !styles.width) {
      domElement.style.width = '560px';
      domElement.style.height = '315px';
    }
  }

  // Apply custom CSS to element
  applyCustomCSS(domElement, customCSS) {
    if (!customCSS || customCSS.trim() === '') return;
    
    try {
      // Parse and apply custom CSS
      const rules = customCSS.split(';').filter(rule => rule.trim());
      rules.forEach(rule => {
        const [property, value] = rule.split(':').map(s => s.trim());
        if (property && value) {
          // Convert kebab-case to camelCase for JS
          const camelProperty = property.replace(/-([a-z])/g, g => g[1].toUpperCase());
          domElement.style[camelProperty] = value;
        }
      });
    } catch (error) {
      console.warn('Custom CSS error:', error);
    }
  }

  // Set element content based on type
  setElementContent(domElement, element, definition) {
    if (definition.hasContent) {
      domElement.textContent = element.content || definition.defaultContent;
    }

    if (definition.hasHref) {
      domElement.href = element.href || '#';
      domElement.target = '_blank'; // Open links in new tab
    }

    if (definition.hasSrc) {
      domElement.src = element.src || 'https://via.placeholder.com/200';
      domElement.alt = element.content || 'Image';
    }

    if (definition.isList) {
      // Add default list item if empty
      if (domElement.children.length === 0) {
        const li = document.createElement('li');
        li.textContent = 'List item';
        li.style.marginLeft = '20px';
        domElement.appendChild(li);
      }
    }
  }

  // Update canvas width (for responsive breakpoints)
  setWidth(width) {
    this.canvas.style.width = width;
  }

  // Highlight element on hover (for future drag/drop)
  highlightElement(elementId) {
    const element = this.canvas.querySelector(`[data-id="${elementId}"]`);
    if (element) {
      element.classList.add('highlight');
    }
  }

  // Remove highlight
  removeHighlight(elementId) {
    const element = this.canvas.querySelector(`[data-id="${elementId}"]`);
    if (element) {
      element.classList.remove('highlight');
    }
  }

  // Clear all highlights
  clearHighlights() {
    this.canvas.querySelectorAll('.highlight').forEach(el => {
      el.classList.remove('highlight');
    });
  }
}

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { CanvasRenderer };
}