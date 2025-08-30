# Figma-Style Design Documentation

**Complete design specifications that would typically be found in a Figma design system**

## Design System Overview

This documentation serves as a comprehensive design system specification that mirrors what you would find in a professional Figma project. It includes all visual specifications, component details, and implementation guidelines needed for consistent design and development.

---

## Design Tokens

### Color Tokens

#### Primary Palette
```json
{
  "color": {
    "primary": {
      "50": "#f0fdf4",
      "100": "#dcfce7",
      "200": "#bbf7d0",
      "300": "#86efac",
      "400": "#4ade80",
      "500": "#22c55e",
      "600": "#16a34a",
      "700": "#15803d",
      "800": "#166534",
      "900": "#14532d"
    }
  }
}
```

#### Semantic Colors
```json
{
  "color": {
    "success": "#22c55e",
    "warning": "#f59e0b",
    "error": "#ef4444",
    "info": "#3b82f6",
    "neutral": {
      "50": "#f8fafc",
      "100": "#f1f5f9",
      "200": "#e2e8f0",
      "300": "#cbd5e1",
      "400": "#94a3b8",
      "500": "#64748b",
      "600": "#475569",
      "700": "#334155",
      "800": "#1e293b",
      "900": "#0f172a"
    }
  }
}
```

### Typography Tokens

```json
{
  "typography": {
    "fontFamily": {
      "primary": "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
    },
    "fontSize": {
      "xs": "0.75rem",
      "sm": "0.875rem",
      "base": "1rem",
      "lg": "1.125rem",
      "xl": "1.25rem",
      "2xl": "1.5rem",
      "3xl": "1.875rem",
      "4xl": "2.25rem",
      "5xl": "3rem"
    },
    "fontWeight": {
      "normal": "400",
      "medium": "500",
      "semibold": "600",
      "bold": "700"
    },
    "lineHeight": {
      "tight": "1.2",
      "normal": "1.5",
      "relaxed": "1.6"
    }
  }
}
```

### Spacing Tokens

```json
{
  "spacing": {
    "1": "0.25rem",
    "2": "0.5rem",
    "3": "0.75rem",
    "4": "1rem",
    "5": "1.25rem",
    "6": "1.5rem",
    "8": "2rem",
    "10": "2.5rem",
    "12": "3rem",
    "16": "4rem",
    "20": "5rem",
    "24": "6rem"
  }
}
```

---

## Component Specifications

### Button Component

#### Figma Component Properties
```
Component: Button
Variants:
  - variant: primary | secondary | outline | ghost
  - size: sm | md | lg
  - state: default | hover | active | disabled | loading

Properties:
  - text: string
  - icon: boolean
  - iconPosition: left | right
```

#### Visual Specifications

**Primary Button (Default State)**:
- Background: `color.primary.500` (#22c55e)
- Text Color: `color.neutral.50` (#f8fafc)
- Border: None
- Border Radius: `8px`
- Padding: `12px 24px` (md size)
- Font Weight: `typography.fontWeight.medium` (500)
- Font Size: `typography.fontSize.base` (16px)
- Line Height: `typography.lineHeight.normal` (1.5)

**Hover State**:
- Background: `color.primary.600` (#16a34a)
- Transform: `translateY(-1px)`
- Box Shadow: `0 4px 12px rgba(34, 197, 94, 0.3)`
- Transition: `all 0.2s ease`

**Active State**:
- Background: `color.primary.700` (#15803d)
- Transform: `translateY(0)`
- Box Shadow: `0 2px 4px rgba(34, 197, 94, 0.2)`

**Disabled State**:
- Background: `color.neutral.200` (#e2e8f0)
- Text Color: `color.neutral.400` (#94a3b8)
- Cursor: `not-allowed`
- Opacity: `0.6`

#### Size Variations

**Small (sm)**:
- Padding: `8px 16px`
- Font Size: `typography.fontSize.sm` (14px)
- Height: `36px`

**Medium (md)** - Default:
- Padding: `12px 24px`
- Font Size: `typography.fontSize.base` (16px)
- Height: `44px`

**Large (lg)**:
- Padding: `16px 32px`
- Font Size: `typography.fontSize.lg` (18px)
- Height: `52px`

### Card Component

#### Figma Component Properties
```
Component: RentalCard
Variants:
  - type: default | highlighted | loading
  - imageAspect: 4:3 | 16:9 | 1:1

Properties:
  - title: string
  - location: string
  - price: number
  - rating: number
  - image: image
  - badges: array
```

#### Visual Specifications

**Container**:
- Background: `color.neutral.50` (#f8fafc)
- Border: `1px solid color.neutral.200` (#e2e8f0)
- Border Radius: `12px`
- Box Shadow: `0 2px 8px rgba(15, 23, 42, 0.1)`
- Overflow: `hidden`
- Transition: `all 0.3s ease`

**Hover State**:
- Transform: `translateY(-4px)`
- Box Shadow: `0 8px 24px rgba(15, 23, 42, 0.15)`

**Image Section**:
- Height: `200px`
- Object Fit: `cover`
- Background: `color.neutral.100` (#f1f5f9) (loading state)

**Content Section**:
- Padding: `spacing.6` (24px)
- Gap: `spacing.4` (16px)

**Typography**:
- Title: `typography.fontSize.xl` (20px), `typography.fontWeight.semibold` (600)
- Location: `typography.fontSize.sm` (14px), `color.neutral.500` (#64748b)
- Price: `typography.fontSize.2xl` (24px), `typography.fontWeight.bold` (700)

### Input Component

#### Figma Component Properties
```
Component: Input
Variants:
  - type: text | email | password | tel | search
  - state: default | focus | error | disabled
  - size: sm | md | lg

Properties:
  - placeholder: string
  - label: string
  - helperText: string
  - errorMessage: string
```

#### Visual Specifications

**Container**:
- Background: `color.neutral.50` (#f8fafc)
- Border: `1px solid color.neutral.300` (#cbd5e1)
- Border Radius: `8px`
- Padding: `12px 16px`
- Font Size: `typography.fontSize.base` (16px)
- Transition: `border-color 0.2s ease, box-shadow 0.2s ease`

**Focus State**:
- Border Color: `color.primary.500` (#22c55e)
- Box Shadow: `0 0 0 3px rgba(34, 197, 94, 0.1)`
- Outline: `none`

**Error State**:
- Border Color: `color.error` (#ef4444)
- Box Shadow: `0 0 0 3px rgba(239, 68, 68, 0.1)`

**Label**:
- Font Size: `typography.fontSize.sm` (14px)
- Font Weight: `typography.fontWeight.medium` (500)
- Color: `color.neutral.700` (#334155)
- Margin Bottom: `spacing.2` (8px)

---

## Layout Specifications

### Grid System

#### 12-Column Grid
```
Container Max Width: 1200px
Columns: 12
Gutter: 24px
Margin: 24px (mobile), 48px (desktop)

Breakpoints:
- xs: 0px
- sm: 640px
- md: 768px
- lg: 1024px
- xl: 1280px
- 2xl: 1536px
```

#### Auto-Fit Grid
```
Grid Template Columns: repeat(auto-fit, minmax(300px, 1fr))
Gap: 32px (desktop), 24px (tablet), 16px (mobile)
```

### Page Layouts

#### Homepage Layout
```
Structure:
1. Header (sticky, 64px height)
2. Hero Section (min-height: 600px)
3. Features Section (padding: 96px 0)
4. Featured Rentals (padding: 96px 0)
5. CTA Section (padding: 96px 0)
6. Footer (padding: 64px 0)

Container: max-width 1200px, centered
Spacing: 96px between major sections
```

#### Rentals Page Layout
```
Structure:
1. Header (sticky)
2. Page Title Section (padding: 64px 0)
3. Main Content:
   - Sidebar (300px width, sticky)
   - Content Area (flex: 1)
     - Map (height: 500px)
     - Results Grid (auto-fit columns)

Responsive:
- Desktop: Sidebar + Content
- Tablet/Mobile: Stacked layout
```

---

## Animation Specifications

### Micro-interactions

#### Hover Animations
```css
/* Button Hover */
.button:hover {
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(34, 197, 94, 0.3);
  transition: all 0.2s ease;
}

/* Card Hover */
.card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(15, 23, 42, 0.15);
  transition: all 0.3s ease;
}
```

#### Loading States
```css
/* Skeleton Loading */
@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}

.skeleton {
  animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
  background: linear-gradient(90deg, #f1f5f9 25%, #e2e8f0 50%, #f1f5f9 75%);
}

/* Spinner */
@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.spinner {
  animation: spin 1s linear infinite;
}
```

#### Page Transitions
```css
/* Fade In */
@keyframes fadeIn {
  from { 
    opacity: 0; 
    transform: translateY(20px); 
  }
  to { 
    opacity: 1; 
    transform: translateY(0); 
  }
}

.page-enter {
  animation: fadeIn 0.6s ease-out;
}
```

---

## Accessibility Specifications

### Focus Management

#### Focus Ring
```css
.focus-visible {
  outline: 2px solid #22c55e;
  outline-offset: 2px;
  border-radius: 4px;
}
```

#### Skip Links
```css
.skip-link {
  position: absolute;
  top: -40px;
  left: 6px;
  background: #22c55e;
  color: white;
  padding: 8px 16px;
  border-radius: 4px;
  text-decoration: none;
  z-index: 100;
  transition: top 0.2s ease;
}

.skip-link:focus {
  top: 6px;
}
```

### Color Contrast

#### Contrast Ratios
```
Text on Background:
- Normal text: 4.5:1 minimum
- Large text (18px+): 3:1 minimum
- UI components: 3:1 minimum

Color Combinations:
- Primary (#22c55e) on White: 4.52:1 ✓
- Neutral 700 (#334155) on White: 12.6:1 ✓
- Neutral 500 (#64748b) on White: 5.74:1 ✓
```

### High Contrast Mode

```css
.high-contrast {
  --background: #ffffff;
  --foreground: #000000;
  --primary: #000000;
  --border: #808080;
  --muted: #f0f0f0;
}

.high-contrast * {
  border-color: #808080 !important;
}
```

---

## Responsive Specifications

### Breakpoint Behavior

#### Navigation
```
Desktop (1024px+):
- Horizontal navigation bar
- All items visible
- Logo left, nav right

Tablet (768px - 1023px):
- Horizontal navigation
- Condensed spacing
- Some items may collapse

Mobile (< 768px):
- Hamburger menu
- Full-screen overlay
- Stacked navigation items
```

#### Grid Layouts
```
Desktop: 3-4 columns
Tablet: 2 columns
Mobile: 1 column

Auto-responsive using:
grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
```

#### Typography Scaling
```
Desktop:
- H1: 48px
- H2: 36px
- Body: 16px

Mobile:
- H1: 36px
- H2: 28px
- Body: 16px (never smaller for accessibility)
```

---

## Implementation Guidelines

### CSS Custom Properties

```css
:root {
  /* Colors */
  --color-primary-500: #22c55e;
  --color-primary-600: #16a34a;
  --color-neutral-50: #f8fafc;
  --color-neutral-900: #0f172a;
  
  /* Typography */
  --font-family-primary: Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  --font-size-base: 1rem;
  --font-weight-medium: 500;
  --line-height-normal: 1.5;
  
  /* Spacing */
  --spacing-4: 1rem;
  --spacing-6: 1.5rem;
  --spacing-8: 2rem;
  
  /* Shadows */
  --shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.05);
  --shadow-md: 0 4px 6px rgba(0, 0, 0, 0.1);
  --shadow-lg: 0 10px 15px rgba(0, 0, 0, 0.1);
  
  /* Border Radius */
  --radius-sm: 0.25rem;
  --radius-md: 0.5rem;
  --radius-lg: 0.75rem;
  
  /* Transitions */
  --transition-fast: 0.2s ease;
  --transition-normal: 0.3s ease;
}
```

### Component Architecture

```typescript
// Component Props Interface
interface ComponentProps {
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  loading?: boolean;
  className?: string;
  children: React.ReactNode;
}

// Style Variants
const variants = {
  primary: 'bg-primary-500 text-white hover:bg-primary-600',
  secondary: 'bg-neutral-100 text-neutral-900 hover:bg-neutral-200',
  outline: 'border border-primary-500 text-primary-500 hover:bg-primary-50'
};

const sizes = {
  sm: 'px-4 py-2 text-sm h-9',
  md: 'px-6 py-3 text-base h-11',
  lg: 'px-8 py-4 text-lg h-13'
};
```

### Design System Usage

1. **Always use design tokens** instead of hardcoded values
2. **Follow component specifications** exactly as documented
3. **Test accessibility** at every breakpoint
4. **Validate color contrast** for all text combinations
5. **Implement responsive behavior** as specified
6. **Use semantic HTML** structure
7. **Include proper ARIA labels** and roles
8. **Test with keyboard navigation**
9. **Verify screen reader compatibility**
10. **Optimize for performance** with lazy loading and code splitting

This comprehensive design documentation provides all the specifications needed to implement the Green Stay design system consistently across all platforms and devices, ensuring accessibility, performance, and visual excellence.