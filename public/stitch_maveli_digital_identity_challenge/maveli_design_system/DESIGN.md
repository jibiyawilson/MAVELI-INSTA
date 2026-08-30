---
name: Maveli Design System
colors:
  surface: '#fff8f0'
  surface-dim: '#e1d9cc'
  surface-bright: '#fff8f0'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#fbf3e5'
  surface-container: '#f5eddf'
  surface-container-high: '#efe7da'
  surface-container-highest: '#eae1d4'
  on-surface: '#1f1b13'
  on-surface-variant: '#4d4635'
  inverse-surface: '#343027'
  inverse-on-surface: '#f8f0e2'
  outline: '#7f7663'
  outline-variant: '#d0c5af'
  surface-tint: '#735c00'
  primary: '#735c00'
  on-primary: '#ffffff'
  primary-container: '#d4af37'
  on-primary-container: '#554300'
  inverse-primary: '#e9c349'
  secondary: '#1b6d24'
  on-secondary: '#ffffff'
  secondary-container: '#a0f399'
  on-secondary-container: '#217128'
  tertiary: '#415ba4'
  on-tertiary: '#ffffff'
  tertiary-container: '#97b0ff'
  on-tertiary-container: '#254188'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffe088'
  primary-fixed-dim: '#e9c349'
  on-primary-fixed: '#241a00'
  on-primary-fixed-variant: '#574500'
  secondary-fixed: '#a3f69c'
  secondary-fixed-dim: '#88d982'
  on-secondary-fixed: '#002204'
  on-secondary-fixed-variant: '#005312'
  tertiary-fixed: '#dbe1ff'
  tertiary-fixed-dim: '#b4c5ff'
  on-tertiary-fixed: '#00174b'
  on-tertiary-fixed-variant: '#27438a'
  background: '#fff8f0'
  on-background: '#1f1b13'
  surface-variant: '#eae1d4'
typography:
  display-lg:
    fontFamily: Playfair Display
    fontSize: 64px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 40px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1'
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  container-max: 1280px
  gutter: 24px
  margin-mobile: 20px
  section-gap: 120px
  stack-sm: 8px
  stack-md: 16px
  stack-lg: 32px
---

## Brand & Style
The design system bridges the gap between the majestic heritage of Kerala's Onam festival and the fast-paced, high-fidelity visual language of Gen-Z social media. It is a premium, "Heritage-Modern" aesthetic that treats cultural motifs with the same polish as a luxury fashion editorial.

The style utilizes **Modern Glassmorphism** and **Minimalist** layout structures to ensure the interface feels airy and sophisticated. It avoids cluttered traditionalism by using ample white space and precise typography, while injecting energy through vibrant, sunset-inspired gradients that mimic the saturation of Instagram's UI. The emotional goal is to evoke a sense of festive royalty—welcoming the legendary King Mahabali into a sleek, digital-first world.

## Colors
The palette is rooted in the "Kasavu" aesthetic—the iconic cream and gold of Kerala textiles. 

- **Primary (Royal Gold):** Used for key branding elements, premium borders, and call-to-action highlights.
- **Secondary (Kerala Green):** Represents the lush landscape and plantain leaves, used for success states and organic decorative elements.
- **Background (Cream):** A warm off-white that feels more premium and less sterile than pure white.
- **Accent (Instagram Gradient):** Reserved for high-energy interactive elements like story rings, notifications, or "Trending" badges to ground the design in Gen-Z aesthetics.
- **Neutral:** Deep charcoal (#1A1A1A) is used for text to maintain high legibility against the cream background.

## Typography
The typography system relies on a high-contrast pairing. **Playfair Display** provides a sense of editorial luxury and royal authority, used exclusively for headlines and large display quotes. **Inter** provides a functional, systematic counterpoint for body copy and UI labels, ensuring the platform feels like a modern tech product.

Large headings should use tight letter spacing to feel "designed," while labels and small captions should have increased letter spacing for clarity and a premium feel.

## Layout & Spacing
The layout follows a **Fixed Grid** model on desktop (12 columns) and a fluid model on mobile. A significant emphasis is placed on "Vertical Rhythm," using large 120px gaps between major sections to allow the design to breathe.

Content should be centered and contained within a 1280px max-width to maintain a premium, balanced feel. Use asymmetrical placements for decorative "Pookalam" floral motifs to break the grid occasionally, creating a more organic and festive flow.

## Elevation & Depth
Depth is achieved through **Glassmorphism** and **Soft Tonal Layering**. 

1.  **Base Layer:** The Cream background (#FDFBF7) with subtle, large-scale floral watermarks.
2.  **Surface Layer:** White cards with a very soft, diffused shadow (Blur: 30px, Opacity: 5%, Color: #D4AF37 tinted).
3.  **Overlay Layer:** Semi-transparent "frosted glass" panels (Blur: 12px) used for navigation bars and modal backgrounds. This creates a sense of light and air, preventing the "heavy" feel of traditional festive designs.

## Shapes
The design system uses **Rounded (0.5rem)** as the base, but scales up to **2xl (1.5rem)** for primary content cards and "Instagram-style" post containers. 

Circular geometry is a recurring motif, inspired by the *Pookalam* (flower carpet). Profile pictures, progress rings, and decorative icons should always be perfectly circular to maintain this symbolic connection.

## Components

### Buttons
- **Primary:** Solid Royal Gold with a subtle shine gradient. On hover, it expands slightly (1.02 scale) with a smooth 300ms transition.
- **Secondary:** Transparent with a thin (1px) Royal Gold border.
- **Social Action:** Instagram-style buttons with the sunset gradient as a background on hover.

### Cards (2xl)
- High-corner radius (24px).
- Content is padded with 32px of internal spacing.
- Includes a subtle 1px border in #D4AF37 at 20% opacity to define the edge against the cream background.

### Instagram-style UI
- **Story Rings:** User avatars for competition leaders should be encased in a gradient ring (Instagram-inspired) to denote "Active" or "Trending" status.
- **Post Previews:** Square aspect ratios for competition entries with a glassmorphic footer overlay containing the user's name and vote count.

### Festive Motifs
- **Pookalam Geometry:** Use CSS-based circular repeating patterns for section backgrounds.
- **Pills/Chips:** Small, highly rounded labels used for categories (e.g., "Classic Onam," "Modern Twist") using the Secondary Green color with 10% opacity.

### Input Fields
- Soft white backgrounds, minimal borders, and Playfair Display labels for a sophisticated data-entry experience.