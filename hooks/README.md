# Animation Hooks

## useFadeInAnimation

A reusable hook for creating fade-in animations with optional staggered timing.

### Usage

```tsx
import { useFadeInAnimation } from '@/hooks/useFadeInAnimation';

function MyComponent() {
  const { getFadeInClasses, getStaggeredClasses } = useFadeInAnimation({
    delay: 200,        // Initial delay before animation starts
    duration: 500,     // Animation duration in ms
    staggerDelay: 150  // Delay between each item in staggered animation
  });

  return (
    <div>
      {/* Simple fade-in */}
      <div className={getFadeInClasses('my-base-classes')}>
        This will fade in after 200ms
      </div>

      {/* Staggered fade-in for lists */}
      {items.map((item, index) => (
        <div key={item.id} className={getStaggeredClasses(index, 'item-classes')}>
          {item.content}
        </div>
      ))}
    </div>
  );
}
```

### Options

- `delay`: Initial delay before animation starts (default: 0ms)
- `duration`: Animation duration (default: 500ms)
- `staggerDelay`: Delay between items in staggered animation (default: 100ms)

### Methods

- `getFadeInClasses(baseClasses)`: Returns classes for simple fade-in animation
- `getStaggeredClasses(index, baseClasses)`: Returns classes for staggered animation
- `isVisible`: Boolean indicating if the main animation has started
