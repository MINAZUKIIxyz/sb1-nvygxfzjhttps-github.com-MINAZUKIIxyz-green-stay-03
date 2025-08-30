# Component Specifications

**Detailed specifications for all Green Stay components**

## Component Architecture

### Design System Hierarchy

```
Design System
├── Tokens (Colors, Typography, Spacing)
├── Atoms (Buttons, Inputs, Icons)
├── Molecules (Cards, Forms, Navigation)
├── Organisms (Headers, Sections, Layouts)
└── Templates (Page layouts)
```

---

## Atomic Components

### Button Component

#### Variants

**Primary Button**
```typescript
interface ButtonProps {
  variant: 'primary' | 'secondary' | 'outline' | 'ghost';
  size: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  loading?: boolean;
  children: React.ReactNode;
}
```

**Specifications:**
- **Height**: sm: 36px, md: 44px, lg: 52px
- **Padding**: sm: 8px 16px, md: 12px 24px, lg: 16px 32px
- **Border Radius**: 8px
- **Font Weight**: 500
- **Transition**: all 0.2s ease
- **Focus**: 2px outline with 2px offset

**States:**
- Default: Primary color background
- Hover: 90% opacity + translateY(-1px) + shadow
- Active: 95% opacity + translateY(0)
- Disabled: 50% opacity + no pointer events
- Loading: Spinner + disabled state

### Input Component

#### Text Input
```typescript
interface InputProps {
  type: 'text' | 'email' | 'password' | 'tel';
  placeholder?: string;
  error?: string;
  disabled?: boolean;
  required?: boolean;
}
```

**Specifications:**
- **Height**: 44px
- **Padding**: 12px 16px
- **Border**: 1px solid border color
- **Border Radius**: 8px
- **Font Size**: 16px (prevents zoom on iOS)
- **Background**: White

**States:**
- Default: Border color
- Focus: Primary color border + shadow
- Error: Destructive color border
- Disabled: Muted background + muted text

### Badge Component

#### Status Badges
```typescript
interface BadgeProps {
  variant: 'default' | 'secondary' | 'success' | 'warning' | 'destructive';
  size: 'sm' | 'md';
  children: React.ReactNode;
}
```

**Specifications:**
- **Height**: sm: 20px, md: 24px
- **Padding**: sm: 2px 8px, md: 4px 12px
- **Border Radius**: 12px (pill shape)
- **Font Size**: sm: 12px, md: 14px
- **Font Weight**: 500

---

## Molecular Components

### Rental Card

#### Structure
```typescript
interface RentalCardProps {
  rental: {
    id: string;
    name: string;
    city: string;
    nightlyPrice: number;
    rating: number;
    photos: string[];
    amenities: string[];
    energyFeatures: string[];
    accessibilityFeatures: string[];
  };
  highlighted?: boolean;
}
```

**Layout Specifications:**
- **Width**: 100% (responsive)
- **Min Width**: 300px
- **Max Width**: 400px
- **Border Radius**: 12px
- **Shadow**: 0 2px 8px rgba(0,0,0,0.1)
- **Hover Shadow**: 0 8px 24px rgba(0,0,0,0.15)

**Image Section:**
- **Height**: 200px
- **Object Fit**: cover
- **Border Radius**: 12px 12px 0 0

**Content Section:**
- **Padding**: 20px
- **Gap**: 16px between elements

**Badge Layout:**
- **Position**: Absolute top-right
- **Margin**: 12px from edges
- **Background**: Semi-transparent white

### Filter Component

#### Filter Sidebar
```typescript
interface FilterProps {
  filters: FilterState;
  onFiltersChange: (filters: FilterState) => void;
  cities: string[];
  priceRange: [number, number];
  resultsCount: number;
}
```

**Layout Specifications:**
- **Width**: 300px (desktop), 100% (mobile)
- **Background**: Card background
- **Border**: 1px solid border color
- **Border Radius**: 12px
- **Padding**: 24px

**Filter Sections:**
- **Gap**: 24px between sections
- **Label**: 16px font, 600 weight
- **Controls**: 8px gap between items

**Active Filters:**
- **Badge Style**: Secondary variant
- **Close Button**: X icon, 16px
- **Wrap**: Flex wrap with 8px gap

### Navigation Header

#### Desktop Navigation
```typescript
interface HeaderProps {
  currentPath: string;
  navigationItems: NavigationItem[];
}
```

**Specifications:**
- **Height**: 64px
- **Background**: Semi-transparent white with backdrop blur
- **Border**: 1px solid border color (bottom)
- **Position**: Sticky top
- **Z-Index**: 50

**Logo Section:**
- **Height**: 32px
- **Gap**: 8px between icon and text
- **Font Weight**: 700

**Navigation Links:**
- **Padding**: 8px 16px
- **Font Weight**: 500
- **Transition**: color 0.2s ease
- **Active State**: Primary color

#### Mobile Navigation
**Hamburger Menu:**
- **Size**: 24px icon
- **Touch Target**: 44px minimum
- **Animation**: Smooth transition to X

**Mobile Menu:**
- **Width**: 320px
- **Height**: 100vh
- **Position**: Fixed right
- **Transform**: translateX(100%) when closed
- **Transition**: transform 0.3s ease
- **Background**: Card background
- **Shadow**: Large shadow when open

---

## Organism Components

### Hero Section

#### Homepage Hero
```typescript
interface HeroProps {
  title: string;
  subtitle: string;
  ctaText: string;
  ctaLink: string;
  backgroundImage?: string;
}
```

**Layout Specifications:**
- **Min Height**: 600px (desktop), 500px (mobile)
- **Padding**: 96px 0 (desktop), 64px 0 (mobile)
- **Background**: Gradient overlay on image
- **Text Alignment**: Center

**Content Container:**
- **Max Width**: 800px
- **Margin**: 0 auto
- **Padding**: 0 24px

**Typography:**
- **Title**: H1, 48px (desktop), 36px (mobile)
- **Subtitle**: 20px (desktop), 18px (mobile)
- **Line Height**: 1.2 (title), 1.5 (subtitle)

### Rentals Grid

#### Grid Layout
```typescript
interface RentalsGridProps {
  rentals: Rental[];
  onRentalHover: (id: string | null) => void;
  highlightedRental?: string;
}
```

**Grid Specifications:**
- **Columns**: auto-fit, minmax(350px, 1fr)
- **Gap**: 32px (desktop), 24px (mobile)
- **Padding**: 0 24px

**Responsive Behavior:**
- **Desktop**: 3-4 columns
- **Tablet**: 2 columns
- **Mobile**: 1 column

### Map Component

#### Google Maps Integration
```typescript
interface MapProps {
  rentals: Rental[];
  onMarkerClick: (rentalId: string) => void;
  highlightedRental?: string;
}
```

**Container Specifications:**
- **Height**: 500px
- **Width**: 100%
- **Border Radius**: 12px
- **Overflow**: hidden

**Marker Specifications:**
- **Default**: 8px circle, primary color
- **Highlighted**: 12px circle, secondary color
- **Animation**: Bounce when highlighted
- **Stroke**: 2px white border

**Info Window:**
- **Max Width**: 300px
- **Padding**: 16px
- **Border Radius**: 8px
- **Shadow**: 0 4px 12px rgba(0,0,0,0.15)

---

## Form Components

### Contact Form

#### Form Layout
```typescript
interface ContactFormProps {
  onSubmit: (data: ContactFormData) => void;
  loading?: boolean;
}
```

**Form Specifications:**
- **Max Width**: 600px
- **Gap**: 24px between sections
- **Padding**: 32px
- **Background**: Card background
- **Border Radius**: 12px

**Field Groups:**
- **Two Column**: Name fields (desktop)
- **Single Column**: Email, phone, message
- **Gap**: 16px between fields

**Validation:**
- **Error State**: Red border + error message
- **Success State**: Green border
- **Real-time**: Validate on blur
- **Submit**: Validate all fields

### Search and Filters

#### Search Bar
```typescript
interface SearchProps {
  placeholder: string;
  onSearch: (query: string) => void;
  loading?: boolean;
}
```

**Specifications:**
- **Height**: 48px
- **Border Radius**: 24px (pill shape)
- **Padding**: 12px 20px 12px 48px
- **Icon**: Search icon, 20px, left positioned

**Filter Controls:**
- **Price Slider**: Custom styled range input
- **Checkboxes**: Custom styled with checkmarks
- **Select Dropdowns**: Custom styled with arrows
- **Clear Button**: Ghost variant, small size

---

## Accessibility Specifications

### Focus Management

**Focus Indicators:**
- **Outline**: 2px solid primary color
- **Offset**: 2px
- **Border Radius**: Matches element
- **Visibility**: Only on keyboard focus

**Skip Links:**
- **Position**: Absolute, off-screen by default
- **Focus Position**: Top-left, visible
- **Styling**: Primary button style
- **Z-Index**: 100

### Screen Reader Support

**ARIA Labels:**
- **Buttons**: Descriptive labels
- **Form Fields**: Associated labels
- **Navigation**: Landmark roles
- **Status**: Live regions for updates

**Semantic HTML:**
- **Headings**: Proper hierarchy (h1 → h6)
- **Lists**: ul/ol for grouped items
- **Articles**: For rental cards
- **Sections**: For page sections

### Keyboard Navigation

**Tab Order:**
- **Logical**: Left to right, top to bottom
- **Skip Links**: First in tab order
- **Modals**: Trap focus within
- **Menus**: Arrow key navigation

**Interactive Elements:**
- **Enter/Space**: Activate buttons
- **Escape**: Close modals/menus
- **Arrow Keys**: Navigate lists/menus
- **Tab/Shift+Tab**: Move between elements

---

## Performance Specifications

### Image Optimization

**Rental Images:**
- **Format**: WebP with JPEG fallback
- **Sizes**: 400px, 800px, 1200px widths
- **Loading**: Lazy loading below fold
- **Aspect Ratio**: 4:3 for consistency

**Hero Images:**
- **Format**: WebP with JPEG fallback
- **Size**: 1920px width maximum
- **Loading**: Eager (above fold)
- **Optimization**: 80% quality

### Code Splitting

**Dynamic Imports:**
- **Maps**: Load only when needed
- **Forms**: Load on interaction
- **Modals**: Load on demand
- **Heavy Components**: Lazy load

**Bundle Optimization:**
- **Tree Shaking**: Remove unused code
- **Minification**: Compress JavaScript/CSS
- **Compression**: Gzip/Brotli
- **Caching**: Long-term caching for assets

---

## Animation Specifications

### Micro-interactions

**Hover Effects:**
- **Duration**: 0.2s - 0.3s
- **Easing**: ease-out
- **Transform**: translateY(-2px to -4px)
- **Shadow**: Increase on hover

**Loading States:**
- **Skeleton**: Pulse animation, 2s duration
- **Spinners**: Rotate 360deg, 1s duration
- **Progress**: Smooth transitions

**Page Transitions:**
- **Duration**: 0.3s
- **Easing**: ease-in-out
- **Fade**: Opacity 0 to 1
- **Slide**: translateY(20px) to 0

### Responsive Animations

**Reduced Motion:**
- **Respect**: prefers-reduced-motion
- **Fallback**: Instant transitions
- **Essential**: Keep functional animations

**Performance:**
- **GPU**: Use transform and opacity
- **Avoid**: Layout-triggering properties
- **Optimize**: Use will-change sparingly

This comprehensive component specification ensures consistent implementation across the entire Green Stay platform while maintaining accessibility, performance, and user experience standards.