# Theme System - Quick Reference

## CSS Variables

```css
/* Use these in your styles */
var(--color-background)      /* Page background */
var(--color-surface)         /* Cards, panels */
var(--color-text-primary)    /* Headings, main text */
var(--color-text-secondary)  /* Descriptions, metadata */
var(--color-accent)          /* Links, highlights */
var(--color-border)          /* Borders, dividers */
var(--color-accent-hover)    /* Hover states */

/* RGB for opacity */
rgba(var(--accent-rgb), 0.1) /* 10% accent */
rgba(var(--surface-rgb), 0.8) /* 80% surface */
```

## Color Palette

| Element | Light | Dark |
|---------|-------|------|
| Background | `#F7F7F2` | `#111512` |
| Surface | `#FFFFFF` | `#191F1B` |
| Primary Text | `#202522` | `#E9EEE9` |
| Secondary Text | `#737B75` | `#A0AAA2` |
| Accent | `#237A57` | `#69B98B` |
| Border | `#E3E6DF` | `#303A33` |
| Accent Hover | `#195D41` | `#8BD3A7` |

## Common Patterns

### Backgrounds
```css
.element {
  background-color: var(--color-background); /* Page BG */
  background-color: var(--color-surface);    /* Card BG */
}
```

### Text
```css
.heading {
  color: var(--color-text-primary);   /* Headings */
}

.body-text {
  color: var(--color-text-secondary); /* Body text */
}

.link {
  color: var(--color-accent);         /* Links */
}

.link:hover {
  color: var(--color-accent-hover);   /* Link hover */
}
```

### Borders
```css
.card {
  border: 1px solid var(--color-border);
}

.card:hover {
  border-color: var(--color-accent);
}
```

### Buttons
```css
/* Primary button */
.btn-primary {
  background-color: var(--color-accent);
  color: var(--color-background);
}

.btn-primary:hover {
  background-color: var(--color-accent-hover);
}

/* Outline button */
.btn-outline {
  border: 2px solid var(--color-text-primary);
  color: var(--color-text-primary);
  background: transparent;
}

.btn-outline:hover {
  background-color: var(--color-text-primary);
  color: var(--color-background);
}
```

### Semi-Transparent Overlays
```css
.overlay {
  background-color: rgba(var(--accent-rgb), 0.1);  /* 10% tint */
  background-color: rgba(var(--accent-rgb), 0.05); /* 5% tint */
  background-color: rgba(var(--accent-rgb), 0.2);  /* 20% tint */
}
```

## Utility Classes

```html
<!-- Backgrounds -->
<div class="bg-background">Page BG</div>
<div class="bg-surface">Card BG</div>
<div class="bg-accent">Accent BG</div>

<!-- Text -->
<p class="text-primary">Primary Text</p>
<p class="text-secondary">Secondary Text</p>
<p class="text-accent">Accent Text</p>

<!-- Cards -->
<div class="card">Auto-styled card</div>
<div class="card card-hover">Card with hover</div>

<!-- Buttons -->
<button class="btn-primary">Primary</button>
<button class="btn-outline">Outline</button>

<!-- Effects -->
<div class="glass-effect">Glass morphism</div>
<span class="gradient-text">Gradient text</span>
```

## Component Template

```vue
<template>
  <div class="my-component">
    <h2 class="title">Title</h2>
    <p class="description">Description text</p>
    <button class="action-btn">Action</button>
  </div>
</template>

<style scoped>
.my-component {
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  padding: 1.5rem;
  border-radius: 0.75rem;
}

.title {
  color: var(--color-text-primary);
  font-size: 1.5rem;
  font-weight: 700;
}

.description {
  color: var(--color-text-secondary);
  line-height: 1.6;
}

.action-btn {
  background-color: var(--color-accent);
  color: var(--color-background);
  padding: 0.75rem 1.5rem;
  border-radius: 0.5rem;
  transition: background-color 0.25s ease;
}

.action-btn:hover {
  background-color: var(--color-accent-hover);
}
</style>
```

## Theme Toggle

```vue
<script setup>
import { useDarkMode } from '@/composables/useDarkMode'

const { isDark, toggle } = useDarkMode()
</script>

<template>
  <button @click="toggle">
    <Sun v-if="isDark" />
    <Moon v-else />
  </button>
</template>
```

## Testing Commands

```bash
# Development
npm run dev

# Build
npm run build

# Preview build
npm run preview
```

## Browser DevTools

### Check Current Theme
```javascript
// In console
document.documentElement.classList.contains('dark') // true/false
localStorage.getItem('theme') // 'light' or 'dark'
```

### Force Theme
```javascript
// Light mode
document.documentElement.classList.remove('dark')
localStorage.setItem('theme', 'light')

// Dark mode
document.documentElement.classList.add('dark')
localStorage.setItem('theme', 'dark')
```

### Check CSS Variables
```javascript
// Get computed variable value
getComputedStyle(document.documentElement)
  .getPropertyValue('--color-accent')
```

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Theme not persisting | Check localStorage is enabled |
| Colors not changing | Verify `.dark` class on `<html>` |
| Wrong colors | Check CSS variable names |
| Flash on load | Inline script must be in `<head>` |
| Hover not working | Add `:hover` with correct variable |

## File Locations

```
rollan-dazo-portfolio/
├── index.html                    # Flash prevention script
├── src/
│   ├── style.css                 # CSS variables definition
│   ├── composables/
│   │   └── useDarkMode.js       # Theme management
│   └── components/
│       ├── AppNavigation.vue    # Theme toggle
│       ├── HeroSection.vue      # Themed sections
│       └── ...                  # All themed
└── tailwind.config.js           # Tailwind config
```

## Best Practices

✅ **DO:**
- Use CSS variables for all colors
- Test in both light and dark modes
- Ensure readable contrast
- Add hover states
- Use semantic color names

❌ **DON'T:**
- Hardcode color values
- Use Tailwind dark: variants
- Skip contrast testing
- Forget hover states
- Mix color systems

## Accessibility

- **Minimum contrast**: 4.5:1 for normal text
- **Focus indicators**: 2px solid accent, 2px offset
- **Reduced motion**: Transitions respect preference
- **Screen readers**: Proper ARIA labels

---

**Quick Reference v1.0** | December 2024
