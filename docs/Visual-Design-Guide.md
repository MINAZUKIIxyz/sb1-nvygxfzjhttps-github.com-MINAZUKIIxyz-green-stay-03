# Visual Design Guide

**Complete visual specifications and design guidelines for Green Stay**

## Brand Identity

### Brand Essence

**Mission**: Connecting eco-conscious travelers with sustainable accommodations while supporting local communities in Uzbekistan.

**Values**:
- **Sustainability**: Environmental responsibility in every decision
- **Authenticity**: Genuine respect for local culture and traditions
- **Accessibility**: Inclusive design for all users
- **Transparency**: Open about environmental impact and practices

**Personality**:
- Professional yet approachable
- Environmentally conscious
- Culturally respectful
- Innovation-driven
- Community-focused

---

## Logo System

### Primary Logo

**Construction**:
- **Icon**: Stylized leaf symbol (Lucide Leaf icon)
- **Wordmark**: "Green Stay" in Inter font, 700 weight
- **Spacing**: 8px gap between icon and text
- **Alignment**: Center-aligned vertically

**Proportions**:
- **Icon Size**: 24px (1.5em relative to text)
- **Text Size**: 16px base, scales with context
- **Total Height**: 32px standard size
- **Minimum Size**: 120px width for legibility

### Logo Variations

**Full Color** (Primary):
```css
.logo-primary {
  color: hsl(var(--primary)); /* Green */
}
```

**White** (On dark backgrounds):
```css
.logo-white {
  color: white;
}
```

**Black** (High contrast):
```css
.logo-black {
  color: black;
}
```

**Monochrome** (Single color):
```css
.logo-mono {
  color: currentColor;
}
```

### Logo Usage Guidelines

**Clear Space**:
- Minimum 16px clear space on all sides
- Use the height of the logo as the clear space unit

**Don'ts**:
- Don't stretch or distort the logo
- Don't use on busy backgrounds without proper contrast
- Don't change the spacing between icon and text
- Don't use colors outside the approved palette

---

## Color Psychology & Application

### Primary Green (#22c55e)

**Psychology**: Growth, nature, harmony, freshness, sustainability
**Usage**: 
- Primary actions (buttons, links)
- Brand elements (logo, highlights)
- Success states
- Eco-feature badges

**Accessibility**: 
- Contrast ratio: 4.52:1 on white (AA compliant)
- Safe for color-blind users when paired with icons/text

### Secondary Green (#16a34a)

**Psychology**: Stability, trust, environmental commitment
**Usage**:
- Secondary actions
- Hover states
- Supporting brand elements
- Navigation active states

### Neutral Palette

**Background Colors**:
- **Pure White (#ffffff)**: Clean, spacious feeling
- **Light Gray (#f5f5f5)**: Subtle section separation
- **Medium Gray (#737373)**: Secondary text, balanced

**Text Colors**:
- **Near Black (#0a0a0a)**: Primary text, maximum readability
- **Medium Gray (#737373)**: Secondary text, hierarchy
- **Light Gray (#a3a3a3)**: Disabled states, placeholders

### Accent Colors

**Blue (#3b82f6)**: Trust, reliability, information
- Usage: Info messages, links, accessibility features

**Orange (#f97316)**: Energy, enthusiasm, call-to-action
- Usage: Special offers, urgent actions, highlights

**Red (#ef4444)**: Attention, errors, warnings
- Usage: Error states, required fields, alerts

---

## Typography System

### Font Selection Rationale

**Inter Font Family**:
- **Legibility**: Excellent readability at all sizes
- **Accessibility**: Designed for screen reading
- **Modern**: Contemporary, professional appearance
- **Multilingual**: Supports Uzbek characters
- **Performance**: Optimized web font loading

### Typographic Hierarchy

#### Display Typography
```css
/* Hero Titles */
.text-display {
  font-size: clamp(2.5rem, 5vw, 4rem);
  font-weight: 700;
  line-height: 1.1;
  letter-spacing: -0.02em;
}
```

#### Heading Typography
```css
/* Page Titles */
.text-h1 {
  font-size: clamp(2rem, 4vw, 3rem);
  font-weight: 700;
  line-height: 1.2;
  letter-spacing: -0.01em;
}

/* Section Headers */
.text-h2 {
  font-size: clamp(1.5rem, 3vw, 2.25rem);
  font-weight: 600;
  line-height: 1.3;
}

/* Subsection Headers */
.text-h3 {
  font-size: clamp(1.25rem, 2vw, 1.5rem);
  font-weight: 600;
  line-height: 1.4;
}
```

#### Body Typography
```css
/* Large Body Text */
.text-lg {
  font-size: 1.125rem;
  font-weight: 400;
  line-height: 1.6;
}

/* Default Body Text */
.text-base {
  font-size: 1rem;
  font-weight: 400;
  line-height: 1.5;
}

/* Small Text */
.text-sm {
  font-size: 0.875rem;
  font-weight: 400;
  line-height: 1.4;
}
```

### Typography Best Practices

**Readability**:
- Minimum 16px font size for body text
- Maximum 75 characters per line
- Sufficient contrast ratios (4.5:1 minimum)
- Proper line spacing (1.4-1.6 for body text)

**Hierarchy**:
- Clear size differences between levels
- Consistent weight usage
- Proper semantic HTML tags
- Logical information flow

**Accessibility**:
- Scalable fonts (rem/em units)
- No text in images
- Proper heading structure
- Screen reader friendly

---

## Spacing & Layout

### Spatial Rhythm

**8px Base Unit System**:
```css
:root {
  --space-1: 0.25rem; /* 4px */
  --space-2: 0.5rem;  /* 8px */
  --space-3: 0.75rem; /* 12px */
  --space-4: 1rem;    /* 16px */
  --space-5: 1.25rem; /* 20px */
  --space-6: 1.5rem;  /* 24px */
  --space-8: 2rem;    /* 32px */
  --space-10: 2.5rem; /* 40px */
  --space-12: 3rem;   /* 48px */
  --space-16: 4rem;   /* 64px */
  --space-20: 5rem;   /* 80px */
  --space-24: 6rem;   /* 96px */
}
```

### Layout Principles

**Vertical Rhythm**:
- Consistent spacing between elements
- Larger spacing for section breaks
- Proportional relationships
- Breathing room around content

**Horizontal Alignment**:
- Grid-based layouts
- Consistent margins and padding
- Aligned text and elements
- Balanced white space

### Container Sizes

```css
/* Content Containers */
.container-sm { max-width: 640px; }   /* Forms, narrow content */
.container-md { max-width: 768px; }   /* Articles, single column */
.container-lg { max-width: 1024px; }  /* Standard pages */
.container-xl { max-width: 1280px; }  /* Wide layouts */
.container-2xl { max-width: 1536px; } /* Full-width sections */
```

---

## Visual Elements

### Shadows & Depth

**Elevation System**:
```css
/* Card Shadows */
.shadow-sm { box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05); }
.shadow-md { box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1); }
.shadow-lg { box-shadow: 0 10px 15px rgba(0, 0, 0, 0.1); }
.shadow-xl { box-shadow: 0 20px 25px rgba(0, 0, 0, 0.1); }

/* Interactive Shadows */
.shadow-hover { box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15); }
.shadow-focus { box-shadow: 0 0 0 3px rgba(34, 197, 94, 0.1); }
```

**Usage Guidelines**:
- **sm**: Subtle separation (borders alternative)
- **md**: Cards, buttons (default elevation)
- **lg**: Modals, dropdowns (floating elements)
- **xl**: Major sections, hero elements
- **hover**: Interactive feedback
- **focus**: Accessibility indicators

### Border Radius

**Radius Scale**:
```css
.rounded-sm { border-radius: 0.25rem; } /* 4px - Small elements */
.rounded-md { border-radius: 0.5rem; }  /* 8px - Buttons, inputs */
.rounded-lg { border-radius: 0.75rem; } /* 12px - Cards */
.rounded-xl { border-radius: 1rem; }    /* 16px - Large cards */
.rounded-2xl { border-radius: 1.5rem; } /* 24px - Hero sections */
.rounded-full { border-radius: 9999px; } /* Pills, avatars */
```

**Application**:
- Consistent radius within component families
- Larger radius for larger elements
- Full radius for pills and circular elements
- Subtle radius for professional appearance

### Gradients

**Brand Gradients**:
```css
/* Primary Gradient */
.gradient-primary {
  background: linear-gradient(135deg, 
    hsl(var(--primary)) 0%, 
    hsl(var(--secondary-green)) 100%);
}

/* Subtle Background */
.gradient-subtle {
  background: linear-gradient(135deg, 
    hsl(var(--primary) / 0.1) 0%, 
    hsl(var(--secondary-green) / 0.1) 100%);
}

/* Overlay Gradient */
.gradient-overlay {
  background: linear-gradient(180deg, 
    rgba(0, 0, 0, 0) 0%, 
    rgba(0, 0, 0, 0.6) 100%);
}
```

---

## Imagery Guidelines

### Photography Style

**Characteristics**:
- **Natural Lighting**: Bright, airy, golden hour preferred
- **Authentic Moments**: Real people, genuine interactions
- **Environmental Focus**: Nature, landscapes, eco-features
- **Cultural Respect**: Authentic Uzbek locations and people

**Technical Specifications**:
- **Resolution**: Minimum 1920px width for hero images
- **Aspect Ratios**: 16:9 (hero), 4:3 (cards), 1:1 (avatars)
- **Format**: WebP with JPEG fallback
- **Compression**: 80% quality for web optimization

### Image Treatment

**Color Grading**:
- Slightly warm tone (+100K color temperature)
- Enhanced greens and earth tones
- Consistent saturation levels
- Natural contrast enhancement

**Overlays**:
- Dark overlay (40% opacity) for text readability
- Gradient overlays for hero sections
- Subtle vignetting for focus

### Iconography

**Icon Style**:
- **Library**: Lucide React (outline style)
- **Weight**: 1.5px stroke width
- **Size**: 16px, 20px, 24px, 32px
- **Color**: Inherit from parent or semantic colors

**Usage Principles**:
- Consistent style throughout
- Meaningful and recognizable
- Proper sizing for context
- Accessible with text labels

---

## Layout Patterns

### Grid Systems

**12-Column Grid**:
```css
.grid-12 {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: 1.5rem;
}

/* Responsive Columns */
.col-span-12 { grid-column: span 12; } /* Full width */
.col-span-6 { grid-column: span 6; }   /* Half width */
.col-span-4 { grid-column: span 4; }   /* Third width */
.col-span-3 { grid-column: span 3; }   /* Quarter width */
```

**Auto-Fit Grid**:
```css
.grid-auto {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
}
```

### Common Layouts

**Hero Section**:
- Full viewport height option
- Centered content with max-width
- Background image with overlay
- Clear call-to-action placement

**Two-Column Layout**:
- Sidebar (300px) + Main content
- Responsive collapse to single column
- Proper spacing and alignment
- Mobile-first approach

**Card Grid**:
- Responsive auto-fit columns
- Consistent card heights
- Proper spacing between cards
- Hover effects for interactivity

---

## Responsive Design

### Breakpoint Strategy

**Mobile First Approach**:
```css
/* Base: Mobile (< 640px) */
.responsive-element {
  font-size: 1rem;
  padding: 1rem;
}

/* Small: Large phones (640px+) */
@media (min-width: 640px) {
  .responsive-element {
    font-size: 1.125rem;
    padding: 1.25rem;
  }
}

/* Medium: Tablets (768px+) */
@media (min-width: 768px) {
  .responsive-element {
    font-size: 1.25rem;
    padding: 1.5rem;
  }
}

/* Large: Laptops (1024px+) */
@media (min-width: 1024px) {
  .responsive-element {
    font-size: 1.375rem;
    padding: 2rem;
  }
}
```

### Responsive Typography

**Fluid Typography**:
```css
.fluid-text {
  font-size: clamp(1rem, 2.5vw, 1.5rem);
}
```

**Benefits**:
- Smooth scaling between breakpoints
- Reduced CSS complexity
- Better user experience
- Automatic optimization

### Touch Targets

**Minimum Sizes**:
- **Buttons**: 44px × 44px minimum
- **Links**: 44px × 44px touch area
- **Form Controls**: 44px height minimum
- **Interactive Elements**: 8px spacing minimum

---

## Accessibility Considerations

### Color Accessibility

**Contrast Ratios**:
- **Normal Text**: 4.5:1 minimum (WCAG AA)
- **Large Text**: 3:1 minimum (WCAG AA)
- **UI Components**: 3:1 minimum (WCAG AA)
- **Focus Indicators**: 3:1 minimum (WCAG AA)

**Color Blind Considerations**:
- Never rely on color alone
- Use icons with color coding
- Provide text alternatives
- Test with color blind simulators

### Motion Accessibility

**Reduced Motion**:
```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

**Guidelines**:
- Respect user preferences
- Provide alternatives to motion
- Keep essential animations
- Avoid seizure-inducing effects

---

## Brand Application

### Website Application

**Header**:
- Logo placement: Top-left
- Navigation: Horizontal, right-aligned
- Background: Semi-transparent with blur
- Sticky positioning for easy access

**Footer**:
- Dark background with light text
- Multi-column layout on desktop
- Single column on mobile
- Contact information prominence

**Content Sections**:
- Consistent spacing and rhythm
- Clear visual hierarchy
- Proper use of white space
- Balanced text and imagery

### Marketing Materials

**Color Usage**:
- Primary green for main elements
- Secondary green for supporting elements
- Neutral colors for text and backgrounds
- Accent colors for highlights and CTAs

**Typography**:
- Inter font family throughout
- Consistent hierarchy
- Proper line spacing
- Readable sizes

This comprehensive visual design guide ensures consistent brand application across all Green Stay touchpoints while maintaining accessibility, usability, and aesthetic appeal.