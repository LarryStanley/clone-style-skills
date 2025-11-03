---
name: style-clone-skill
description: Extract and replicate website design styles with 100% fidelity. Use when user wants to copy a website's design, create style guides from existing sites, or build UI matching specific design references. Triggers include "copy this website style", "extract design system", "replicate this UI", or "create style guide from website".
allowed-tools: mcp__chrome-devtools__*, Write, Read, Edit, Bash
---

# Style Clone Skill

## Overview
This skill extracts high-fidelity design systems from existing websites and generates accurate style guides that can be used to create pixel-perfect UI replications. Unlike screenshot-based approaches that achieve only 60-70% accuracy, this workflow uses real CSS extraction and iterative refinement to achieve 100% design fidelity.

## When to Use This Skill
- User wants to replicate a website's design style
- User asks to "copy this design" or "match this style"
- User wants to extract a design system from an existing site
- User needs a detailed style guide for consistent UI generation

## Core Workflow

### Phase 1: High-Fidelity Context Extraction

1. **Navigate to Target Website**
   - Use Chrome MCP tools to open the target website
   - Example: `mcp__chrome-devtools__navigate_page` with the target URL

2. **Extract CSS Styles**
   - Use `mcp__chrome-devtools__evaluate_script` to extract all CSS:
   ```javascript
   () => {
     const styles = Array.from(document.styleSheets)
       .filter(sheet => {
         try { return sheet.cssRules; } catch(e) { return false; }
       })
       .map(sheet => Array.from(sheet.cssRules).map(rule => rule.cssText).join('\n'))
       .join('\n');
     return styles;
   }
   ```

3. **Capture HTML Structure**
   - Use `mcp__chrome-devtools__evaluate_script` to get the main HTML:
   ```javascript
   () => document.documentElement.outerHTML
   ```

4. **Take Visual Reference**
   - Use `mcp__chrome-devtools__take_screenshot` with `fullPage: true` for visual reference

### Phase 2: Reference Implementation

1. **Create Initial Recreation**
   - Build a single-page HTML file that captures the essence of the design
   - Use extracted CSS and HTML as foundation
   - Name it: `[sitename]-reference.html`
   - Focus on one representative page/section first

2. **Iterative Refinement**
   - Compare the recreation with original using screenshots
   - Use Chrome DevTools to inspect specific elements if needed
   - Make incremental adjustments until pixel-perfect
   - Common adjustments:
     - Color values (use exact hex/rgb from extracted CSS)
     - Spacing and padding
     - Typography (font family, size, weight, line-height)
     - Border radius and shadows
     - Layout alignment

3. **User Feedback Loop**
   - Ask user: "I've created an initial reference page. Please review and let me know which aspects need adjustment."
   - Continue iterating based on feedback

### Phase 3: Style Guide Generation

Once the reference page is approved, generate a comprehensive style guide with this structure:

```markdown
# [Brand/Website Name] Style Guide

## 1. Overview
Brief description of the overall design aesthetic and principles.

## 2. Color Palette

### Primary Colors
- Primary: #hexcode (name/usage)
- Secondary: #hexcode (name/usage)

### Neutral Colors
- Background: #hexcode
- Text: #hexcode
- Border: #hexcode

### Semantic Colors
- Success: #hexcode
- Warning: #hexcode
- Error: #hexcode
- Info: #hexcode

### Gradients
- [Name]: linear-gradient(...)

## 3. Typography

### Font Families
- Primary: [font-family]
- Secondary: [font-family]
- Monospace: [font-family]

### Type Scale
- Heading 1: [size/weight/line-height]
- Heading 2: [size/weight/line-height]
- Heading 3: [size/weight/line-height]
- Body: [size/weight/line-height]
- Small: [size/weight/line-height]

### Font Weights
- Light: 300
- Regular: 400
- Medium: 500
- Semibold: 600
- Bold: 700

## 4. Spacing System
- xs: [value]
- sm: [value]
- md: [value]
- lg: [value]
- xl: [value]
- 2xl: [value]

## 5. Layout
- Max width: [value]
- Container padding: [value]
- Grid columns: [value]
- Grid gap: [value]

## 6. Border Radius
- sm: [value]
- md: [value]
- lg: [value]
- full: [value]

## 7. Shadows
- sm: [box-shadow value]
- md: [box-shadow value]
- lg: [box-shadow value]
- xl: [box-shadow value]

## 8. Component Styles

### Buttons
- Primary: [styles]
- Secondary: [styles]
- Hover states: [styles]
- Disabled states: [styles]

### Inputs
- Default: [styles]
- Focus: [styles]
- Error: [styles]

### Cards
- Background: [styles]
- Border: [styles]
- Padding: [styles]

### Navigation
- [Specific navigation styles]

## 9. Animations & Transitions
- Default transition: [value]
- Hover effects: [description]
- Page transitions: [description]

## 10. Responsive Breakpoints
- Mobile: [value]
- Tablet: [value]
- Desktop: [value]
- Wide: [value]
```

Save this as `style-guide.md` in the project root.

### Phase 4: Application

1. **Generate New UI Components**
   - Reference the style guide when creating new designs
   - Always remind user: "I'll use the style guide from style-guide.md to ensure consistency"

2. **Framework Integration**
   - For Next.js/React: Create reusable components with the extracted styles
   - For HTML/CSS: Use the extracted CSS directly
   - Break down into modular, reusable components

3. **Use Enhanced Design Principles**
   When generating UI, apply these principles for better quality:
   - **Visual Hierarchy**: Clear information hierarchy with proper sizing and spacing
   - **Consistency**: Use the style guide values strictly - no arbitrary values
   - **Whitespace**: Generous spacing for breathing room
   - **Alignment**: Everything should align to a grid
   - **Contrast**: Ensure text has sufficient contrast ratios (WCAG AA minimum)
   - **Interactive States**: Include hover, focus, active, and disabled states
   - **Responsive Design**: Mobile-first approach with proper breakpoints
   - **Accessibility**: Semantic HTML, ARIA labels, keyboard navigation

4. **Additional Artifacts**
   The style guide can be used for:
   - Slide decks (create presentations matching brand)
   - Product demo animations (using Framer Motion)
   - Email templates
   - Documentation sites
   - Marketing materials

## Example Prompts for Users

After generating the style guide, suggest these follow-up actions:

```
Now that we have the style guide, you can:
1. "Help me design a [component type] using this style"
2. "Create a [page type] page following the style guide"
3. "Build a Next.js app with these styles in [folder]"
4. "Generate a slide deck using this design system"
5. "Create an animated demo using Framer Motion with this style"
```

## Output Files

Always create these files:
1. `[sitename]-reference.html` - Reference implementation
2. `style-guide.md` - Comprehensive style guide
3. `extracted-styles.css` - Raw extracted CSS (optional, for reference)

## Important Notes

- **Accuracy First**: The goal is 100% fidelity, not approximation
- **Iterate**: Don't expect perfection on first try - refine based on comparison
- **Extract, Don't Guess**: Always use real CSS values, never approximate
- **Document Everything**: The style guide should be detailed enough that anyone can replicate the design
- **User Collaboration**: This is a co-creation process - involve user in refinement

## Troubleshooting

**Problem**: CSS extraction returns empty or incomplete styles
**Solution**: Some stylesheets may be blocked by CORS. Use `mcp__chrome-devtools__evaluate_script` to get computed styles of specific elements instead.

**Problem**: Colors don't match exactly
**Solution**: Use Chrome DevTools to inspect the exact element and get computed color values with:
```javascript
(el) => window.getComputedStyle(el).backgroundColor
```

**Problem**: Layout doesn't align properly
**Solution**: Extract the exact flexbox/grid properties and spacing values from the original.

## Success Criteria

The style replication is successful when:
- ✅ Colors match exactly (no approximations)
- ✅ Typography scale and weights are identical
- ✅ Spacing follows the same system
- ✅ Components have the same visual weight and hierarchy
- ✅ User confirms the design "feels" the same
- ✅ Style guide is detailed enough to generate new consistent designs
