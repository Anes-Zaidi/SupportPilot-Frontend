# AceKya AI - Frontend Component Guide

## 📋 Table of Contents

1. [Component Overview](#component-overview)
2. [Component Architecture](#component-architecture)
3. [Design System](#design-system)
4. [UI Component Library](#ui-component-library)
5. [Feature Components](#feature-components)
6. [Layout Components](#layout-components)
7. [Component Development](#component-development)
8. [Component Testing](#component-testing)

## 🎯 Component Overview

The AceKya AI frontend follows a component-based architecture with clear separation of concerns, reusable components, and consistent design patterns.

### Component Categories
- **UI Components**: Basic, reusable UI elements
- **Feature Components**: Business logic specific components
- **Layout Components**: Page structure and navigation
- **Form Components**: Input and form handling
- **Animation Components**: Motion and interaction components

### 🚨 **Critical Principle: Reusability & Modularity**
- **NEVER** put everything in one file
- **ALWAYS** break down complex components into smaller, reusable pieces
- **CREATE** a component library that can be shared across the project
- **FOLLOW** the single responsibility principle for each component

## 🏗️ Component Architecture

### Component Structure Pattern
```typescript
// Standard component file structure
import React from 'react';
import { motion } from 'framer-motion';
import { ComponentProps } from './types';

export const ComponentName: React.FC<ComponentProps> = ({ 
  prop1, 
  prop2,
  children 
}) => {
  // 1. Custom hooks
  const { data, loading } = useCustomHook();
  
  // 2. Event handlers
  const handleClick = () => {
    // Handle click logic
  };
  
  // 3. Effects
  useEffect(() => {
    // Side effects
  }, []);
  
  // 4. Render
  if (loading) return <LoadingSpinner />;
  
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="component-classes"
    >
      {children}
    </motion.div>
  );
};
```

### Component File Organization
```
components/
├── ui/                     # Base UI components
│   ├── Button/
│   │   ├── Button.tsx
│   │   ├── Button.test.tsx
│   │   ├── Button.stories.tsx
│   │   └── index.ts
│   └── Input/
├── features/               # Feature-specific components
│   ├── auth/
│   ├── dashboard/
│   └── integrations/
├── layout/                 # Layout components
│   ├── Header/
│   ├── Footer/
│   └── Navigation/
└── forms/                  # Form components
    ├── FormField/
    └── FormContainer/
```

## 🎨 Design System

### Typography
```typescript
// Font families
const fonts = {
  primary: 'Poppins',
  secondary: '-apple-system, BlinkMacSystemFont, sans-serif',
  mono: 'JetBrains Mono, Consolas, Monaco, monospace'
};

// Font weights
const fontWeights = {
  light: 300,
  normal: 400,
  medium: 500,
  semibold: 600,
  bold: 700,
  extrabold: 800
};

// Font sizes
const fontSizes = {
  xs: '0.75rem',    // 12px
  sm: '0.875rem',   // 14px
  base: '1rem',     // 16px
  lg: '1.125rem',   // 18px
  xl: '1.25rem',    // 20px
  '2xl': '1.5rem',  // 24px
  '3xl': '1.875rem', // 30px
  '4xl': '2.25rem',  // 36px
  '5xl': '3rem',     // 48px
  '6xl': '3.75rem'   // 60px
};
```

### Color Palette
```typescript
// Primary Colors
const primaryColors = {
  50: '#eff6ff',   // Lightest blue
  100: '#dbeafe',
  200: '#bfdbfe',
  300: '#93c5fd',
  400: '#60a5fa',
  500: '#3b82f6',  // Main blue
  600: '#2563eb',
  700: '#1d4ed8',
  800: '#1e40af',
  900: '#1e3a8a',  // Darkest blue
  950: '#172554'
};

// Secondary Colors
const secondaryColors = {
  "white"
};

// Neutral Colors
const neutralColors = {
  50: '#f8fafc',
  100: '#f1f5f9',
  200: '#e2e8f0',
  300: '#cbd5e1',
  400: '#94a3b8',
  500: '#64748b',
  600: '#475569',
  700: '#334155',
  800: '#1e293b',
  900: '#0f172a',
  950: '#020617'
};

// Semantic Colors
const semanticColors = {
  success: {
    50: '#f0fdf4',
    500: '#22c55e',
    600: '#16a34a',
    700: '#15803d'
  },
  warning: {
    50: '#fffbeb',
    500: '#f59e0b',
    600: '#d97706',
    700: '#b45309'
  },
  error: {
    50: '#fef2f2',
    500: '#ef4444',
    600: '#dc2626',
    700: '#b91c1c'
  },
  info: {
    50: '#eff6ff',
    500: '#3b82f6',
    600: '#2563eb',
    700: '#1d4ed8'
  }
};
```

### Spacing System
```typescript
// Consistent spacing scale
const spacing = {
  0: '0',
  1: '0.25rem',   // 4px
  2: '0.5rem',    // 8px
  3: '0.75rem',   // 12px
  4: '1rem',      // 16px
  5: '1.25rem',   // 20px
  6: '1.5rem',    // 24px
  8: '2rem',      // 32px
  10: '2.5rem',   // 40px
  12: '3rem',     // 48px
  16: '4rem',     // 64px
  20: '5rem',     // 80px
  24: '6rem',     // 96px
  32: '8rem',     // 128px
  40: '10rem',    // 160px
  48: '12rem',    // 192px
  56: '14rem',    // 224px
  64: '16rem'     // 256px
};
```

### Design Tokens
```typescript
// Create a design tokens file for consistent usage
export const designTokens = {
  colors: {
    primary: primaryColors,
    secondary: secondaryColors,
    neutral: neutralColors,
    semantic: semanticColors
  },
  typography: {
    fonts,
    fontWeights,
    fontSizes
  },
  spacing,
  shadows: {
    sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
    md: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
    lg: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
    xl: '0 20px 25px -5px rgb(0 0 0 / 0.1)'
  },
  borderRadius: {
    none: '0',
    sm: '0.125rem',
    md: '0.375rem',
    lg: '0.5rem',
    xl: '0.75rem',
    '2xl': '1rem',
    '3xl': '1.5rem',
    full: '9999px'
  }
};
```

## 🎨 UI Component Library

### Button Component
```typescript
interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  disabled?: boolean;
  onClick?: () => void;
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  onClick,
  children
}) => {
  const baseClasses = 'inline-flex items-center justify-center font-medium rounded-lg transition-all duration-200';
  
  const variantClasses = {
    primary: 'bg-blue-600 text-white hover:bg-blue-700 shadow-lg hover:shadow-xl',
    secondary: 'bg-gray-600 text-white hover:bg-gray-700',
    outline: 'border-2 border-blue-600 text-blue-600 hover:bg-blue-50',
    ghost: 'text-blue-600 hover:bg-blue-50'
  };
  
  const sizeClasses = {
    sm: 'px-3 py-2 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-lg'
  };
  
  return (
    <button
      className={`
        ${baseClasses}
        ${variantClasses[variant]}
        ${sizeClasses[size]}
        ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
      `}
      onClick={onClick}
      disabled={disabled || loading}
    >
      {loading && <LoadingSpinner className="mr-2" />}
      {children}
    </button>
  );
};
```

### Input Component
```typescript
interface InputProps {
  label?: string;
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  type?: 'text' | 'email' | 'password' | 'number';
  required?: boolean;
}

export const Input: React.FC<InputProps> = ({
  label,
  placeholder,
  value,
  onChange,
  error,
  type = 'text',
  required = false
}) => {
  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-sm font-medium text-gray-700">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={`
          w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500
          ${error ? 'border-red-500' : 'border-gray-300'}
        `}
      />
      {error && (
        <p className="text-sm text-red-600">{error}</p>
      )}
    </div>
  );
};
```

### Card Component
```typescript
interface CardProps {
  title?: string;
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export const Card: React.FC<CardProps> = ({
  title,
  children,
  className = '',
  hover = false
}) => {
  return (
    <div
      className={`
        bg-white rounded-lg shadow-md p-6
        ${hover ? 'hover:shadow-lg transition-shadow duration-200' : ''}
        ${className}
      `}
    >
      {title && (
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          {title}
        </h3>
      )}
      {children}
    </div>
  );
};
```

## 🚀 Feature Components

### Hero Component
The main landing page hero section with animated content and call-to-action buttons.

**Key Features:**
- Animated text and elements
- Responsive design
- Call-to-action buttons
- Background animations

**Usage:**
```typescript
import { Hero } from '@/components/Hero';

export default function LandingPage() {
  return (
    <div>
      <Hero />
      {/* Other page content */}
    </div>
  );
}
```

### PlatformIntegrationAnimation Component
Visual representation of how e-commerce platforms integrate with social media channels.

**Key Features:**
- Interactive animations
- Platform icons and connections
- Particle effects
- Responsive layout

**Props:**
```typescript
interface PlatformIntegrationAnimationProps {
  autoStart?: boolean;
  speed?: 'slow' | 'normal' | 'fast';
}
```

### MultiAppDemo Component
Interactive demonstration of the multi-platform integration capabilities.

**Key Features:**
- Platform switching
- Real-time updates
- Interactive elements
- Responsive design

## 🏛️ Layout Components

### Header Component
Site navigation and branding component.

**Features:**
- Logo and branding
- Navigation menu
- User authentication status
- Mobile responsive menu

### Navigation Component
Main site navigation with routing.

**Features:**
- Route-based navigation
- Active state management
- Mobile menu support
- Smooth transitions

### Footer Component
Site footer with links and information.

**Features:**
- Company information
- Social media links
- Legal links
- Newsletter signup

## 🔧 Component Development

### 🚨 **Creating Reusable Components - Best Practices**

#### 1. **Break Down Complex Components**
```typescript
// ❌ BAD - Everything in one file
export const ComplexDashboard = () => {
  // 100+ lines of mixed logic
  return (
    <div>
      {/* Navigation, charts, tables, forms all mixed together */}
    </div>
  );
};

// ✅ GOOD - Break into smaller, focused components
export const Dashboard = () => {
  return (
    <div>
      <DashboardHeader />
      <DashboardNavigation />
      <DashboardContent />
      <DashboardFooter />
    </div>
  );
};

// Each component has a single responsibility
export const DashboardContent = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <AnalyticsCard />
      <RecentOrdersTable />
      <QuickActionsPanel />
      <PerformanceChart />
    </div>
  );
};
```

#### 2. **Create Component Composition Patterns**
```typescript
// ✅ GOOD - Flexible, composable components
interface CardProps {
  title?: string;
  children: React.ReactNode;
  actions?: React.ReactNode;
  footer?: React.ReactNode;
}

export const Card: React.FC<CardProps> = ({ title, children, actions, footer }) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      {title && (
        <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
          {actions && <div className="flex items-center space-x-2">{actions}</div>}
        </div>
      )}
      <div className="px-6 py-4">{children}</div>
      {footer && (
        <div className="px-6 py-4 border-t border-gray-200 bg-gray-50">
          {footer}
        </div>
      )}
    </div>
  );
};

// Usage - highly composable
<Card
  title="Analytics Overview"
  actions={<Button variant="outline">Export</Button>}
  footer={<span className="text-sm text-gray-500">Last updated 2 hours ago</span>}
>
  <AnalyticsChart data={analyticsData} />
</Card>
```

#### 3. **Use Custom Hooks for Logic Separation**
```typescript
// ✅ GOOD - Separate business logic into custom hooks
export const useAnalytics = (dateRange: DateRange) => {
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchAnalytics = async () => {
      setLoading(true);
      try {
        const result = await analyticsService.fetch(dateRange);
        setData(result);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, [dateRange]);

  return { data, loading, error };
};

// Component becomes much cleaner
export const AnalyticsCard = ({ dateRange }: { dateRange: DateRange }) => {
  const { data, loading, error } = useAnalytics(dateRange);

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage message={error} />;
  if (!data) return <EmptyState />;

  return (
    <Card title="Analytics">
      <AnalyticsChart data={data} />
    </Card>
  );
};
```

### Creating New Components

1. **Create Component Directory**
```bash
mkdir components/features/NewFeature
cd components/features/NewFeature
```

2. **Create Component Files**
```bash
touch NewFeature.tsx
touch NewFeature.test.tsx
touch NewFeature.stories.tsx
touch types.ts
touch index.ts
```

3. **Component Template**
```typescript
// NewFeature.tsx
import React from 'react';
import { NewFeatureProps } from './types';

export const NewFeature: React.FC<NewFeatureProps> = ({ prop1, prop2 }) => {
  return (
    <div className="new-feature">
      {/* Component content */}
    </div>
  );
};

// types.ts
export interface NewFeatureProps {
  prop1: string;
  prop2?: number;
}

// index.ts
export { NewFeature } from './NewFeature';
export type { NewFeatureProps } from './types';
```

### Component Styling Guidelines

1. **Use Tailwind CSS Classes**
```typescript
// ✅ Good - Tailwind classes
<div className="flex items-center justify-between p-4 bg-white rounded-lg shadow-md">
  {/* Content */}
</div>

// ❌ Bad - Inline styles
<div style={{ display: 'flex', padding: '16px', backgroundColor: 'white' }}>
  {/* Content */}
</div>
```

2. **Organize Classes Logically**
```typescript
// ✅ Good - Organized classes
<div className="
  flex items-center justify-between    /* Layout */
  p-4 bg-white rounded-lg             /* Appearance */
  shadow-md hover:shadow-lg           /* Effects */
  transition-shadow duration-200       /* Transitions */
">
  {/* Content */}
</div>
```

3. **Use CSS Variables for Custom Values**
```typescript
// ✅ Good - CSS variables for custom values
<div className="w-[var(--custom-width)] h-[var(--custom-height)]">
  {/* Content */}
</div>
```

### Animation Guidelines

1. **Use Framer Motion for Complex Animations**
```typescript
// ✅ Good - Smooth, performant animations
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.3, ease: "easeOut" }}
>
  {/* Content */}
</motion.div>
```

2. **Use Tailwind for Simple Animations**
```typescript
// ✅ Good - Simple Tailwind animations
<div className="hover:scale-105 transition-transform duration-200">
  {/* Content */}
</div>
```

3. **Performance Considerations**
```typescript
// ✅ Good - Optimized animations
<motion.div
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ duration: 0.3 }}
  layout // Only animate layout changes when necessary
>
  {/* Content */}
</motion.div>
```

## 🧪 Component Testing

### Testing Structure
```typescript
// NewFeature.test.tsx
import { render, screen, fireEvent } from '@testing-library/react';
import { NewFeature } from './NewFeature';

describe('NewFeature', () => {
  const defaultProps = {
    prop1: 'test value',
    prop2: 42
  };

  it('renders correctly with default props', () => {
    render(<NewFeature {...defaultProps} />);
    expect(screen.getByText('test value')).toBeInTheDocument();
  });

  it('handles user interactions', () => {
    const mockOnClick = jest.fn();
    render(<NewFeature {...defaultProps} onClick={mockOnClick} />);
    
    fireEvent.click(screen.getByRole('button'));
    expect(mockOnClick).toHaveBeenCalled();
  });

  it('displays error states', () => {
    render(<NewFeature {...defaultProps} error="Error message" />);
    expect(screen.getByText('Error message')).toBeInTheDocument();
  });
});
```

### Testing Best Practices

1. **Test Component Behavior, Not Implementation**
```typescript
// ✅ Good - Test behavior
it('calls onSubmit when form is submitted', () => {
  const mockSubmit = jest.fn();
  render(<Form onSubmit={mockSubmit} />);
  
  fireEvent.click(screen.getByText('Submit'));
  expect(mockSubmit).toHaveBeenCalled();
});

// ❌ Bad - Test implementation details
it('updates internal state', () => {
  // Don't test internal state directly
});
```

2. **Use Meaningful Test Descriptions**
```typescript
// ✅ Good - Clear test descriptions
it('displays loading state while fetching data', () => {
  // Test implementation
});

it('shows error message when API call fails', () => {
  // Test implementation
});

// ❌ Bad - Unclear descriptions
it('works correctly', () => {
  // Test implementation
});
```

3. **Test Edge Cases**
```typescript
it('handles empty data gracefully', () => {
  render(<DataList data={[]} />);
  expect(screen.getByText('No data available')).toBeInTheDocument();
});

it('handles null values', () => {
  render(<UserProfile user={null} />);
  expect(screen.getByText('User not found')).toBeInTheDocument();
});
```

## 📱 Responsive Design

### Mobile-First Approach
```typescript
// ✅ Good - Mobile-first responsive design
<div className="
  p-4                    /* Mobile padding */
  md:p-6                 /* Tablet padding */
  lg:p-8                 /* Desktop padding */
  grid grid-cols-1       /* Mobile: single column */
  md:grid-cols-2         /* Tablet: two columns */
  lg:grid-cols-3         /* Desktop: three columns */
">
  {/* Content */}
</div>
```

### Breakpoint System
- **sm**: 640px+ (Small tablets)
- **md**: 768px+ (Tablets)
- **lg**: 1024px+ (Laptops)
- **xl**: 1280px+ (Desktops)
- **2xl**: 1536px+ (Large desktops)

## ♿ Accessibility

### ARIA Labels and Roles
```typescript
// ✅ Good - Proper accessibility
<button
  aria-label="Close modal"
  aria-describedby="modal-description"
  role="button"
  onClick={onClose}
>
  <CloseIcon />
</button>
```

### Keyboard Navigation
```typescript
// ✅ Good - Keyboard support
<div
  tabIndex={0}
  onKeyDown={(e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      handleClick();
    }
  }}
  role="button"
  aria-pressed={isPressed}
>
  {/* Content */}
</div>
```

## 🚨 **Anti-Patterns to Avoid**

### ❌ **Don't Create Monolithic Components**
```typescript
// ❌ BAD - Everything in one component
export const UserDashboard = () => {
  // 200+ lines of mixed logic
  const [users, setUsers] = useState([]);
  const [orders, setOrders] = useState([]);
  const [analytics, setAnalytics] = useState({});
  const [filters, setFilters] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  // Multiple useEffect hooks
  useEffect(() => { /* fetch users */ }, []);
  useEffect(() => { /* fetch orders */ }, []);
  useEffect(() => { /* fetch analytics */ }, []);
  
  // Multiple event handlers
  const handleUserUpdate = () => { /* 50 lines */ };
  const handleOrderFilter = () => { /* 30 lines */ };
  const handleAnalyticsExport = () => { /* 40 lines */ };
  
  return (
    <div>
      {/* 100+ lines of JSX with mixed concerns */}
    </div>
  );
};
```

### ✅ **Do Break Down Into Focused Components**
```typescript
// ✅ GOOD - Separate concerns into focused components
export const UserDashboard = () => {
  return (
    <div className="space-y-6">
      <DashboardHeader />
      <DashboardFilters />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <UsersPanel />
        <OrdersPanel />
        <AnalyticsPanel />
      </div>
      <DashboardFooter />
    </div>
  );
};

// Each component has a single responsibility
export const UsersPanel = () => {
  const { users, loading, error, updateUser } = useUsers();
  
  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage message={error} />;
  
  return (
    <Card title="Users">
      <UserList users={users} onUpdate={updateUser} />
    </Card>
  );
};
```

---

*This component guide ensures consistent, maintainable, and accessible frontend components. Always refer to these patterns when creating or modifying components. Remember: REUSABILITY and MODULARITY are key principles!*
