# Green Stay Design System

**A comprehensive design system for the eco-tourism rental platform**

## Design Philosophy

Green Stay's design system is built around three core principles:
1. **Sustainability**: Visual elements that reflect environmental consciousness
2. **Accessibility**: Inclusive design that works for everyone
3. **Authenticity**: Cultural respect and local integration

---

## Color System

### Primary Palette

```css
/* Primary Green - Main brand color */
--primary: 142 76% 36%;           /* #22c55e */
--primary-foreground: 0 0% 98%;   /* #fafafa */

/* Secondary Green - Supporting actions */
--secondary-green: 134 61% 41%;   /* #16a34a */

/* Accent Colors */
--accent-blue: 217 91% 60%;       /* #3b82f6 */
--accent-orange: 25 95% 53%;      /* #f97316 */
```

### Neutral Palette

```css
/* Background Colors */
--background: 0 0% 100%;          /* #ffffff */
--muted: 0 0% 96.1%;             /* #f5f5f5 */
--card: 0 0% 100%;               /* #ffffff */

/* Text Colors */
--foreground: 0 0% 3.9%;         /* #0a0a0a */
--muted-foreground: 0 0% 45.1%;  /* #737373 */

/* Border Colors */
--border: 0 0% 89.8%;            /* #e5e5e5 */
--input: 0 0% 89.8%;             /* #e5e5e5 */
```

### Semantic Colors

```css
/* Status Colors */
--destructive: 0 84.2% 60.2%;    /* #ef4444 - Error */
--warning: 38 92% 50%;           /* #f59e0b - Warning */
--success: 142 76% 36%;          /* #22c55e - Success */
--info: 217 91% 60%;             /* #3b82f6 - Info */
```

### Accessibility Colors

```css
/* High Contrast Mode */
.high-contrast {
  --background: 0 0% 100%;        /* Pure white */
  --foreground: 0 0% 0%;          /* Pure black */
  --primary: 0 0% 0%;             /* Black for maximum contrast */
  --border: 0 0% 50%;             /* 50% gray for clear boundaries */
}
```

---

## Typography System

### Font Stack

```css
/* Primary Font Family */
font-family: Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;

/* Fallback Stack */
font-family: system-ui, -apple-system, sans-serif;
```

### Type Scale

| Element | Desktop | Mobile | Weight | Line Height | Usage |
|---------|---------|--------|--------|-------------|-------|
| **H1** | 48px | 36px | 700 | 1.2 | Page titles |
| **H2** | 36px | 28px | 600 | 1.3 | Section headers |
| **H3** | 24px | 20px | 600 | 1.4 | Card titles |
| **H4** | 20px | 18px | 600 | 1.4 | Subsections |
| **Body Large** | 18px | 16px | 400 | 1.6 | Important text |
| **Body** | 16px | 16px | 400 | 1.5 | Default text |
| **Body Small** | 14px | 14px | 400 | 1.4 | Secondary text |
| **Caption** | 12px | 12px | 400 | 1.3 | Labels, captions |

### Responsive Typography

```css
/* Scalable font system */
:root {
  --font-size-scale: 1;
}

body {
  font-size: calc(1rem * var(--font-size-scale));
}

/* Accessibility scaling */
.font-small { --font-size-scale: 0.875; }
.font-large { --font-size-scale: 1.125; }
.font-xl { --font-size-scale: 1.25; }
```

---

## Spacing System

### Base Unit: 8px

| Token | Value | Usage |
|-------|-------|-------|
| **xs** | 4px | Tight spacing, borders |
| **sm** | 8px | Small gaps, padding |
| **md** | 16px | Default spacing |
| **lg** | 24px | Section spacing |
| **xl** | 32px | Large gaps |
| **2xl** | 48px | Major sections |
| **3xl** | 64px | Page sections |
| **4xl** | 96px | Hero sections |

### Layout Grid

```css
/* Container Sizes */
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
}

/* Responsive Breakpoints */
@media (min-width: 640px) { /* sm */ }
@media (min-width: 768px) { /* md */ }
@media (min-width: 1024px) { /* lg */ }
@media (min-width: 1280px) { /* xl */ }
```

---

## Component Library

### Buttons

#### Primary Button
```css
.btn-primary {
  background: hsl(var(--primary));
  color: hsl(var(--primary-foreground));
  padding: 12px 24px;
  border-radius: 8px;
  font-weight: 500;
  transition: all 0.2s ease;
}

.btn-primary:hover {
  background: hsl(var(--primary) / 0.9);
  transform: translateY(-1px);
  box-shadow: 0 4px 12px hsl(var(--primary) / 0.3);
}
```

#### Secondary Button
```css
.btn-secondary {
  background: hsl(var(--secondary));
  color: hsl(var(--secondary-foreground));
  border: 1px solid hsl(var(--border));
}
```

#### Button Sizes
- **Small**: 8px 16px, 14px font
- **Medium**: 12px 24px, 16px font (default)
- **Large**: 16px 32px, 18px font

### Cards

#### Rental Card
```css
.rental-card {
  background: hsl(var(--card));
  border: 1px solid hsl(var(--border));
  border-radius: 12px;
  overflow: hidden;
  transition: all 0.3s ease;
  box-shadow: 0 2px 8px hsl(var(--foreground) / 0.1);
}

.rental-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px hsl(var(--foreground) / 0.15);
}
```

#### Package Card
```css
.package-card {
  background: hsl(var(--card));
  border: 2px solid hsl(var(--border));
  border-radius: 16px;
  padding: 32px;
  text-align: center;
}

.package-card.popular {
  border-color: hsl(var(--primary));
  position: relative;
}
```

### Forms

#### Input Fields
```css
.form-input {
  width: 100%;
  padding: 12px 16px;
  border: 1px solid hsl(var(--border));
  border-radius: 8px;
  font-size: 16px;
  transition: border-color 0.2s ease;
}

.form-input:focus {
  outline: none;
  border-color: hsl(var(--primary));
  box-shadow: 0 0 0 3px hsl(var(--primary) / 0.1);
}
```

#### Form Validation
```css
.form-input.error {
  border-color: hsl(var(--destructive));
}

.form-error {
  color: hsl(var(--destructive));
  font-size: 14px;
  margin-top: 4px;
}
```

### Navigation

#### Header Navigation
```css
.nav-header {
  background: hsl(var(--background) / 0.95);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid hsl(var(--border));
  position: sticky;
  top: 0;
  z-index: 50;
}

.nav-link {
  color: hsl(var(--muted-foreground));
  font-weight: 500;
  transition: color 0.2s ease;
}

.nav-link:hover,
.nav-link.active {
  color: hsl(var(--primary));
}
```

#### Mobile Navigation
```css
.mobile-nav {
  position: fixed;
  top: 0;
  right: 0;
  height: 100vh;
  width: 320px;
  background: hsl(var(--background));
  transform: translateX(100%);
  transition: transform 0.3s ease;
}

.mobile-nav.open {
  transform: translateX(0);
}
```

---

## Accessibility Features

### Focus States

```css
/* Visible focus indicators */
.focus-visible {
  outline: 2px solid hsl(var(--primary));
  outline-offset: 2px;
}

/* Skip to content link */
.skip-link {
  position: absolute;
  top: -40px;
  left: 6px;
  background: hsl(var(--primary));
  color: hsl(var(--primary-foreground));
  padding: 8px 16px;
  border-radius: 4px;
  text-decoration: none;
  z-index: 100;
}

.skip-link:focus {
  top: 6px;
}
```

### Accessibility Toolbar

```css
.accessibility-toolbar {
  position: fixed;
  top: 16px;
  right: 16px;
  background: hsl(var(--background));
  border: 1px solid hsl(var(--border));
  border-radius: 8px;
  padding: 8px;
  display: flex;
  gap: 8px;
  z-index: 50;
  box-shadow: 0 4px 12px hsl(var(--foreground) / 0.1);
}

.accessibility-btn {
  padding: 8px 12px;
  border: 1px solid hsl(var(--border));
  border-radius: 6px;
  background: hsl(var(--background));
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.accessibility-btn:hover {
  background: hsl(var(--muted));
}

.accessibility-btn[aria-pressed="true"] {
  background: hsl(var(--primary));
  color: hsl(var(--primary-foreground));
  border-color: hsl(var(--primary));
}
```

---

## Layout Patterns

### Hero Section

```css
.hero-section {
  background: linear-gradient(135deg, 
    hsl(var(--primary) / 0.1) 0%, 
    hsl(var(--secondary-green) / 0.1) 100%);
  padding: 96px 0;
  text-align: center;
}

.hero-content {
  max-width: 800px;
  margin: 0 auto;
}

.hero-title {
  font-size: clamp(2.5rem, 5vw, 4rem);
  font-weight: 700;
  line-height: 1.1;
  margin-bottom: 24px;
}
```

### Grid Layouts

```css
/* Responsive grid */
.grid-responsive {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 24px;
}

/* Rental grid */
.rentals-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 32px;
}

/* Package grid */
.packages-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 24px;
}
```

### Sidebar Layout

```css
.sidebar-layout {
  display: grid;
  grid-template-columns: 300px 1fr;
  gap: 32px;
}

@media (max-width: 1024px) {
  .sidebar-layout {
    grid-template-columns: 1fr;
  }
}
```

---

## Animation & Transitions

### Micro-interactions

```css
/* Hover animations */
.hover-lift {
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.hover-lift:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px hsl(var(--foreground) / 0.15);
}

/* Loading animations */
@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}

.loading {
  animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}

/* Fade in animation */
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

.fade-in {
  animation: fadeIn 0.6s ease-out;
}
```

### Page Transitions

```css
/* Smooth page transitions */
.page-transition {
  transition: opacity 0.3s ease, transform 0.3s ease;
}

.page-enter {
  opacity: 0;
  transform: translateY(20px);
}

.page-enter-active {
  opacity: 1;
  transform: translateY(0);
}
```

---

## Responsive Design

### Breakpoint Strategy

| Breakpoint | Width | Usage |
|------------|-------|-------|
| **xs** | < 640px | Mobile phones |
| **sm** | 640px+ | Large phones |
| **md** | 768px+ | Tablets |
| **lg** | 1024px+ | Laptops |
| **xl** | 1280px+ | Desktops |
| **2xl** | 1536px+ | Large screens |

### Mobile-First Approach

```css
/* Base styles for mobile */
.component {
  padding: 16px;
  font-size: 16px;
}

/* Tablet and up */
@media (min-width: 768px) {
  .component {
    padding: 24px;
    font-size: 18px;
  }
}

/* Desktop and up */
@media (min-width: 1024px) {
  .component {
    padding: 32px;
    font-size: 20px;
  }
}
```

### Touch Targets

```css
/* Minimum 44px touch targets */
.touch-target {
  min-height: 44px;
  min-width: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
}
```

---

## Icon System

### Icon Guidelines

- **Size**: 16px, 20px, 24px, 32px
- **Stroke Width**: 1.5px for consistency
- **Style**: Outline style from Lucide React
- **Color**: Inherit from parent or use semantic colors

```css
.icon {
  width: 1em;
  height: 1em;
  stroke-width: 1.5;
  color: currentColor;
}

.icon-sm { font-size: 16px; }
.icon-md { font-size: 20px; }
.icon-lg { font-size: 24px; }
.icon-xl { font-size: 32px; }
```

### Common Icons

- **Navigation**: Menu, X, ChevronDown, ArrowRight
- **Actions**: Plus, Minus, Edit, Trash2, Search
- **Status**: Check, X, AlertCircle, Info
- **Eco Features**: Leaf, Zap, Droplet, Sun
- **Amenities**: Wifi, Car, Users, Bed, Bath

---

## Brand Guidelines

### Logo Usage

- **Primary Logo**: Green Stay with leaf icon
- **Minimum Size**: 120px width
- **Clear Space**: 16px on all sides
- **Color Variations**: Full color, white, black

### Voice & Tone

- **Professional**: Knowledgeable about sustainability
- **Welcoming**: Inclusive and accessible
- **Authentic**: Respectful of local culture
- **Optimistic**: Positive about environmental impact

### Photography Style

- **Natural Lighting**: Bright, airy, natural light
- **Authentic Moments**: Real people enjoying experiences
- **Environmental Focus**: Showcase natural beauty
- **Cultural Respect**: Authentic representation of Uzbek culture

---

## Implementation Notes

### CSS Custom Properties

All design tokens are implemented as CSS custom properties for:
- Easy theming and customization
- Accessibility feature support (font scaling, high contrast)
- Consistent values across components
- Runtime theme switching capability

### Component Architecture

- **Atomic Design**: Atoms → Molecules → Organisms → Templates
- **Reusable Components**: Built with shadcn/ui foundation
- **Accessibility First**: WCAG 2.2 AA compliance built-in
- **Performance Optimized**: Lazy loading and code splitting

### Development Workflow

1. **Design Tokens**: Define in CSS custom properties
2. **Component Library**: Build reusable components
3. **Page Templates**: Compose pages from components
4. **Testing**: Accessibility and responsive testing
5. **Documentation**: Maintain design system docs

This design system ensures consistency, accessibility, and maintainability across the entire Green Stay platform while reflecting the brand's commitment to sustainability and cultural authenticity.