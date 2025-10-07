# Figma Design Import Guide

## Why JSON Import Doesn't Work
Figma doesn't support direct JSON file imports. The `.fig` format is proprietary and binary, not readable JSON.

## Alternative Methods to Get Designs into Figma

### Method 1: Create from Scratch (Recommended)
Use this design specification to manually create your design system in Figma:

#### 🎨 Color Palette
```
Primary Blue: #2981E3 (rgb(41, 129, 227))
Secondary Purple: #8033CC (rgb(128, 51, 204))
Background Light: #FFFFFF (rgb(255, 255, 255))
Background Dark: #17171B (rgb(23, 23, 27))
Text Primary: #1C1C1C (rgb(28, 28, 28))
Text Secondary: #666666 (rgb(102, 102, 102))
Border: #E5E5E5 (rgb(229, 229, 229))
```

#### 📝 Typography Scale
```
H1 (Hero): Inter Bold, 48px, Line Height 1.2
H2 (Section): Inter SemiBold, 32px, Line Height 1.25
H3 (Card Title): Inter SemiBold, 24px, Line Height 1.3
H4 (Subsection): Inter SemiBold, 20px, Line Height 1.4
Body Large: Inter Regular, 18px, Line Height 1.6
Body: Inter Regular, 16px, Line Height 1.6
Body Small: Inter Regular, 14px, Line Height 1.6
Caption: Inter Medium, 12px, Line Height 1.5
```

#### 📐 Spacing System
```
4px, 8px, 12px, 16px, 24px, 32px, 48px, 64px, 96px, 128px
```

#### 🧩 Component Specifications

**Navigation Bar:**
- Width: 1200px (desktop), Height: 80px
- Background: White with shadow (0, 2px, 8px, rgba(0,0,0,0.1))
- Logo: "Lei Zhang" - Inter Bold, 20px
- Nav links: Inter Medium, 16px, spacing 32px between items

**Primary Button:**
- Width: 180px, Height: 50px
- Background: #2981E3, Corner radius: 8px
- Text: Inter SemiBold, 16px, White
- Shadow: 0, 4px, 12px, rgba(41, 129, 227, 0.3)

**Project Card:**
- Width: 350px, Height: 280px
- Background: White, Border: 1px #E5E5E5, Corner radius: 12px
- Image area: 318x160px, Corner radius: 8px
- Title: Inter SemiBold, 18px, #1C1C1C
- Description: Inter Regular, 14px, #666666

### Method 2: Use Figma Templates
1. Search Figma Community for "Personal Portfolio" or "Developer Portfolio"
2. Duplicate a template and customize with your content
3. Popular templates: "Portfolio Website Template", "Developer Portfolio UI Kit"

### Method 3: Import from Sketch
If you have Sketch, I can create a .sketch file instead:

### Method 4: Use Figma Plugins
- **HTML/CSS to Figma**: Convert HTML layouts to Figma
- **Design Tokens**: Import design systems from JSON
- **Content Reel**: Populate with your actual content

### Method 5: SVG Import for Icons/Graphics
I can create SVG files for:
- Logo variations
- Icons
- Illustrations
- Graphics

## Recommended Workflow

1. **Start Fresh in Figma:**
   - Create new file: "Lei Zhang Personal Website"
   - Set up pages: Design System, Desktop, Mobile, Components

2. **Build Design System First:**
   - Create color styles using the palette above
   - Set up text styles using the typography scale
   - Create spacing/grid system

3. **Create Components:**
   - Navigation component
   - Button variants (primary, secondary, ghost)
   - Card components (project, skill, experience)
   - Form elements

4. **Design Pages:**
   - Home (hero, featured projects, skills overview)
   - Portfolio (project grid with filters)
   - About (bio, photo, timeline)
   - Experience (timeline, company cards)
   - Contact (form, info)
   - Resume (PDF embed layout)
   - Blog (article cards, reading layout)

5. **Create Mobile Versions:**
   - Responsive breakpoints: 375px (mobile), 768px (tablet), 1200px (desktop)
   - Mobile navigation (hamburger menu)
   - Stacked layouts for mobile

## Page Layout Specifications

### Home Page (Desktop: 1200px)
```
Header: 80px height
Hero Section: 600px height
  - Left: Text content (600px width)
  - Right: Profile image (200px circle)
Featured Projects: 600px height
  - 3-column grid, 350px cards
Skills Overview: 400px height
  - 4-column grid for skill categories
Footer: 200px height
```

### Mobile Layout (375px)
```
Header: 60px height (hamburger menu)
Hero: 400px height (centered, stacked)
Projects: Scroll horizontal or vertical stack
Skills: 2-column grid
```

Would you like me to create specific SVG assets, provide more detailed specifications for any component, or help you set up the Figma file step by step?
