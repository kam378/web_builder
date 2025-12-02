// components.js - Pre-built component templates

class ComponentLibrary {
  constructor(state) {
    this.state = state;
  }

  // Insert a component into the canvas
  insertComponent(componentName, parentId = null) {
    const component = this.components[componentName];
    if (!component) {
      console.error(`Component "${componentName}" not found`);
      return null;
    }

    return this.createComponentElements(component.structure, parentId);
  }

  // Recursively create elements from component structure
  createComponentElements(structure, parentId = null) {
    const rootElement = this.state.createElement(structure.type, parentId);
    
    if (!rootElement) return null;

    // Apply custom styles
    if (structure.styles) {
      this.state.updateElement(rootElement.id, { 
        styles: { ...rootElement.styles, ...structure.styles } 
      });
    }

    // Set content
    if (structure.content) {
      this.state.updateElement(rootElement.id, { content: structure.content });
    }

    // Set href for links
    if (structure.href) {
      this.state.updateElement(rootElement.id, { href: structure.href });
    }

    // Set level for headings
    if (structure.level) {
      this.state.updateElement(rootElement.id, { level: structure.level });
    }

    // Create children recursively
    if (structure.children && structure.children.length > 0) {
      structure.children.forEach(childStructure => {
        this.createComponentElements(childStructure, rootElement.id);
      });
    }

    return rootElement;
  }

  // Component definitions
  components = {
    // Hero Section
    'hero-section': {
      name: 'Hero Section',
      description: 'Large heading with subtitle and call-to-action button',
      category: 'sections',
      structure: {
        type: 'section',
        styles: {
          width: '100%',
          minHeight: '400px',
          backgroundColor: '#1a1a2e',
          color: '#fff',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          paddingTop: '60px',
          paddingBottom: '60px',
          paddingLeft: '20px',
          paddingRight: '20px'
        },
        children: [
          {
            type: 'heading',
            level: 1,
            content: 'Welcome to Our Website',
            styles: {
              fontSize: '48px',
              fontWeight: 'bold',
              marginBottom: '20px',
              textAlign: 'center'
            }
          },
          {
            type: 'paragraph',
            content: 'Create amazing experiences with our product',
            styles: {
              fontSize: '20px',
              marginBottom: '30px',
              textAlign: 'center',
              color: '#aaa'
            }
          },
          {
            type: 'button',
            content: 'Get Started',
            styles: {
              fontSize: '18px',
              fontWeight: 'bold',
              paddingTop: '15px',
              paddingBottom: '15px',
              paddingLeft: '40px',
              paddingRight: '40px',
              backgroundColor: '#0066cc',
              color: '#fff',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer'
            }
          }
        ]
      }
    },

    // Navigation Bar
    'navbar': {
      name: 'Navigation Bar',
      description: 'Horizontal navigation with logo and links',
      category: 'navigation',
      structure: {
        type: 'nav',
        styles: {
          width: '100%',
          height: '70px',
          backgroundColor: '#333',
          color: '#fff',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          paddingLeft: '40px',
          paddingRight: '40px'
        },
        children: [
          {
            type: 'heading',
            level: 2,
            content: 'Logo',
            styles: {
              fontSize: '24px',
              fontWeight: 'bold',
              margin: '0'
            }
          },
          {
            type: 'div',
            styles: {
              display: 'flex',
              gap: '30px',
              alignItems: 'center'
            },
            children: [
              {
                type: 'link',
                content: 'Home',
                href: '#',
                styles: {
                  color: '#fff',
                  textDecoration: 'none',
                  fontSize: '16px'
                }
              },
              {
                type: 'link',
                content: 'About',
                href: '#',
                styles: {
                  color: '#fff',
                  textDecoration: 'none',
                  fontSize: '16px'
                }
              },
              {
                type: 'link',
                content: 'Services',
                href: '#',
                styles: {
                  color: '#fff',
                  textDecoration: 'none',
                  fontSize: '16px'
                }
              },
              {
                type: 'link',
                content: 'Contact',
                href: '#',
                styles: {
                  color: '#fff',
                  textDecoration: 'none',
                  fontSize: '16px'
                }
              }
            ]
          }
        ]
      }
    },

    // Footer
    'footer': {
      name: 'Footer',
      description: 'Website footer with copyright',
      category: 'sections',
      structure: {
        type: 'footer',
        styles: {
          width: '100%',
          backgroundColor: '#1a1a1a',
          color: '#fff',
          paddingTop: '40px',
          paddingBottom: '40px',
          paddingLeft: '40px',
          paddingRight: '40px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '20px'
        },
        children: [
          {
            type: 'div',
            styles: {
              display: 'flex',
              gap: '30px'
            },
            children: [
              {
                type: 'link',
                content: 'Privacy Policy',
                href: '#',
                styles: {
                  color: '#aaa',
                  textDecoration: 'none'
                }
              },
              {
                type: 'link',
                content: 'Terms of Service',
                href: '#',
                styles: {
                  color: '#aaa',
                  textDecoration: 'none'
                }
              },
              {
                type: 'link',
                content: 'Contact Us',
                href: '#',
                styles: {
                  color: '#aaa',
                  textDecoration: 'none'
                }
              }
            ]
          },
          {
            type: 'paragraph',
            content: '© 2024 Your Company. All rights reserved.',
            styles: {
              fontSize: '14px',
              color: '#666',
              margin: '0'
            }
          }
        ]
      }
    },
  'three-column-cards': {
  name: '3-Column Cards',
  description: 'Three card layout for features or services',
  category: 'sections',
  structure: {
    type: 'section',
    styles: {
      width: '100%',
      paddingTop: '60px',
      paddingBottom: '60px',
      paddingLeft: '40px',
      paddingRight: '40px',
      backgroundColor: '#f5f5f5'
    },
    children: [
      {
        type: 'heading',
        level: 2,
        content: 'Our Services',
        styles: {
          fontSize: '36px',
          textAlign: 'center',
          marginBottom: '40px'
        }
      },
      {
        type: 'div',
        styles: {
          display: 'flex',
          gap: '30px',
          justifyContent: 'center',
          flexWrap: 'wrap'
        },
        children: [
          {
            type: 'div',
            styles: {
              width: '300px',
              backgroundColor: '#fff',
              padding: '30px',
              borderRadius: '12px',
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
            },
            children: [
              {
                type: 'heading',
                level: 3,
                content: 'Service 1',
                styles: {
                  fontSize: '24px',
                  marginBottom: '15px'
                }
              },
              {
                type: 'paragraph',
                content: 'Description of your first service goes here.',
                styles: {
                  fontSize: '16px',
                  lineHeight: '1.6',
                  color: '#666'
                }
              }
            ]
          },
          {
            type: 'div',
            styles: {
              width: '300px',
              backgroundColor: '#fff',
              padding: '30px',
              borderRadius: '12px',
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
            },
            children: [
              {
                type: 'heading',
                level: 3,
                content: 'Service 2',
                styles: {
                  fontSize: '24px',
                  marginBottom: '15px'
                }
              },
              {
                type: 'paragraph',
                content: 'Description of your second service goes here.',
                styles: {
                  fontSize: '16px',
                  lineHeight: '1.6',
                  color: '#666'
                }
              }
            ]
          },
          {
            type: 'div',
            styles: {
              width: '300px',
              backgroundColor: '#fff',
              padding: '30px',
              borderRadius: '12px',
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
            },
            children: [
              {
                type: 'heading',
                level: 3,
                content: 'Service 3',
                styles: {
                  fontSize: '24px',
                  marginBottom: '15px'
                }
              },
              {
                type: 'paragraph',
                content: 'Description of your third service goes here.',
                styles: {
                  fontSize: '16px',
                  lineHeight: '1.6',
                  color: '#666'
                }
              }
            ]
          }
        ]
      }
    ]
  }
},

// Contact Form - NEW!
'contact-form': {
  name: 'Contact Form',
  description: 'Simple contact form layout',
  category: 'forms',
  structure: {
    type: 'section',
    styles: {
      width: '100%',
      paddingTop: '60px',
      paddingBottom: '60px',
      paddingLeft: '40px',
      paddingRight: '40px',
      backgroundColor: '#f9f9f9'
    },
    children: [
      {
        type: 'heading',
        level: 2,
        content: 'Contact Us',
        styles: {
          fontSize: '36px',
          textAlign: 'center',
          marginBottom: '40px'
        }
      },
      {
        type: 'div',
        styles: {
          maxWidth: '600px',
          margin: '0 auto',
          backgroundColor: '#fff',
          padding: '40px',
          borderRadius: '12px',
          boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
        },
        children: [
          {
            type: 'paragraph',
            content: 'Name: [Input field]',
            styles: {
              marginBottom: '15px',
              padding: '10px',
              backgroundColor: '#f8f8f8',
              borderRadius: '4px'
            }
          },
          {
            type: 'paragraph',
            content: 'Email: [Input field]',
            styles: {
              marginBottom: '15px',
              padding: '10px',
              backgroundColor: '#f8f8f8',
              borderRadius: '4px'
            }
          },
          {
            type: 'paragraph',
            content: 'Message: [Textarea]',
            styles: {
              marginBottom: '20px',
              padding: '10px',
              backgroundColor: '#f8f8f8',
              borderRadius: '4px',
              minHeight: '100px'
            }
          },
          {
            type: 'button',
            content: 'Send Message',
            styles: {
              width: '100%',
              padding: '15px',
              backgroundColor: '#0066cc',
              color: '#fff',
              border: 'none',
              borderRadius: '4px',
              fontSize: '16px',
              fontWeight: 'bold',
              cursor: 'pointer'
            }
          }
        ]
      }
    ]
  }
},

'two-column-layout': {
      name: 'Two Column Layout',
      description: 'Side-by-side content sections',
      category: 'layouts',
      structure: {
        type: 'section',
        styles: {
          width: '100%',
          paddingTop: '60px',
          paddingBottom: '60px',
          paddingLeft: '40px',
          paddingRight: '40px'
        },
        children: [
          {
            type: 'div',
            styles: {
              display: 'flex',
              gap: '40px',
              alignItems: 'center'
            },
            children: [
              {
                type: 'div',
                styles: {
                  width: '50%'
                },
                children: [
                  {
                    type: 'heading',
                    level: 2,
                    content: 'About Us',
                    styles: {
                      fontSize: '32px',
                      marginBottom: '20px'
                    }
                  },
                  {
                    type: 'paragraph',
                    content: 'We are a company dedicated to providing excellent services. Our team works hard to deliver quality products that meet your needs.',
                    styles: {
                      fontSize: '16px',
                      lineHeight: '1.6',
                      color: '#333'
                    }
                  }
                ]
              },
              {
                type: 'div',
                styles: {
                  width: '50%',
                  backgroundColor: '#e0e0e0',
                  minHeight: '300px',
                  borderRadius: '12px',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center'
                },
                children: [
                  {
                    type: 'paragraph',
                    content: 'Image Placeholder',
                    styles: {
                      fontSize: '18px',
                      color: '#666'
                    }
                  }
                ]
              }
            ]
          }
        ]
      }
    },

    'team-section': {
      name: 'Team Section',
      description: 'Meet the team cards',
      category: 'sections',
      structure: {
        type: 'section',
        styles: {
          width: '100%',
          paddingTop: '60px',
          paddingBottom: '60px',
          paddingLeft: '40px',
          paddingRight: '40px'
        },
        children: [
          {
            type: 'heading',
            level: 2,
            content: 'Meet Our Team',
            styles: {
              fontSize: '36px',
              textAlign: 'center',
              marginBottom: '40px'
            }
          },
          {
            type: 'div',
            styles: {
              display: 'flex',
              gap: '40px',
              justifyContent: 'center',
              flexWrap: 'wrap'
            },
            children: [
              {
                type: 'div',
                styles: {
                  width: '250px',
                  textAlign: 'center'
                },
                children: [
                  {
                    type: 'div',
                    styles: {
                      width: '150px',
                      height: '150px',
                      backgroundColor: '#ddd',
                      borderRadius: '50%',
                      margin: '0 auto 20px'
                    }
                  },
                  {
                    type: 'heading',
                    level: 3,
                    content: 'Jane Doe',
                    styles: {
                      fontSize: '22px',
                      marginBottom: '5px'
                    }
                  },
                  {
                    type: 'paragraph',
                    content: 'CEO & Founder',
                    styles: {
                      fontSize: '14px',
                      color: '#666',
                      marginBottom: '15px'
                    }
                  },
                  {
                    type: 'paragraph',
                    content: 'Passionate about innovation and helping businesses grow.',
                    styles: {
                      fontSize: '14px',
                      color: '#666',
                      lineHeight: '1.6'
                    }
                  }
                ]
              },
              {
                type: 'div',
                styles: {
                  width: '250px',
                  textAlign: 'center'
                },
                children: [
                  {
                    type: 'div',
                    styles: {
                      width: '150px',
                      height: '150px',
                      backgroundColor: '#ddd',
                      borderRadius: '50%',
                      margin: '0 auto 20px'
                    }
                  },
                  {
                    type: 'heading',
                    level: 3,
                    content: 'John Smith',
                    styles: {
                      fontSize: '22px',
                      marginBottom: '5px'
                    }
                  },
                  {
                    type: 'paragraph',
                    content: 'CTO',
                    styles: {
                      fontSize: '14px',
                      color: '#666',
                      marginBottom: '15px'
                    }
                  },
                  {
                    type: 'paragraph',
                    content: 'Tech enthusiast with 15 years of experience in software development.',
                    styles: {
                      fontSize: '14px',
                      color: '#666',
                      lineHeight: '1.6'
                    }
                  }
                ]
              },
              {
                type: 'div',
                styles: {
                  width: '250px',
                  textAlign: 'center'
                },
                children: [
                  {
                    type: 'div',
                    styles: {
                      width: '150px',
                      height: '150px',
                      backgroundColor: '#ddd',
                      borderRadius: '50%',
                      margin: '0 auto 20px'
                    }
                  },
                  {
                    type: 'heading',
                    level: 3,
                    content: 'Sarah Wilson',
                    styles: {
                      fontSize: '22px',
                      marginBottom: '5px'
                    }
                  },
                  {
                    type: 'paragraph',
                    content: 'Head of Design',
                    styles: {
                      fontSize: '14px',
                      color: '#666',
                      marginBottom: '15px'
                    }
                  },
                  {
                    type: 'paragraph',
                    content: 'Creative designer focused on user experience and beautiful interfaces.',
                    styles: {
                      fontSize: '14px',
                      color: '#666',
                      lineHeight: '1.6'
                    }
                  }
                ]
              }
            ]
          }
        ]
      }
    },

    'testimonials': {
      name: 'Testimonials',
      description: 'Customer testimonial cards',
      category: 'sections',
      structure: {
        type: 'section',
        styles: {
          width: '100%',
          paddingTop: '60px',
          paddingBottom: '60px',
          paddingLeft: '40px',
          paddingRight: '40px'
        },
        children: [
          {
            type: 'heading',
            level: 2,
            content: 'What Our Customers Say',
            styles: {
              fontSize: '36px',
              textAlign: 'center',
              marginBottom: '40px'
            }
          },
          {
            type: 'div',
            styles: {
              display: 'flex',
              gap: '30px',
              justifyContent: 'center',
              flexWrap: 'wrap'
            },
            children: [
              {
                type: 'div',
                styles: {
                  width: '350px',
                  backgroundColor: '#fff',
                  padding: '30px',
                  borderRadius: '12px',
                  boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                },
                children: [
                  {
                    type: 'paragraph',
                    content: '⭐⭐⭐⭐⭐',
                    styles: {
                      fontSize: '24px',
                      marginBottom: '15px'
                    }
                  },
                  {
                    type: 'paragraph',
                    content: '"This product has completely transformed how we work. Highly recommended!"',
                    styles: {
                      fontSize: '16px',
                      lineHeight: '1.6',
                      fontStyle: 'italic',
                      marginBottom: '20px',
                      color: '#333'
                    }
                  },
                  {
                    type: 'paragraph',
                    content: '— Sarah Johnson, CEO',
                    styles: {
                      fontSize: '14px',
                      fontWeight: 'bold',
                      color: '#666'
                    }
                  }
                ]
              },
              {
                type: 'div',
                styles: {
                  width: '350px',
                  backgroundColor: '#fff',
                  padding: '30px',
                  borderRadius: '12px',
                  boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                },
                children: [
                  {
                    type: 'paragraph',
                    content: '⭐⭐⭐⭐⭐',
                    styles: {
                      fontSize: '24px',
                      marginBottom: '15px'
                    }
                  },
                  {
                    type: 'paragraph',
                    content: '"Outstanding service and support. The team is incredibly responsive."',
                    styles: {
                      fontSize: '16px',
                      lineHeight: '1.6',
                      fontStyle: 'italic',
                      marginBottom: '20px',
                      color: '#333'
                    }
                  },
                  {
                    type: 'paragraph',
                    content: '— Michael Chen, Developer',
                    styles: {
                      fontSize: '14px',
                      fontWeight: 'bold',
                      color: '#666'
                    }
                  }
                ]
              },
              {
                type: 'div',
                styles: {
                  width: '350px',
                  backgroundColor: '#fff',
                  padding: '30px',
                  borderRadius: '12px',
                  boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                },
                children: [
                  {
                    type: 'paragraph',
                    content: '⭐⭐⭐⭐⭐',
                    styles: {
                      fontSize: '24px',
                      marginBottom: '15px'
                    }
                  },
                  {
                    type: 'paragraph',
                    content: '"Best investment we\'ve made this year. Results speak for themselves!"',
                    styles: {
                      fontSize: '16px',
                      lineHeight: '1.6',
                      fontStyle: 'italic',
                      marginBottom: '20px',
                      color: '#333'
                    }
                  },
                  {
                    type: 'paragraph',
                    content: '— Emily Rodriguez, Marketing Director',
                    styles: {
                      fontSize: '14px',
                      fontWeight: 'bold',
                      color: '#666'
                    }
                  }
                ]
              }
            ]
          }
        ]
      }
    },

    // Image Gallery
    'image-gallery': {
      name: 'Image Gallery',
      description: 'Grid of image placeholders',
      category: 'sections',
      structure: {
        type: 'section',
        styles: {
          width: '100%',
          paddingTop: '60px',
          paddingBottom: '60px',
          paddingLeft: '40px',
          paddingRight: '40px',
          backgroundColor: '#f9f9f9'
        },
        children: [
          {
            type: 'heading',
            level: 2,
            content: 'Gallery',
            styles: {
              fontSize: '36px',
              textAlign: 'center',
              marginBottom: '40px'
            }
          },
          {
            type: 'div',
            styles: {
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
              gap: '20px',
              maxWidth: '1200px',
              margin: '0 auto'
            },
            children: [
              {
                type: 'div',
                styles: {
                  backgroundColor: '#ddd',
                  paddingTop: '75%',
                  borderRadius: '8px',
                  position: 'relative',
                  overflow: 'hidden'
                }
              },
              {
                type: 'div',
                styles: {
                  backgroundColor: '#ddd',
                  paddingTop: '75%',
                  borderRadius: '8px',
                  position: 'relative',
                  overflow: 'hidden'
                }
              },
              {
                type: 'div',
                styles: {
                  backgroundColor: '#ddd',
                  paddingTop: '75%',
                  borderRadius: '8px',
                  position: 'relative',
                  overflow: 'hidden'
                }
              },
              {
                type: 'div',
                styles: {
                  backgroundColor: '#ddd',
                  paddingTop: '75%',
                  borderRadius: '8px',
                  position: 'relative',
                  overflow: 'hidden'
                }
              },
              {
                type: 'div',
                styles: {
                  backgroundColor: '#ddd',
                  paddingTop: '75%',
                  borderRadius: '8px',
                  position: 'relative',
                  overflow: 'hidden'
                }
              },
              {
                type: 'div',
                styles: {
                  backgroundColor: '#ddd',
                  paddingTop: '75%',
                  borderRadius: '8px',
                  position: 'relative',
                  overflow: 'hidden'
                }
              }
            ]
          }
        ]
      }
    },

    // Feature Grid
    'feature-grid': {
      name: 'Feature Grid',
      description: 'Grid of features with icons',
      category: 'sections',
      structure: {
        type: 'section',
        styles: {
          width: '100%',
          paddingTop: '60px',
          paddingBottom: '60px',
          paddingLeft: '40px',
          paddingRight: '40px'
        },
        children: [
          {
            type: 'heading',
            level: 2,
            content: 'Features',
            styles: {
              fontSize: '36px',
              textAlign: 'center',
              marginBottom: '40px'
            }
          },
          {
            type: 'div',
            styles: {
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
              gap: '40px',
              maxWidth: '1000px',
              margin: '0 auto'
            },
            children: [
              {
                type: 'div',
                styles: {
                  textAlign: 'center'
                },
                children: [
                  {
                    type: 'paragraph',
                    content: '🚀',
                    styles: {
                      fontSize: '48px',
                      marginBottom: '15px'
                    }
                  },
                  {
                    type: 'heading',
                    level: 3,
                    content: 'Fast Performance',
                    styles: {
                      fontSize: '20px',
                      marginBottom: '10px'
                    }
                  },
                  {
                    type: 'paragraph',
                    content: 'Lightning-fast loading times and smooth performance.',
                    styles: {
                      fontSize: '14px',
                      color: '#666',
                      lineHeight: '1.6'
                    }
                  }
                ]
              },
              {
                type: 'div',
                styles: {
                  textAlign: 'center'
                },
                children: [
                  {
                    type: 'paragraph',
                    content: '🔒',
                    styles: {
                      fontSize: '48px',
                      marginBottom: '15px'
                    }
                  },
                  {
                    type: 'heading',
                    level: 3,
                    content: 'Secure & Safe',
                    styles: {
                      fontSize: '20px',
                      marginBottom: '10px'
                    }
                  },
                  {
                    type: 'paragraph',
                    content: 'Bank-level security to keep your data protected.',
                    styles: {
                      fontSize: '14px',
                      color: '#666',
                      lineHeight: '1.6'
                    }
                  }
                ]
              },
              {
                type: 'div',
                styles: {
                  textAlign: 'center'
                },
                children: [
                  {
                    type: 'paragraph',
                    content: '💡',
                    styles: {
                      fontSize: '48px',
                      marginBottom: '15px'
                    }
                  },
                  {
                    type: 'heading',
                    level: 3,
                    content: 'Easy to Use',
                    styles: {
                      fontSize: '20px',
                      marginBottom: '10px'
                    }
                  },
                  {
                    type: 'paragraph',
                    content: 'Intuitive interface that anyone can master quickly.',
                    styles: {
                      fontSize: '14px',
                      color: '#666',
                      lineHeight: '1.6'
                    }
                  }
                ]
              },
              {
                type: 'div',
                styles: {
                  textAlign: 'center'
                },
                children: [
                  {
                    type: 'paragraph',
                    content: '📱',
                    styles: {
                      fontSize: '48px',
                      marginBottom: '15px'
                    }
                  },
                  {
                    type: 'heading',
                    level: 3,
                    content: 'Mobile Friendly',
                    styles: {
                      fontSize: '20px',
                      marginBottom: '10px'
                    }
                  },
                  {
                    type: 'paragraph',
                    content: 'Perfect experience on all devices and screen sizes.',
                    styles: {
                      fontSize: '14px',
                      color: '#666',
                      lineHeight: '1.6'
                    }
                  }
                ]
              }
            ]
          }
        ]
      }
    },

    // CTA Banner
    'cta-banner': {
      name: 'Call-to-Action Banner',
      description: 'Full-width CTA section',
      category: 'sections',
      structure: {
        type: 'section',
        styles: {
          width: '100%',
          backgroundColor: '#0066cc',
          color: '#fff',
          paddingTop: '80px',
          paddingBottom: '80px',
          paddingLeft: '40px',
          paddingRight: '40px',
          textAlign: 'center'
        },
        children: [
          {
            type: 'heading',
            level: 2,
            content: 'Ready to Get Started?',
            styles: {
              fontSize: '42px',
              marginBottom: '20px',
              color: '#fff'
            }
          },
          {
            type: 'paragraph',
            content: 'Join thousands of satisfied customers and transform your business today.',
            styles: {
              fontSize: '20px',
              marginBottom: '30px',
              color: 'rgba(255,255,255,0.9)'
            }
          },
          {
            type: 'div',
            styles: {
              display: 'flex',
              gap: '15px',
              justifyContent: 'center',
              flexWrap: 'wrap'
            },
            children: [
              {
                type: 'button',
                content: 'Start Free Trial',
                styles: {
                  padding: '18px 40px',
                  backgroundColor: '#fff',
                  color: '#0066cc',
                  border: 'none',
                  borderRadius: '8px',
                  fontSize: '18px',
                  fontWeight: 'bold',
                  cursor: 'pointer'
                }
              },
              {
                type: 'button',
                content: 'Learn More',
                styles: {
                  padding: '18px 40px',
                  backgroundColor: 'transparent',
                  color: '#fff',
                  border: '2px solid #fff',
                  borderRadius: '8px',
                  fontSize: '18px',
                  fontWeight: 'bold',
                  cursor: 'pointer'
                }
              }
            ]
          }
        ]
      }
    },

// Pricing Table - NEW!
'pricing-table': {
  name: 'Pricing Table',
  description: 'Three-tier pricing cards',
  category: 'sections',
  structure: {
    type: 'section',
    styles: {
      width: '100%',
      paddingTop: '60px',
      paddingBottom: '60px',
      paddingLeft: '40px',
      paddingRight: '40px',
      backgroundColor: '#f5f5f5'
    },
    children: [
      {
        type: 'heading',
        level: 2,
        content: 'Choose Your Plan',
        styles: {
          fontSize: '36px',
          textAlign: 'center',
          marginBottom: '40px'
        }
      },
      {
        type: 'div',
        styles: {
          display: 'flex',
          gap: '30px',
          justifyContent: 'center',
          flexWrap: 'wrap'
        },
        children: [
          {
            type: 'div',
            styles: {
              width: '280px',
              backgroundColor: '#fff',
              padding: '40px 30px',
              borderRadius: '12px',
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
              textAlign: 'center'
            },
            children: [
              {
                type: 'heading',
                level: 3,
                content: 'Basic',
                styles: {
                  fontSize: '24px',
                  marginBottom: '15px'
                }
              },
              {
                type: 'paragraph',
                content: '$9 / month',
                styles: {
                  fontSize: '36px',
                  fontWeight: 'bold',
                  color: '#0066cc',
                  marginBottom: '20px'
                }
              },
              {
                type: 'paragraph',
                content: '✓ Feature 1\n✓ Feature 2\n✓ Feature 3',
                styles: {
                  fontSize: '16px',
                  lineHeight: '2',
                  marginBottom: '30px',
                  whiteSpace: 'pre-line'
                }
              },
              {
                type: 'button',
                content: 'Get Started',
                styles: {
                  width: '100%',
                  padding: '12px',
                  backgroundColor: '#0066cc',
                  color: '#fff',
                  border: 'none',
                  borderRadius: '6px',
                  fontSize: '16px',
                  cursor: 'pointer'
                }
              }
            ]
          },
          {
            type: 'div',
            styles: {
              width: '280px',
              backgroundColor: '#0066cc',
              color: '#fff',
              padding: '40px 30px',
              borderRadius: '12px',
              boxShadow: '0 8px 16px rgba(0,102,204,0.3)',
              textAlign: 'center'
            },
            children: [
              {
                type: 'heading',
                level: 3,
                content: 'Pro',
                styles: {
                  fontSize: '24px',
                  marginBottom: '15px',
                  color: '#fff'
                }
              },
              {
                type: 'paragraph',
                content: '$29 / month',
                styles: {
                  fontSize: '36px',
                  fontWeight: 'bold',
                  color: '#fff',
                  marginBottom: '20px'
                }
              },
              {
                type: 'paragraph',
                content: '✓ All Basic\n✓ Feature 4\n✓ Feature 5\n✓ Priority Support',
                styles: {
                  fontSize: '16px',
                  lineHeight: '2',
                  marginBottom: '30px',
                  color: '#fff',
                  whiteSpace: 'pre-line'
                }
              },
              {
                type: 'button',
                content: 'Get Started',
                styles: {
                  width: '100%',
                  padding: '12px',
                  backgroundColor: '#fff',
                  color: '#0066cc',
                  border: 'none',
                  borderRadius: '6px',
                  fontSize: '16px',
                  fontWeight: 'bold',
                  cursor: 'pointer'
                }
              }
            ]
          },
          {
            type: 'div',
            styles: {
              width: '280px',
              backgroundColor: '#fff',
              padding: '40px 30px',
              borderRadius: '12px',
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
              textAlign: 'center'
            },
            children: [
              {
                type: 'heading',
                level: 3,
                content: 'Enterprise',
                styles: {
                  fontSize: '24px',
                  marginBottom: '15px'
                }
              },
              {
                type: 'paragraph',
                content: '$99 / month',
                styles: {
                  fontSize: '36px',
                  fontWeight: 'bold',
                  color: '#0066cc',
                  marginBottom: '20px'
                }
              },
              {
                type: 'paragraph',
                content: '✓ All Pro\n✓ Custom Integration\n✓ Account Manager\n✓ 24/7 Support',
                styles: {
                  fontSize: '16px',
                  lineHeight: '2',
                  marginBottom: '30px',
                  whiteSpace: 'pre-line'
                }
              },
              {
                type: 'button',
                content: 'Contact Sales',
                styles: {
                  width: '100%',
                  padding: '12px',
                  backgroundColor: '#0066cc',
                  color: '#fff',
                  border: 'none',
                  borderRadius: '6px',
                  fontSize: '16px',
                  cursor: 'pointer'
                }
              }
            ]
          }
        ]
      }
    ]
  }
}

  };

  // Get all components grouped by category
  getComponentsByCategory() {
    const categories = {};
    
    Object.entries(this.components).forEach(([key, component]) => {
      const category = component.category || 'other';
      if (!categories[category]) {
        categories[category] = [];
      }
      categories[category].push({
        key: key,
        name: component.name,
        description: component.description
      });
    });

    return categories;
  }

  // Get component names for dropdown
  getComponentList() {
    return Object.entries(this.components).map(([key, component]) => ({
      value: key,
      label: component.name,
      description: component.description
    }));
  }
}

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { ComponentLibrary };
}