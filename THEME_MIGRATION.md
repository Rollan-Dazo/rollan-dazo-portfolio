# Theme System Migration Guide

## Color Palette

### Light Mode
- Background: `#F7F7F2` (warm neutral cream)
- Surface: `#FFFFFF` (pure white)
- Primary text: `#202522` (deep charcoal)
- Secondary text: `#737B75` (muted gray)
- Accent: `#237A57` (muted emerald)
- Borders: `#E3E6DF` (soft neutral)
- Accent hover: `#195D41` (darker emerald)

### Dark Mode
- Background: `#111512` (deep dark green-black)
- Surface: `#191F1B` (slightly lighter dark surface)
- Primary text: `#E9EEE9` (soft white)
- Secondary text: `#A0AAA2` (muted light gray)
- Accent: `#69B98B` (brighter emerald)
- Borders: `#303A33` (dark muted border)
- Accent hover: `#8BD3A7` (even brighter emerald)

## CSS Variables

All theme colors are now defined as CSS variables:

```css
var(--color-background)
var(--color-surface)
var(--color-text-primary)
var(--color-text-secondary)
var(--color-accent)
var(--color-border)
var(--color-accent-hover)
var(--accent-rgb)       /* For rgba() usage */
var(--surface-rgb)      /* For rgba() usage */
```

## Migration Patterns

### Old → New

| Old Class/Style | New Class/Style |
|----------------|-----------------|
| `bg-cream` / `dark:bg-gray-950` | `style="background-color: var(--color-background)"` |
| `bg-white` / `dark:bg-gray-900` | `style="background-color: var(--color-surface)"` |
| `text-charcoal` / `dark:text-gray-100` | `style="color: var(--color-text-primary)"` |
| `text-charcoal/60` / `dark:text-gray-400` | `style="color: var(--color-text-secondary)"` |
| `text-primary` | `style="color: var(--color-accent)"` |
| `border-charcoal/10` / `dark:border-gray-700` | `style="border-color: var(--color-border)"` |
| `bg-primary` | `style="background-color: var(--color-accent)"` |
| `hover:text-primary` | CSS: `.class:hover { color: var(--color-accent); }` |

## Utility Classes

New utility classes available:

- `.bg-background` - Background color
- `.bg-surface` - Surface/card color
- `.text-primary` - Primary text color
- `.text-secondary` - Secondary text color
- `.text-accent` - Accent color
- `.border-default` - Border color
- `.bg-accent` - Accent background
- `.card` - Standard card styling
- `.btn-primary` - Primary button
- `.btn-outline` - Outline button

## Component-Specific Patterns

### Buttons
```vue
<!-- Primary button -->
<button class="btn-primary">
  Action
</button>

<!-- Outline button -->
<button class="btn-outline">
  Secondary
</button>

<!-- Custom inline -->
<button style="background-color: var(--color-accent); color: var(--color-background);">
  Custom
</button>
```

### Cards
```vue
<div class="card card-hover">
  Content
</div>
```

### Text Colors
```vue
<!-- Headings -->
<h1 style="color: var(--color-text-primary);">Title</h1>

<!-- Body text -->
<p style="color: var(--color-text-secondary);">Description</p>

<!-- Accent text -->
<span style="color: var(--color-accent);">Highlight</span>
```

### Borders
```vue
<div style="border: 1px solid var(--color-border);">
  Content
</div>
```

### Gradients and Overlays
```vue
<!-- Using RGB variables for opacity -->
<div style="background-color: rgba(var(--accent-rgb), 0.1);">
  Subtle accent background
</div>
```

## Features Implemented

✅ CSS variables for all theme colors
✅ Smooth color transitions (0.25s ease)
✅ localStorage persistence
✅ System preference detection on first visit
✅ No flash of incorrect theme (inline script in HTML)
✅ Accessible focus indicators
✅ System theme change listener
✅ Proper contrast in both modes
✅ Tailwind integration via CSS variables

## Testing Checklist

- [ ] Navigation visible in both themes
- [ ] All text readable in both themes
- [ ] Buttons have proper contrast
- [ ] Borders visible but subtle
- [ ] Hover states work correctly
- [ ] Focus indicators visible
- [ ] Cards/surfaces distinguishable from background
- [ ] Icons visible in both themes
- [ ] Project cards readable
- [ ] Footer visible
- [ ] Form inputs (if any) have proper styling
- [ ] No color flashing on page load
- [ ] Theme persists on page reload
- [ ] Theme toggle button updates correctly

## Browser Support

- Chrome/Edge: Full support
- Firefox: Full support
- Safari: Full support
- Mobile browsers: Full support

## Notes

- Transition duration is 0.25s for smooth but quick updates
- RGB variables allow for opacity control
- All interactive elements maintain 4.5:1 contrast ratio minimum
- Reduced motion preferences respected
- System theme changes are detected automatically when no saved preference exists
