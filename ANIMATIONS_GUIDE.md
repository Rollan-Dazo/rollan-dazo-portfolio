# Portfolio Scroll Animations Guide

## 🎨 Animation Types Implemented

### 1. **fade-up** - Elements slide up and fade in
- Used for: Content blocks, text paragraphs
- Effect: Starts 30px below, fades from 0 to 1 opacity

### 2. **fade-down** - Elements slide down and fade in
- Used for: Headers coming from above
- Effect: Starts 30px above, fades from 0 to 1 opacity

### 3. **fade-left** - Elements slide in from right
- Used for: Content appearing from right side
- Effect: Starts 30px to the right, fades from 0 to 1 opacity

### 4. **fade-right** - Elements slide in from left
- Used for: Section labels, sticky sidebars
- Effect: Starts 30px to the left, fades from 0 to 1 opacity

### 5. **scale** - Elements zoom in
- Used for: Project visuals, images, cards
- Effect: Starts at 95% scale, grows to 100%

### 6. **clip-reveal** - Elements reveal with wipe effect
- Used for: Skills categories
- Effect: Clips from right to left revealing content

### 7. **data-animate-stagger** - Children animate in sequence
- Used for: Grid items, lists, card groups
- Effect: Each child animates with 100ms delay between them

## 📍 Section-by-Section Animation Breakdown

### **Hero Section** (#home)
- No scroll animations (always visible)
- Has entrance animations on page load
- Custom cursor follows mouse
- Particle network background

### **About Section** (#about)
```
- Section label: fade-right
- Intro text: fade-up (delay: 100ms)
- Focus cards container: fade-up (delay: 200ms)
- Detail cards container: fade-up (delay: 400ms)
```

### **Skills Section** (#skills)
```
- Section label: fade-right
- Programming Languages: clip-reveal (delay: 100ms)
- Frameworks: clip-reveal (delay: 200ms)
- Databases: clip-reveal (delay: 300ms)
- Testing & QA: clip-reveal (delay: 400ms)
- Security: clip-reveal (delay: 500ms)
- Tools: clip-reveal (delay: 600ms)
```

### **Projects Section** (#projects)
```
- Section header: fade-right
- Description: fade-up (delay: 100ms)

Featured Project 1 (PUPTAS):
- Visual: scale (delay: 100ms)
- Content: fade-left (delay: 200ms)

Featured Project 2 (DiskCare):
- Content: fade-right (delay: 100ms)
- Visual: scale (delay: 200ms)

Additional Projects:
- Title: fade-up (delay: 100ms)
- Grid: fade-up + stagger (delay: 200ms)
  - Each card animates 100ms after previous
```

### **Education Section** (#education)
```
- Section label: fade-right
- Main content: fade-up (delay: 100ms)
- Core Focus & Applied Learning cards: fade-up + stagger (delay: 300ms)
```

### **Contact Section** (#contact)
```
- Section label: fade-right
- Intro text: fade-up (delay: 100ms)
- Contact cards: fade-up + stagger (delay: 200ms)
  - Email, Phone, LinkedIn, CV download
  - Each card appears with 100ms stagger
```

## ⚙️ Technical Details

### Intersection Observer Settings
```javascript
threshold: 0.15        // Trigger when 15% of element is visible
rootMargin: '0px 0px -100px 0px'  // Start 100px before entering viewport
```

### Animation Timing
- Base duration: **0.6s - 1s**
- Easing: **cubic-bezier(0.16, 1, 0.3, 1)** (smooth ease-out)
- Stagger delay: **100ms** between children

### Performance
- Uses `will-change: transform, opacity` for GPU acceleration
- One-time animations (not repeated)
- Respects `prefers-reduced-motion` user setting

## 🎯 Key Features

1. **Different animations per section** - No two sections use identical animation patterns
2. **Staggered children** - Grid items and lists animate sequentially
3. **Delayed reveals** - Important elements have strategic delays
4. **Custom cursor** - Follows mouse with smooth trail effect
5. **Responsive** - All animations work across all screen sizes
6. **Accessible** - Automatically disabled for users with motion sensitivity

## 🔧 Customization

To adjust animation speed, edit `style.css`:
```css
/* Make animations faster */
animation: fadeUp 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;

/* Make animations slower */
animation: fadeUp 1.2s cubic-bezier(0.16, 1, 0.3, 1) forwards;
```

To adjust delays, change `data-delay` attribute values:
```html
<!-- Faster -->
<div data-animate="fade-up" data-delay="50">

<!-- Slower -->
<div data-animate="fade-up" data-delay="400">
```

## 🎬 Animation Flow

1. User scrolls down
2. Element enters viewport (15% visible)
3. IntersectionObserver detects element
4. `animate-in` class is added after `data-delay` milliseconds
5. CSS animation plays
6. Element remains visible (animation-fill-mode: forwards)

---

**Last Updated:** December 2024
