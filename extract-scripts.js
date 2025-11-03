/**
 * CSS Extraction Scripts for Chrome DevTools
 * Copy and paste these scripts into the Console tab
 */

// ============================================
// Script 1: Extract Complete Design System
// ============================================

const extractCompleteDesignSystem = () => {
  console.log('🎨 Extracting design system...');
  
  const allElements = document.querySelectorAll('*');
  const designSystem = {
    colors: {
      all: new Set(),
      text: new Set(),
      background: new Set(),
      border: new Set()
    },
    typography: {
      families: new Set(),
      sizes: new Set(),
      weights: new Set(),
      lineHeights: new Set()
    },
    spacing: {
      margins: new Set(),
      paddings: new Set(),
      gaps: new Set()
    },
    borders: {
      radius: new Set(),
      widths: new Set()
    },
    shadows: new Set(),
    animations: new Set()
  };
  
  allElements.forEach(el => {
    const styles = window.getComputedStyle(el);
    
    // Colors
    const color = styles.color;
    const bgColor = styles.backgroundColor;
    const borderColor = styles.borderColor;
    
    if (color && color !== 'rgba(0, 0, 0, 0)') {
      designSystem.colors.text.add(color);
      designSystem.colors.all.add(color);
    }
    if (bgColor && bgColor !== 'rgba(0, 0, 0, 0)') {
      designSystem.colors.background.add(bgColor);
      designSystem.colors.all.add(bgColor);
    }
    if (borderColor && borderColor !== 'rgba(0, 0, 0, 0)') {
      designSystem.colors.border.add(borderColor);
      designSystem.colors.all.add(borderColor);
    }
    
    // Typography
    designSystem.typography.families.add(styles.fontFamily);
    designSystem.typography.sizes.add(styles.fontSize);
    designSystem.typography.weights.add(styles.fontWeight);
    designSystem.typography.lineHeights.add(styles.lineHeight);
    
    // Spacing
    if (styles.margin !== '0px') designSystem.spacing.margins.add(styles.margin);
    if (styles.padding !== '0px') designSystem.spacing.paddings.add(styles.padding);
    if (styles.gap !== 'normal') designSystem.spacing.gaps.add(styles.gap);
    
    // Borders
    if (styles.borderRadius !== '0px') designSystem.borders.radius.add(styles.borderRadius);
    if (styles.borderWidth !== '0px') designSystem.borders.widths.add(styles.borderWidth);
    
    // Shadows
    if (styles.boxShadow !== 'none') designSystem.shadows.add(styles.boxShadow);
    
    // Animations
    if (styles.transition !== 'all 0s ease 0s') designSystem.animations.add(styles.transition);
  });
  
  // Convert Sets to sorted Arrays
  const result = {
    colors: {
      all: Array.from(designSystem.colors.all).sort(),
      text: Array.from(designSystem.colors.text).sort(),
      background: Array.from(designSystem.colors.background).sort(),
      border: Array.from(designSystem.colors.border).sort()
    },
    typography: {
      families: Array.from(designSystem.typography.families).sort(),
      sizes: Array.from(designSystem.typography.sizes).sort(),
      weights: Array.from(designSystem.typography.weights).sort(),
      lineHeights: Array.from(designSystem.typography.lineHeights).sort()
    },
    spacing: {
      margins: Array.from(designSystem.spacing.margins).sort(),
      paddings: Array.from(designSystem.spacing.paddings).sort(),
      gaps: Array.from(designSystem.spacing.gaps).sort()
    },
    borders: {
      radius: Array.from(designSystem.borders.radius).sort(),
      widths: Array.from(designSystem.borders.widths).sort()
    },
    shadows: Array.from(designSystem.shadows).sort(),
    animations: Array.from(designSystem.animations).sort()
  };
  
  console.log('✅ Design system extracted:', result);
  console.log('📋 Copied to clipboard!');
  
  copy(JSON.stringify(result, null, 2));
  return result;
};

// Run it:
// extractCompleteDesignSystem();


// ============================================
// Script 2: Extract Selected Element Styles
// ============================================

const extractElementStyles = (element = $0) => {
  if (!element) {
    console.error('❌ No element selected. Right-click an element and select "Inspect" first.');
    return;
  }
  
  console.log('🎯 Extracting styles for:', element.tagName, element.className);
  
  const styles = window.getComputedStyle(element);
  const cssProperties = [
    // Layout
    'display', 'position', 'top', 'right', 'bottom', 'left',
    'width', 'height', 'max-width', 'max-height', 'min-width', 'min-height',
    'flex', 'flex-direction', 'flex-wrap', 'justify-content', 'align-items', 'gap',
    'grid-template-columns', 'grid-template-rows', 'grid-gap',
    
    // Spacing
    'margin', 'margin-top', 'margin-right', 'margin-bottom', 'margin-left',
    'padding', 'padding-top', 'padding-right', 'padding-bottom', 'padding-left',
    
    // Typography
    'font-family', 'font-size', 'font-weight', 'line-height', 'letter-spacing',
    'text-align', 'text-transform', 'text-decoration',
    
    // Colors
    'color', 'background', 'background-color', 'background-image',
    
    // Borders
    'border', 'border-radius', 'border-width', 'border-style', 'border-color',
    
    // Effects
    'box-shadow', 'opacity', 'transform',
    
    // Animations
    'transition', 'animation'
  ];
  
  const extractedStyles = {};
  cssProperties.forEach(prop => {
    const value = styles.getPropertyValue(prop);
    if (value && value !== 'normal' && value !== 'none' && value !== '0px' && value !== 'auto') {
      extractedStyles[prop] = value;
    }
  });
  
  const cssText = Object.entries(extractedStyles)
    .map(([prop, value]) => `  ${prop}: ${value};`)
    .join('\n');
  
  const result = `/* ${element.tagName}.${element.className || 'element'} */\n{\n${cssText}\n}`;
  
  console.log('✅ Styles extracted:');
  console.log(result);
  console.log('📋 Copied to clipboard!');
  
  copy(result);
  return extractedStyles;
};

// Run it (after selecting element in Elements tab):
// extractElementStyles();


// ============================================
// Script 3: Convert Colors to Hex
// ============================================

const rgbToHex = (rgb) => {
  const result = rgb.match(/\d+/g);
  if (!result) return rgb;
  
  const r = parseInt(result[0]);
  const g = parseInt(result[1]);
  const b = parseInt(result[2]);
  
  return '#' + [r, g, b]
    .map(x => x.toString(16).padStart(2, '0'))
    .join('');
};

const convertColorsToHex = (designSystem) => {
  const convert = (colorArray) => {
    return colorArray.map(color => {
      if (color.startsWith('rgb')) {
        return {
          original: color,
          hex: rgbToHex(color)
        };
      }
      return color;
    });
  };
  
  return {
    all: convert(designSystem.colors.all),
    text: convert(designSystem.colors.text),
    background: convert(designSystem.colors.background),
    border: convert(designSystem.colors.border)
  };
};

// Usage:
// const ds = extractCompleteDesignSystem();
// const hexColors = convertColorsToHex(ds);
// console.log(hexColors);


// ============================================
// Script 4: Extract Component Patterns
// ============================================

const extractComponentPatterns = () => {
  const components = {
    buttons: [],
    cards: [],
    inputs: [],
    links: [],
    headings: []
  };
  
  // Buttons
  document.querySelectorAll('button, .btn, [role="button"], input[type="submit"]').forEach(el => {
    const styles = window.getComputedStyle(el);
    components.buttons.push({
      text: el.textContent.trim().substring(0, 30),
      styles: {
        backgroundColor: styles.backgroundColor,
        color: styles.color,
        padding: styles.padding,
        borderRadius: styles.borderRadius,
        fontSize: styles.fontSize,
        fontWeight: styles.fontWeight,
        border: styles.border
      }
    });
  });
  
  // Cards
  document.querySelectorAll('.card, [class*="card"]').forEach(el => {
    const styles = window.getComputedStyle(el);
    components.cards.push({
      styles: {
        backgroundColor: styles.backgroundColor,
        padding: styles.padding,
        borderRadius: styles.borderRadius,
        boxShadow: styles.boxShadow,
        border: styles.border
      }
    });
  });
  
  // Inputs
  document.querySelectorAll('input[type="text"], input[type="email"], textarea').forEach(el => {
    const styles = window.getComputedStyle(el);
    components.inputs.push({
      type: el.tagName,
      styles: {
        backgroundColor: styles.backgroundColor,
        color: styles.color,
        padding: styles.padding,
        borderRadius: styles.borderRadius,
        border: styles.border,
        fontSize: styles.fontSize
      }
    });
  });
  
  // Links
  document.querySelectorAll('a').forEach(el => {
    const styles = window.getComputedStyle(el);
    components.links.push({
      text: el.textContent.trim().substring(0, 30),
      styles: {
        color: styles.color,
        textDecoration: styles.textDecoration,
        fontWeight: styles.fontWeight
      }
    });
  });
  
  // Headings
  ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'].forEach(tag => {
    const el = document.querySelector(tag);
    if (el) {
      const styles = window.getComputedStyle(el);
      components.headings.push({
        tag,
        styles: {
          fontSize: styles.fontSize,
          fontWeight: styles.fontWeight,
          lineHeight: styles.lineHeight,
          color: styles.color,
          marginTop: styles.marginTop,
          marginBottom: styles.marginBottom
        }
      });
    }
  });
  
  console.log('🎨 Component patterns extracted:', components);
  copy(JSON.stringify(components, null, 2));
  return components;
};

// Run it:
// extractComponentPatterns();


// ============================================
// Script 5: Export Everything (All-in-One)
// ============================================

const exportEverything = () => {
  console.log('📦 Exporting complete design system...');
  
  const fullExport = {
    url: window.location.href,
    timestamp: new Date().toISOString(),
    viewport: {
      width: window.innerWidth,
      height: window.innerHeight
    },
    designSystem: extractCompleteDesignSystem(),
    componentPatterns: extractComponentPatterns()
  };
  
  // Convert to formatted JSON
  const jsonOutput = JSON.stringify(fullExport, null, 2);
  
  console.log('✅ Complete export ready!');
  console.log('📋 Copied to clipboard!');
  
  copy(jsonOutput);
  
  // Also offer as downloadable file
  const blob = new Blob([jsonOutput], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `design-system-${new Date().getTime()}.json`;
  a.click();
  
  console.log('💾 Also downloaded as JSON file!');
  
  return fullExport;
};

// Run it:
// exportEverything();


// ============================================
// Quick Access
// ============================================

console.log(`
🎨 CSS Extraction Scripts Loaded!

Quick commands:
1. extractCompleteDesignSystem()  - Extract all design tokens
2. extractElementStyles()         - Extract selected element ($0)
3. extractComponentPatterns()     - Extract button, card, input patterns
4. exportEverything()            - Export everything as JSON

💡 Tip: Select an element in Elements tab, then run extractElementStyles()
`);
