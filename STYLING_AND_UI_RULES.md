# Styling and UI Rules - Signup Page

## Overview
This document outlines the styling and UI rules used in the signup page, following the Shadcn authentication example design pattern.

## Layout Structure

### 1. Two-Panel Layout
```tsx
<div className="min-h-screen flex">
  {/* Left Panel - Branding & Testimonial */}
  <div className="hidden lg:flex lg:w-1/2 bg-slate-950 flex-col justify-between p-12">
    {/* Content */}
  </div>
  
  {/* Right Panel - Authentication Form */}
  <div className="w-full lg:w-1/2 bg-slate-900 flex flex-col justify-center p-8 lg:p-12">
    {/* Content */}
  </div>
</div>
```

**Rules:**
- Use `min-h-screen flex` for full-height layout
- Left panel: `hidden lg:flex lg:w-1/2` (hidden on mobile, 50% width on desktop)
- Right panel: `w-full lg:w-1/2` (full width on mobile, 50% on desktop)
- Use `flex-col justify-between` for left panel content distribution
- Use `flex-col justify-center` for right panel centering

## Color Scheme

### Background Colors
```css
/* Left Panel */
bg-slate-950  /* Deep dark background */

/* Right Panel */
bg-slate-900  /* Slightly lighter dark background */

/* Cards */
bg-slate-800  /* Card background */
```

### Text Colors
```css
/* Primary Text */
text-white           /* Main headings and important text */

/* Secondary Text */
text-slate-400       /* Descriptions, labels, muted text */

/* Accent Text */
text-blue-400        /* Links, quotes, highlights */

/* Borders */
border-slate-700     /* Card borders */
border-slate-600     /* Button borders */
```

### Button Colors
```css
/* Default Button State */
bg-slate-700 border-slate-600 text-white

/* Hover State */
hover:bg-slate-600 hover:border-slate-500

/* Loading State */
border-white border-t-transparent  /* Spinner */
```

## Typography

### Headings
```css
/* Main Title */
text-3xl font-bold text-white

/* Card Title */
text-2xl text-center text-white

/* Section Headers */
text-lg font-semibold
```

### Body Text
```css
/* Descriptions */
text-slate-400 mt-2

/* Quotes */
text-blue-400 text-lg leading-relaxed

/* Footer Text */
text-sm text-slate-400
```

### Text Alignment
```css
text-center    /* Center alignment for titles and descriptions */
text-right     /* Right alignment for navigation links */
```

## Component Styling

### Cards
```tsx
<Card className="bg-slate-800 border-slate-700">
  <CardHeader className="space-y-1">
    <CardTitle className="text-2xl text-center text-white">
    <CardDescription className="text-center text-slate-400">
  </CardHeader>
  <CardContent className="space-y-4">
    {/* Content */}
  </CardContent>
</Card>
```

**Rules:**
- Use `bg-slate-800` for card background
- Use `border-slate-700` for card borders
- Use `space-y-1` for header spacing
- Use `space-y-4` for content spacing

### Buttons
```tsx
<Button
  variant="outline"
  className="w-full bg-slate-700 border-slate-600 text-white hover:bg-slate-600 hover:border-slate-500"
  disabled={loading}
>
  {/* Content */}
</Button>
```

**Rules:**
- Always use `variant="outline"`
- Use `w-full` for full-width buttons
- Apply dark theme colors: `bg-slate-700 border-slate-600`
- Add hover states: `hover:bg-slate-600 hover:border-slate-500`
- Handle loading states with spinners

### Loading States
```tsx
{loading ? (
  <div className="flex items-center gap-2">
    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
    <span>Connecting...</span>
  </div>
) : (
  /* Normal content */
)}
```

**Rules:**
- Use `flex items-center gap-2` for loading layout
- Spinner: `w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin`
- Loading text should be descriptive

## Spacing and Layout

### Container Spacing
```css
/* Main Container */
max-w-md mx-auto w-full space-y-8

/* Card Spacing */
space-y-1    /* Header spacing */
space-y-4    /* Content spacing */
space-y-8    /* Section spacing */
```

### Padding
```css
/* Panel Padding */
p-12         /* Left panel padding (desktop) */
p-8 lg:p-12  /* Right panel padding (responsive) */

/* Card Padding */
p-8          /* Card internal padding */
```

### Margins
```css
mt-2         /* Small margin top */
mt-4         /* Medium margin top */
mt-8         /* Large margin top */
mb-8         /* Large margin bottom */
```

## Responsive Design

### Breakpoints
```css
/* Mobile First Approach */
/* Base styles for mobile */

/* Large screens and up */
lg:flex      /* Show left panel */
lg:w-1/2     /* 50% width */
lg:p-12      /* Larger padding */
```

### Responsive Rules
1. **Mobile (< 1024px):**
   - Hide left panel (`hidden lg:flex`)
   - Full width right panel (`w-full`)
   - Reduced padding (`p-8`)

2. **Desktop (≥ 1024px):**
   - Show both panels (`lg:flex`)
   - Equal width panels (`lg:w-1/2`)
   - Increased padding (`lg:p-12`)

## Interactive Elements

### Links
```tsx
<a href="/terms" className="underline underline-offset-4 hover:text-blue-400">
  Terms of Service
</a>
```

**Rules:**
- Use `underline underline-offset-4` for underlines
- Add `hover:text-blue-400` for hover states
- Use `transition-colors` for smooth transitions

### Hover Effects
```css
/* Button Hover */
hover:bg-slate-600 hover:border-slate-500

/* Link Hover */
hover:text-blue-400

/* General Transitions */
transition-colors
```

## Branding Elements

### Logo Integration
```tsx
<div className="flex items-center space-x-2">
  <AceKyaLogo />
</div>
```

**Rules:**
- Use `flex items-center space-x-2` for logo alignment
- Position logos in top-left of left panel
- Maintain consistent spacing

### Testimonials
```tsx
<blockquote className="text-blue-400 text-lg leading-relaxed">
  "Quote text here"
</blockquote>
<footer className="text-slate-400 mt-4">
  — Author Name
</footer>
```

**Rules:**
- Use `text-blue-400` for quote text
- Use `text-lg leading-relaxed` for readability
- Use `text-slate-400 mt-4` for attribution
- Position in bottom-left of left panel

## Accessibility

### Focus States
```css
focus:outline-none focus:ring-2 focus:ring-blue-500
```

### Color Contrast
- Ensure sufficient contrast between text and backgrounds
- Use `text-white` on dark backgrounds
- Use `text-slate-400` for secondary information

### Screen Reader Support
- Use semantic HTML elements
- Provide descriptive button text
- Include proper ARIA labels where needed

## Best Practices

### 1. Consistency
- Use the same color palette throughout
- Maintain consistent spacing patterns
- Follow the same component structure

### 2. Performance
- Use CSS classes instead of inline styles
- Minimize custom CSS where possible
- Leverage Tailwind's utility classes

### 3. Maintainability
- Use semantic class names
- Group related styles together
- Document custom modifications

### 4. User Experience
- Provide clear loading states
- Use descriptive button text
- Ensure smooth transitions
- Maintain responsive design

## File Structure
```
signup/
├── page.tsx          # Main signup page component
└── actions.ts        # Authentication actions (if any)
```

## Dependencies
- `@/components/ui/card` - Card components
- `@/components/ui/button` - Button components
- `@/components/ui/separator` - Separator components
- `react-icons/fa` - Icon components
- `react-i18next` - Internationalization
- `tailwindcss` - Styling framework

## Implementation Notes
1. Always test on both mobile and desktop
2. Ensure proper color contrast for accessibility
3. Test loading states and error handling
4. Validate responsive breakpoints
5. Check hover and focus states
6. Verify internationalization support
