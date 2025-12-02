// config.js - Element definitions and constants

// All available element types
const ELEMENT_DEFINITIONS = {
  header: { 
    tag: 'header', 
    hasContent: false, 
    label: 'Header',
    defaultStyles: {
      width: '100%',
      height: '80px',
      backgroundColor: '#333',
      color: '#fff'
    }
  },
  footer: { 
    tag: 'footer', 
    hasContent: false, 
    label: 'Footer',
    defaultStyles: {
      width: '100%',
      height: '60px',
      backgroundColor: '#333',
      color: '#fff'
    }
  },
  nav: { 
    tag: 'nav', 
    hasContent: false, 
    label: 'Navigation',
    defaultStyles: {
      width: '100%',
      height: '60px',
      backgroundColor: '#444'
    }
  },
  div: { 
    tag: 'div', 
    hasContent: false, 
    label: 'Container',
    defaultStyles: {
      width: '100%',
      minHeight: '50px',
      backgroundColor: 'transparent'
    }
  },
  section: { 
    tag: 'section', 
    hasContent: false, 
    label: 'Section',
    defaultStyles: {
      width: '100%',
      minHeight: '100px'
    }
  },
  article: { 
    tag: 'article', 
    hasContent: false, 
    label: 'Article',
    defaultStyles: {
      width: '100%',
      minHeight: '100px'
    }
  },
  link: { 
    tag: 'a', 
    hasContent: true, 
    label: 'Link', 
    defaultContent: 'Link Text', 
    hasHref: true,
    defaultStyles: {
      color: '#0066cc',
      textDecoration: 'underline'
    }
  },
  button: { 
    tag: 'button', 
    hasContent: true, 
    label: 'Button', 
    defaultContent: 'Click me',
    defaultStyles: {
      padding: '10px 20px',
      backgroundColor: '#0066cc',
      color: '#fff',
      border: 'none',
      borderRadius: '4px',
      cursor: 'pointer'
    }
  },
  heading: { 
    tag: 'h1', 
    hasContent: true, 
    label: 'Heading', 
    defaultContent: 'Heading Text', 
    hasLevel: true,
    defaultStyles: {
      margin: '20px 0'
    }
  },
  paragraph: { 
    tag: 'p', 
    hasContent: true, 
    label: 'Paragraph', 
    defaultContent: 'Paragraph text goes here...',
    defaultStyles: {
      lineHeight: '1.6',
      margin: '10px 0'
    }
  },
  span: { 
    tag: 'span', 
    hasContent: true, 
    label: 'Span', 
    defaultContent: 'Inline text',
    defaultStyles: {
      display: 'inline'
    }
  },
  image: { 
    tag: 'img', 
    hasContent: false, 
    label: 'Image', 
    hasSrc: true,
    defaultStyles: {
      width: '200px',
      height: 'auto'
    }
  },
  video: { 
    tag: 'video', 
    hasContent: false, 
    label: 'Video', 
    hasSrc: true, 
    isVideo: true,
    defaultStyles: {
      width: '400px',
      height: 'auto'
    }
  },
  audio: { 
    tag: 'audio', 
    hasContent: false, 
    label: 'Audio', 
    hasSrc: true, 
    isAudio: true,
    defaultStyles: {
      width: '300px'
    }
  },
  iframe: { 
    tag: 'iframe', 
    hasContent: false, 
    label: 'Embed (YouTube/Map)', 
    hasSrc: true, 
    isEmbed: true,
    defaultStyles: {
      width: '560px',
      height: '315px'
    }
  },
  ul: { 
    tag: 'ul', 
    hasContent: false, 
    label: 'Unordered List', 
    isList: true,
    defaultStyles: {
      padding: '0 0 0 20px',
      margin: '10px 0'
    }
  },
  ol: { 
    tag: 'ol', 
    hasContent: false, 
    label: 'Ordered List', 
    isList: true,
    defaultStyles: {
      padding: '0 0 0 20px',
      margin: '10px 0'
    }
  }
};

// Responsive breakpoints
const BREAKPOINTS = {
  desktop: { width: '100%', label: 'Desktop' },
  tablet: { width: '768px', label: 'Tablet' },
  mobile: { width: '375px', label: 'Mobile' }
};

// Default element styles
const DEFAULT_ELEMENT_STYLES = {
  width: 'auto',
  height: 'auto',
  minWidth: '',
  maxWidth: '',
  minHeight: '',
  maxHeight: '',
  backgroundColor: 'transparent',
  color: 'inherit',
  marginTop: '0',
  marginRight: '0',
  marginBottom: '0',
  marginLeft: '0',
  paddingTop: '0',
  paddingRight: '0',
  paddingBottom: '0',
  paddingLeft: '0',
  fontSize: '',
  fontFamily: '',
  fontWeight: '',
  textAlign: '',
  lineHeight: '',
  letterSpacing: '',
  textTransform: '',
  textDecoration: '',
  border: '',
  borderRadius: '',
  boxShadow: '',
  display: '',
  position: '',
  flexDirection: '',
  justifyContent: '',
  alignItems: '',
  gap: '',
  opacity: '',
  cursor: '',
  overflow: '',
  overflowX: '',
  overflowY: '',
  zIndex: '',
  objectFit: ''
};

// Responsive breakpoints for media queries
const RESPONSIVE_BREAKPOINTS = {
  mobile: { max: '768px', label: 'Mobile' },
  tablet: { min: '769px', max: '1024px', label: 'Tablet' },
  desktop: { min: '1025px', label: 'Desktop' }
};

// Font families
const FONT_FAMILIES = [
  { value: '', label: 'Default' },
  { value: 'Arial, sans-serif', label: 'Arial' },
  { value: 'Helvetica, sans-serif', label: 'Helvetica' },
  { value: 'Georgia, serif', label: 'Georgia' },
  { value: 'Times New Roman, serif', label: 'Times New Roman' },
  { value: 'Courier New, monospace', label: 'Courier New' },
  { value: 'Verdana, sans-serif', label: 'Verdana' },
  { value: 'system-ui, sans-serif', label: 'System UI' }
];

// Common CSS values
const FONT_WEIGHTS = [
  { value: '', label: 'Default' },
  { value: 'normal', label: 'Normal' },
  { value: 'bold', label: 'Bold' },
  { value: '300', label: 'Light' },
  { value: '600', label: 'Semi Bold' }
];

const TEXT_ALIGNS = [
  { value: '', label: 'Default' },
  { value: 'left', label: 'Left' },
  { value: 'center', label: 'Center' },
  { value: 'right', label: 'Right' },
  { value: 'justify', label: 'Justify' }
];

const DISPLAY_VALUES = [
  { value: '', label: 'Default' },
  { value: 'block', label: 'Block' },
  { value: 'inline', label: 'Inline' },
  { value: 'inline-block', label: 'Inline Block' },
  { value: 'flex', label: 'Flex' },
  { value: 'grid', label: 'Grid' },
  { value: 'none', label: 'Hidden' }
];

const POSITION_VALUES = [
  { value: '', label: 'Default' },
  { value: 'static', label: 'Static' },
  { value: 'relative', label: 'Relative' },
  { value: 'absolute', label: 'Absolute' },
  { value: 'fixed', label: 'Fixed' },
  { value: 'sticky', label: 'Sticky' }
];

const BORDER_STYLES = [
  { value: '', label: 'None' },
  { value: 'solid', label: 'Solid' },
  { value: 'dashed', label: 'Dashed' },
  { value: 'dotted', label: 'Dotted' },
  { value: 'double', label: 'Double' }
];

const FLEX_DIRECTION_VALUES = [
  { value: '', label: 'Default' },
  { value: 'row', label: 'Row (→)' },
  { value: 'row-reverse', label: 'Row Reverse (←)' },
  { value: 'column', label: 'Column (↓)' },
  { value: 'column-reverse', label: 'Column Reverse (↑)' }
];

const JUSTIFY_CONTENT_VALUES = [
  { value: '', label: 'Default' },
  { value: 'flex-start', label: 'Start' },
  { value: 'center', label: 'Center' },
  { value: 'flex-end', label: 'End' },
  { value: 'space-between', label: 'Space Between' },
  { value: 'space-around', label: 'Space Around' },
  { value: 'space-evenly', label: 'Space Evenly' }
];

const ALIGN_ITEMS_VALUES = [
  { value: '', label: 'Default' },
  { value: 'flex-start', label: 'Start' },
  { value: 'center', label: 'Center' },
  { value: 'flex-end', label: 'End' },
  { value: 'stretch', label: 'Stretch' },
  { value: 'baseline', label: 'Baseline' }
];

const TEXT_TRANSFORM_VALUES = [
  { value: '', label: 'None' },
  { value: 'uppercase', label: 'UPPERCASE' },
  { value: 'lowercase', label: 'lowercase' },
  { value: 'capitalize', label: 'Capitalize Each Word' }
];

const TEXT_DECORATION_VALUES = [
  { value: '', label: 'None' },
  { value: 'underline', label: 'Underline' },
  { value: 'line-through', label: 'Line Through' },
  { value: 'overline', label: 'Overline' }
];

const CURSOR_VALUES = [
  { value: '', label: 'Default' },
  { value: 'pointer', label: 'Pointer (Hand)' },
  { value: 'text', label: 'Text (I-beam)' },
  { value: 'move', label: 'Move' },
  { value: 'not-allowed', label: 'Not Allowed' },
  { value: 'grab', label: 'Grab' },
  { value: 'help', label: 'Help' }
];

const OVERFLOW_VALUES = [
  { value: '', label: 'Default' },
  { value: 'visible', label: 'Visible' },
  { value: 'hidden', label: 'Hidden' },
  { value: 'scroll', label: 'Scroll' },
  { value: 'auto', label: 'Auto' }
];

const OBJECT_FIT_VALUES = [
  { value: '', label: 'Default' },
  { value: 'contain', label: 'Contain' },
  { value: 'cover', label: 'Cover' },
  { value: 'fill', label: 'Fill' },
  { value: 'none', label: 'None' },
  { value: 'scale-down', label: 'Scale Down' }
];

// Make constants globally available for browser
if (typeof window !== 'undefined') {
  window.ELEMENT_DEFINITIONS = ELEMENT_DEFINITIONS;
  window.BREAKPOINTS = BREAKPOINTS;
  window.DEFAULT_ELEMENT_STYLES = DEFAULT_ELEMENT_STYLES;
  window.RESPONSIVE_BREAKPOINTS = RESPONSIVE_BREAKPOINTS;
  window.FONT_FAMILIES = FONT_FAMILIES;
  window.FONT_WEIGHTS = FONT_WEIGHTS;
  window.TEXT_ALIGNS = TEXT_ALIGNS;
  window.DISPLAY_VALUES = DISPLAY_VALUES;
  window.POSITION_VALUES = POSITION_VALUES;
  window.BORDER_STYLES = BORDER_STYLES;
  window.FLEX_DIRECTION_VALUES = FLEX_DIRECTION_VALUES;
  window.JUSTIFY_CONTENT_VALUES = JUSTIFY_CONTENT_VALUES;
  window.ALIGN_ITEMS_VALUES = ALIGN_ITEMS_VALUES;
  window.TEXT_TRANSFORM_VALUES = TEXT_TRANSFORM_VALUES;
  window.TEXT_DECORATION_VALUES = TEXT_DECORATION_VALUES;
  window.CURSOR_VALUES = CURSOR_VALUES;
  window.OVERFLOW_VALUES = OVERFLOW_VALUES;
  window.OBJECT_FIT_VALUES = OBJECT_FIT_VALUES;
}

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { 
    ELEMENT_DEFINITIONS, 
    BREAKPOINTS, 
    DEFAULT_ELEMENT_STYLES,
    RESPONSIVE_BREAKPOINTS,
    FONT_FAMILIES,
    FONT_WEIGHTS,
    TEXT_ALIGNS,
    DISPLAY_VALUES,
    POSITION_VALUES,
    BORDER_STYLES,
    FLEX_DIRECTION_VALUES,
    JUSTIFY_CONTENT_VALUES,
    ALIGN_ITEMS_VALUES,
    TEXT_TRANSFORM_VALUES,
    TEXT_DECORATION_VALUES,
    CURSOR_VALUES,
    OVERFLOW_VALUES,
    OBJECT_FIT_VALUES
  };
}