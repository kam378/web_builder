// properties.js - Properties panel rendering and updates

class PropertiesPanel {
  constructor(panelElement) {
    this.panel = panelElement;
    this.currentElement = null;
  }

  // Render properties for selected element
  render(element) {
    if (!element) {
      this.renderEmpty();
      return;
    }

    this.currentElement = element;
    const definition = ELEMENT_DEFINITIONS[element.type];
    
    console.log('Rendering properties for:', element.type, definition);
    
    let html = `<h4 style="color: var(--secondary-color); margin-bottom: 20px; font-size: 16px;">
      ${definition.label} Properties
    </h4>`;

    // Content input (for text elements)
    if (definition.hasContent) {
      html += this.renderContentSection(element);
    }

    // Heading level selector
    if (definition.hasLevel) {
      html += this.renderLevelSection(element);
    }

    // Link URL input
    if (definition.hasHref) {
      html += this.renderHrefSection(element);
    }

    // Image source input
    if (definition.hasSrc) {
      html += this.renderSrcSection(element);
    }

    // Dimensions
    html += this.renderDimensionsSection(element);

    // Advanced Sizing
    html += this.renderAdvancedSizingSection(element);

    // Colors
    html += this.renderColorsSection(element);

    // Typography
    html += this.renderTypographySection(element);

    // Advanced Typography
    html += this.renderAdvancedTypographySection(element);

    // Borders & Effects
    html += this.renderBordersSection(element);

    // Layout
    html += this.renderLayoutSection(element);

    // Advanced Properties
    html += this.renderAdvancedPropertiesSection(element);

    // Flexbox (only show if display is flex)
    if (element.styles.display === 'flex') {
      html += this.renderFlexboxSection(element);
    }

    // Margin
    html += this.renderSpacingSection('Margin', 'margin', element);

    // Padding
    html += this.renderSpacingSection('Padding', 'padding', element);

    // Responsive Settings
    html += this.renderResponsiveSection(element);

    // Custom CSS Editor
    html += this.renderCustomCSSSection(element);

    this.panel.innerHTML = html;
    this.attachEventListeners();
  }

  // Render empty state
  renderEmpty() {
    this.currentElement = null;
    this.panel.innerHTML = `
      <div class="no-element-message">
        Select an element to edit its properties
      </div>
    `;
  }

  // Render content section
  renderContentSection(element) {
    return `
      <div class="property-group">
        <h4>Content</h4>
        <div class="property-row">
          <label>Text:</label>
          <input type="text" data-property="content" value="${this.escapeHtml(element.content || '')}" />
        </div>
      </div>
    `;
  }

  // Render heading level section
  renderLevelSection(element) {
    const levels = [1, 2, 3, 4, 5, 6];
    const options = levels.map(level => 
      `<option value="${level}" ${element.level === level ? 'selected' : ''}>H${level}</option>`
    ).join('');

    return `
      <div class="property-group">
        <h4>Heading Level</h4>
        <div class="property-row">
          <label>Level:</label>
          <select data-property="level">${options}</select>
        </div>
      </div>
    `;
  }

  // Render link href section
  renderHrefSection(element) {
    return `
      <div class="property-group">
        <h4>Link</h4>
        <div class="property-row">
          <label>URL:</label>
          <input type="text" data-property="href" value="${this.escapeHtml(element.href || '')}" placeholder="https://example.com" />
        </div>
      </div>
    `;
  }

  // Render image src section
  renderSrcSection(element) {
    return `
      <div class="property-group">
        <h4>Image</h4>
        <div class="property-row">
          <label>Source URL:</label>
          <input type="text" data-property="src" value="${this.escapeHtml(element.src || '')}" placeholder="https://example.com/image.jpg" />
        </div>
      </div>
    `;
  }

  // Render dimensions section
  renderDimensionsSection(element) {
    return `
      <div class="property-group">
        <h4>Dimensions</h4>
        <div class="property-row">
          <label>Width:</label>
          <input type="text" data-property="styles.width" value="${element.styles.width || ''}" placeholder="auto, 100px, 50%, 100vw" />
        </div>
        <div class="property-row">
          <label>Height:</label>
          <input type="text" data-property="styles.height" value="${element.styles.height || ''}" placeholder="auto, 100px, 50vh" />
        </div>
      </div>
    `;
  }

  // Render advanced sizing section
  renderAdvancedSizingSection(element) {
    return `
      <div class="property-group">
        <h4>Min/Max Sizing</h4>
        <div class="property-row">
          <label>Min Width:</label>
          <input type="text" data-property="styles.minWidth" value="${element.styles.minWidth || ''}" placeholder="0, 300px" />
        </div>
        <div class="property-row">
          <label>Max Width:</label>
          <input type="text" data-property="styles.maxWidth" value="${element.styles.maxWidth || ''}" placeholder="none, 1200px" />
        </div>
        <div class="property-row">
          <label>Min Height:</label>
          <input type="text" data-property="styles.minHeight" value="${element.styles.minHeight || ''}" placeholder="0, 200px" />
        </div>
        <div class="property-row">
          <label>Max Height:</label>
          <input type="text" data-property="styles.maxHeight" value="${element.styles.maxHeight || ''}" placeholder="none, 600px" />
        </div>
      </div>
    `;
  }

  // Render colors section
  renderColorsSection(element) {
    const bgColor = element.styles.backgroundColor || '#ffffff';
    const textColor = element.styles.color || '#000000';

    return `
      <div class="property-group">
        <h4>Colors</h4>
        <div class="property-row">
          <label>Background:</label>
          <div class="color-input-group">
            <input type="text" data-property="styles.backgroundColor" value="${element.styles.backgroundColor || ''}" placeholder="transparent, #fff, rgb()" />
            <input type="color" data-property-color="styles.backgroundColor" value="${this.normalizeColor(bgColor)}" />
          </div>
        </div>
        <div class="property-row">
          <label>Text Color:</label>
          <div class="color-input-group">
            <input type="text" data-property="styles.color" value="${element.styles.color || ''}" placeholder="inherit, #000" />
            <input type="color" data-property-color="styles.color" value="${this.normalizeColor(textColor)}" />
          </div>
        </div>
      </div>
    `;
  }

  // Render spacing section (margin or padding)
  renderSpacingSection(title, prefix, element) {
    const sides = ['Top', 'Right', 'Bottom', 'Left'];
    
    const rows = sides.map(side => {
      const property = `${prefix}${side}`;
      const value = element.styles[property] || '';
      
      return `
        <div class="property-row">
          <label>${side}:</label>
          <input type="text" data-property="styles.${property}" value="${value}" placeholder="0, 10px, 1rem" />
        </div>
      `;
    }).join('');

    return `
      <div class="property-group">
        <h4>${title}</h4>
        <div class="spacing-grid">
          ${rows}
        </div>
      </div>
    `;
  }

  // Render typography section
  renderTypographySection(element) {
    const fontFamilyOptions = FONT_FAMILIES.map(font => 
      `<option value="${font.value}" ${element.styles.fontFamily === font.value ? 'selected' : ''}>${font.label}</option>`
    ).join('');

    const fontWeightOptions = FONT_WEIGHTS.map(weight => 
      `<option value="${weight.value}" ${element.styles.fontWeight === weight.value ? 'selected' : ''}>${weight.label}</option>`
    ).join('');

    const textAlignOptions = TEXT_ALIGNS.map(align => 
      `<option value="${align.value}" ${element.styles.textAlign === align.value ? 'selected' : ''}>${align.label}</option>`
    ).join('');

    return `
      <div class="property-group">
        <h4>Typography</h4>
        <div class="property-row">
          <label>Font Size:</label>
          <input type="text" data-property="styles.fontSize" value="${element.styles.fontSize || ''}" placeholder="16px, 1rem, 1.2em" />
        </div>
        <div class="property-row">
          <label>Font Family:</label>
          <select data-property="styles.fontFamily">${fontFamilyOptions}</select>
        </div>
        <div class="property-row">
          <label>Font Weight:</label>
          <select data-property="styles.fontWeight">${fontWeightOptions}</select>
        </div>
        <div class="property-row">
          <label>Text Align:</label>
          <select data-property="styles.textAlign">${textAlignOptions}</select>
        </div>
        <div class="property-row">
          <label>Line Height:</label>
          <input type="text" data-property="styles.lineHeight" value="${element.styles.lineHeight || ''}" placeholder="1.5, 24px" />
        </div>
      </div>
    `;
  }

  // Render advanced typography section
  renderAdvancedTypographySection(element) {
    const textTransformOptions = TEXT_TRANSFORM_VALUES.map(transform => 
      `<option value="${transform.value}" ${element.styles.textTransform === transform.value ? 'selected' : ''}>${transform.label}</option>`
    ).join('');

    const textDecorationOptions = TEXT_DECORATION_VALUES.map(decoration => 
      `<option value="${decoration.value}" ${element.styles.textDecoration === decoration.value ? 'selected' : ''}>${decoration.label}</option>`
    ).join('');

    return `
      <div class="property-group">
        <h4>Advanced Typography</h4>
        <div class="property-row">
          <label>Letter Spacing:</label>
          <input type="text" data-property="styles.letterSpacing" value="${element.styles.letterSpacing || ''}" placeholder="normal, 1px, 0.1em" />
        </div>
        <div class="property-row">
          <label>Text Transform:</label>
          <select data-property="styles.textTransform">${textTransformOptions}</select>
        </div>
        <div class="property-row">
          <label>Text Decoration:</label>
          <select data-property="styles.textDecoration">${textDecorationOptions}</select>
        </div>
      </div>
    `;
  }

  // Render borders section
  renderBordersSection(element) {
    return `
      <div class="property-group">
        <h4>Borders & Effects</h4>
        <div class="property-row">
          <label>Border:</label>
          <input type="text" data-property="styles.border" value="${element.styles.border || ''}" placeholder="1px solid #000" />
        </div>
        <div class="property-row">
          <label>Border Radius:</label>
          <input type="text" data-property="styles.borderRadius" value="${element.styles.borderRadius || ''}" placeholder="5px, 50%" />
        </div>
        <div class="property-row">
          <label>Box Shadow:</label>
          <input type="text" data-property="styles.boxShadow" value="${element.styles.boxShadow || ''}" placeholder="0 2px 4px rgba(0,0,0,0.1)" />
        </div>
      </div>
    `;
  }

  // Render layout section
  renderLayoutSection(element) {
    const displayOptions = DISPLAY_VALUES.map(display => 
      `<option value="${display.value}" ${element.styles.display === display.value ? 'selected' : ''}>${display.label}</option>`
    ).join('');

    const positionOptions = POSITION_VALUES.map(position => 
      `<option value="${position.value}" ${element.styles.position === position.value ? 'selected' : ''}>${position.label}</option>`
    ).join('');

    return `
      <div class="property-group">
        <h4>Layout</h4>
        <div class="property-row">
          <label>Display:</label>
          <select data-property="styles.display" id="display-select">${displayOptions}</select>
        </div>
        <div class="property-row">
          <label>Position:</label>
          <select data-property="styles.position">${positionOptions}</select>
        </div>
      </div>
    `;
  }

  // Render advanced properties section
  renderAdvancedPropertiesSection(element) {
    const cursorOptions = CURSOR_VALUES.map(cursor => 
      `<option value="${cursor.value}" ${element.styles.cursor === cursor.value ? 'selected' : ''}>${cursor.label}</option>`
    ).join('');

    const overflowOptions = OVERFLOW_VALUES.map(overflow => 
      `<option value="${overflow.value}" ${element.styles.overflow === overflow.value ? 'selected' : ''}>${overflow.label}</option>`
    ).join('');

    const overflowXOptions = OVERFLOW_VALUES.map(overflow => 
      `<option value="${overflow.value}" ${element.styles.overflowX === overflow.value ? 'selected' : ''}>${overflow.label}</option>`
    ).join('');

    const overflowYOptions = OVERFLOW_VALUES.map(overflow => 
      `<option value="${overflow.value}" ${element.styles.overflowY === overflow.value ? 'selected' : ''}>${overflow.label}</option>`
    ).join('');

    const objectFitOptions = OBJECT_FIT_VALUES.map(fit => 
      `<option value="${fit.value}" ${element.styles.objectFit === fit.value ? 'selected' : ''}>${fit.label}</option>`
    ).join('');

    return `
      <div class="property-group">
        <h4>Advanced Properties</h4>
        <div class="property-row">
          <label>Opacity:</label>
          <input type="text" data-property="styles.opacity" value="${element.styles.opacity || ''}" placeholder="1 (0 to 1)" />
        </div>
        <div class="property-row">
          <label>Z-Index:</label>
          <input type="text" data-property="styles.zIndex" value="${element.styles.zIndex || ''}" placeholder="auto, 1, 10, 100" />
        </div>
        <div class="property-row">
          <label>Cursor:</label>
          <select data-property="styles.cursor">${cursorOptions}</select>
        </div>
        <div class="property-row">
          <label>Overflow:</label>
          <select data-property="styles.overflow">${overflowOptions}</select>
        </div>
        <div class="property-row">
          <label>Overflow X:</label>
          <select data-property="styles.overflowX">${overflowXOptions}</select>
        </div>
        <div class="property-row">
          <label>Overflow Y:</label>
          <select data-property="styles.overflowY">${overflowYOptions}</select>
        </div>
        ${element.type === 'image' ? `
        <div class="property-row">
          <label>Object Fit:</label>
          <select data-property="styles.objectFit">${objectFitOptions}</select>
        </div>
        ` : ''}
      </div>
    `;
  }

  // Render responsive section
  renderResponsiveSection(element) {
    const responsive = element.responsive || { hideOnMobile: false, hideOnTablet: false, hideOnDesktop: false };

    return `
      <div class="property-group" style="background: rgba(255, 165, 0, 0.05); padding: 15px; border-radius: 5px;">
        <h4>📱 Responsive Visibility</h4>
        <div class="property-row">
          <label style="display: flex; align-items: center; gap: 8px; cursor: pointer;">
            <input type="checkbox" data-property="responsive.hideOnMobile" ${responsive.hideOnMobile ? 'checked' : ''} />
            Hide on Mobile (≤768px)
          </label>
        </div>
        <div class="property-row">
          <label style="display: flex; align-items: center; gap: 8px; cursor: pointer;">
            <input type="checkbox" data-property="responsive.hideOnTablet" ${responsive.hideOnTablet ? 'checked' : ''} />
            Hide on Tablet (769-1024px)
          </label>
        </div>
        <div class="property-row">
          <label style="display: flex; align-items: center; gap: 8px; cursor: pointer;">
            <input type="checkbox" data-property="responsive.hideOnDesktop" ${responsive.hideOnDesktop ? 'checked' : ''} />
            Hide on Desktop (≥1025px)
          </label>
        </div>
      </div>
    `;
  }

  // Render custom CSS section
  renderCustomCSSSection(element) {
    return `
      <div class="property-group" style="background: rgba(138, 43, 226, 0.05); padding: 15px; border-radius: 5px; border: 2px solid rgba(138, 43, 226, 0.2);">
        <h4>⚡ Advanced: Custom CSS</h4>
        <p style="font-size: 11px; color: #888; margin-bottom: 10px;">
          Write raw CSS for this element. Overrides visual properties above.
        </p>
        <textarea 
          id="custom-css-input"
          data-property="customCSS"
          placeholder="/* Example:
transform: rotate(5deg);
transition: all 0.3s ease;
box-shadow: 0 8px 16px rgba(0,0,0,0.2);
*/"
          style="
            width: 100%;
            min-height: 120px;
            padding: 10px;
            font-family: 'Courier New', monospace;
            font-size: 13px;
            background: #1e1e1e;
            color: #d4d4d4;
            border: 1px solid var(--primary-color);
            border-radius: 4px;
            resize: vertical;
          "
        >${element.customCSS || ''}</textarea>
        <p style="font-size: 10px; color: #666; margin-top: 5px;">
          💡 Tip: Use transform, transition, animation, filters, and any CSS property!
        </p>
      </div>
    `;
  }

  // Render flexbox section
  renderFlexboxSection(element) {
    const flexDirectionOptions = FLEX_DIRECTION_VALUES.map(dir => 
      `<option value="${dir.value}" ${element.styles.flexDirection === dir.value ? 'selected' : ''}>${dir.label}</option>`
    ).join('');

    const justifyContentOptions = JUSTIFY_CONTENT_VALUES.map(justify => 
      `<option value="${justify.value}" ${element.styles.justifyContent === justify.value ? 'selected' : ''}>${justify.label}</option>`
    ).join('');

    const alignItemsOptions = ALIGN_ITEMS_VALUES.map(align => 
      `<option value="${align.value}" ${element.styles.alignItems === align.value ? 'selected' : ''}>${align.label}</option>`
    ).join('');

    return `
      <div class="property-group" style="background: rgba(0, 123, 255, 0.05); padding: 15px; border-radius: 5px;">
        <h4>🔧 Flexbox Controls</h4>
        <div class="property-row">
          <label>Flex Direction:</label>
          <select data-property="styles.flexDirection">${flexDirectionOptions}</select>
        </div>
        <div class="property-row">
          <label>Justify Content:</label>
          <select data-property="styles.justifyContent">${justifyContentOptions}</select>
        </div>
        <div class="property-row">
          <label>Align Items:</label>
          <select data-property="styles.alignItems">${alignItemsOptions}</select>
        </div>
        <div class="property-row">
          <label>Gap:</label>
          <input type="text" data-property="styles.gap" value="${element.styles.gap || ''}" placeholder="10px, 1rem" />
        </div>
      </div>
    `;
  }

  // Attach event listeners to inputs
  attachEventListeners() {
    const inputs = this.panel.querySelectorAll('input, select');
    
    inputs.forEach(input => {
      const property = input.dataset.property;
      const colorProperty = input.dataset.propertyColor;

      if (property) {
        // Use 'input' event for real-time updates on text inputs, 'change' for selects and checkboxes
        const eventType = input.tagName === 'SELECT' || input.type === 'checkbox' ? 'change' : 'input';
        input.addEventListener(eventType, (e) => {
          const value = input.type === 'checkbox' ? e.target.checked : e.target.value;
          this.handlePropertyChange(property, value, false);
          
          // If display property changed to/from flex, re-render to show/hide flexbox controls
          if (property === 'styles.display') {
            setTimeout(() => this.render(this.currentElement), 0);
          }
        });
      }

      if (colorProperty) {
        input.addEventListener('input', (e) => {
          this.handlePropertyChange(colorProperty, e.target.value, false);
          // Update text input with color value
          const textInput = this.panel.querySelector(`[data-property="${colorProperty}"]`);
          if (textInput) textInput.value = e.target.value;
        });
      }
    });

    // Handle file upload
    const fileInput = this.panel.querySelector('#media-upload');
    if (fileInput) {
      fileInput.addEventListener('change', (e) => this.handleFileUpload(e));
    }
  }

  // Handle file upload
  handleFileUpload(event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      const base64Data = e.target.result;
      this.handlePropertyChange('src', base64Data, false);
      
      // Update the text input to show it's uploaded
      const srcInput = this.panel.querySelector('[data-property="src"]');
      if (srcInput) {
        srcInput.value = `[Uploaded: ${file.name}]`;
      }
      
      // Show notification
      const notification = document.createElement('div');
      notification.textContent = 'File uploaded!';
      notification.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: #28a745;
        color: white;
        padding: 12px 24px;
        border-radius: 4px;
        font-size: 14px;
        z-index: 1000;
      `;
      document.body.appendChild(notification);
      setTimeout(() => notification.remove(), 2000);
    };
    reader.readAsDataURL(file);
  }

  // Handle property changes
  handlePropertyChange(property, value, shouldReRender = false) {
    if (!this.currentElement) return;

    const updates = {};
    
    // Handle nested properties (e.g., styles.width, responsive.hideOnMobile)
    if (property.includes('.')) {
      const [parent, child] = property.split('.');
      updates[parent] = { ...this.currentElement[parent], [child]: value };
      this.currentElement[parent][child] = value;
    } else {
      updates[property] = property === 'level' ? parseInt(value) : value;
      this.currentElement[property] = property === 'level' ? parseInt(value) : value;
    }

    // Trigger update event
    const event = new CustomEvent('elementUpdated', {
      detail: { elementId: this.currentElement.id, updates, shouldReRender }
    });
    document.dispatchEvent(event);
  }

  // Normalize color to hex format for color input
  normalizeColor(color) {
    if (!color || color === 'transparent' || color === 'inherit') {
      return '#ffffff';
    }
    if (color.startsWith('#')) {
      return color;
    }
    // Return as-is for rgb, rgba, etc.
    return '#ffffff';
  }

  // Escape HTML to prevent XSS
  escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }
}

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { PropertiesPanel };
}