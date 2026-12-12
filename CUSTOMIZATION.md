# Customization Guide

This guide will help you customize your portfolio to match your preferences and keep it updated.

## Quick Start Customization

### 1. Update Personal Information

Edit `src/data/portfolio.js`:

```javascript
export const personalInfo = {
  name: 'Your Name',
  initials: 'YN',
  location: 'Your City, Country',
  email: 'your.email@example.com',
  github: 'https://github.com/yourusername',
  linkedin: 'https://linkedin.com/in/yourusername',
  tagline: 'Your professional tagline',
  intro: 'Your introduction paragraph...',
}
```

### 2. Add Your Projects

Add or modify projects in `src/data/portfolio.js`:

```javascript
export const projects = [
  {
    id: 1,
    title: 'Project Name',
    shortName: 'SHORT', // Used in visual displays
    type: 'Web Application', // or 'Mobile App', 'Desktop Tool', etc.
    technologies: ['React', 'Node.js', 'MongoDB'],
    description: 'Brief project description...',
    contributions: [
      'What you built or achieved',
      'Key features implemented',
      'Technologies used',
    ],
    featured: true, // Shows in featured section
    links: {
      github: 'https://github.com/username/repo',
      demo: 'https://demo-url.com',
    },
  },
  // Add more projects...
]
```

### 3. Update Skills

Modify the skills object in `src/data/portfolio.js`:

```javascript
export const skills = {
  languages: ['JavaScript', 'Python', 'Java'],
  frameworks: ['React', 'Vue', 'Express'],
  databases: ['PostgreSQL', 'MongoDB', 'Redis'],
  testing: ['Jest', 'Cypress', 'Selenium'],
  security: ['OWASP', 'Penetration Testing'],
  tools: ['Git', 'Docker', 'AWS', 'VS Code'],
}
```

### 4. Update Education

Edit the education object:

```javascript
export const education = {
  degree: 'Your Degree Name',
  institution: 'University Name',
  period: '2020–2024',
  status: 'Expected', // or 'Graduated', 'In Progress'
}
```

## Design Customization

### Colors

Edit `tailwind.config.js` to change the color scheme:

```javascript
colors: {
  primary: {
    DEFAULT: '#d97706', // Main accent color
    light: '#f59e0b',
    dark: '#b45309',
  },
  charcoal: {
    DEFAULT: '#1a1a1a', // Dark text color
    light: '#2d2d2d',
  },
  cream: {
    DEFAULT: '#fafaf8', // Background color
    dark: '#f5f5f3',
  }
}
```

**Color Palette Suggestions:**

- **Blue Tech**: `#3b82f6` (Blue), `#1e3a8a` (Dark Blue)
- **Green Fresh**: `#10b981` (Green), `#065f46` (Dark Green)
- **Purple Creative**: `#8b5cf6` (Purple), `#5b21b6` (Dark Purple)
- **Red Bold**: `#ef4444` (Red), `#991b1b` (Dark Red)

### Typography

Change fonts in `tailwind.config.js`:

```javascript
fontFamily: {
  sans: ['Your Sans Font', 'system-ui', 'sans-serif'],
  mono: ['Your Mono Font', 'monospace'],
  display: ['Your Display Font', 'sans-serif'],
}
```

Update font imports in `index.html`:

```html
<link href="https://fonts.googleapis.com/css2?family=Your+Font:wght@400;500;600;700&display=swap" rel="stylesheet">
```

**Font Pairing Suggestions:**

- **Modern**: Poppins + JetBrains Mono
- **Editorial**: Crimson Pro + IBM Plex Sans
- **Tech**: Roboto Mono + Inter
- **Elegant**: Playfair Display + Open Sans

### Layout & Spacing

Adjust section spacing in component files:

```vue
<!-- Smaller spacing -->
<section class="py-16 lg:py-24">

<!-- Default spacing -->
<section class="py-24 lg:py-32">

<!-- Larger spacing -->
<section class="py-32 lg:py-40">
```

## Component Customization

### Adding a New Section

1. Create a new component in `src/components/`:

```vue
<template>
  <section id="new-section" class="py-24 lg:py-32">
    <div class="max-w-7xl mx-auto px-6 lg:px-8">
      <!-- Your content -->
    </div>
  </section>
</template>

<script setup>
// Your component logic
</script>
```

2. Import and add to `App.vue`:

```vue
<script setup>
import NewSection from './components/NewSection.vue'
</script>

<template>
  <main>
    <!-- Other sections -->
    <NewSection />
  </main>
</template>
```

3. Add to navigation in `AppNavigation.vue`:

```javascript
const navItems = [
  // Existing items...
  { id: 'new-section', label: 'New Section', href: '#new-section' },
]
```

### Modifying the Hero Section

Edit `src/components/HeroSection.vue`:

- Change the monogram display
- Adjust the layout grid
- Modify CTA buttons
- Update the visual identity

### Customizing Project Cards

Edit `src/components/ProjectsSection.vue`:

- Change card layouts
- Adjust visual treatments
- Modify hover effects
- Update information displayed

## Adding Features

### Add Google Analytics

Add to `index.html` before closing `</head>`:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=YOUR-GA-ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'YOUR-GA-ID');
</script>
```

### Add a Blog Section

1. Create blog data structure in `src/data/blog.js`
2. Create `BlogSection.vue` component
3. Add routing if needed (install Vue Router)

### Add a Contact Form

Replace the mailto link with a form backend service:

- **Formspree**: Easy form backend
- **Netlify Forms**: Built-in if using Netlify
- **EmailJS**: Client-side email service

Example with Formspree:

```vue
<form action="https://formspree.io/f/YOUR-ID" method="POST">
  <input type="email" name="email" required>
  <textarea name="message" required></textarea>
  <button type="submit">Send</button>
</form>
```

### Add Dark Mode

1. Install and configure dark mode in `tailwind.config.js`:

```javascript
module.exports = {
  darkMode: 'class',
  // ...
}
```

2. Create a dark mode toggle component
3. Add dark mode variants to components:

```vue
<div class="bg-cream dark:bg-charcoal text-charcoal dark:text-cream">
```

## Performance Optimization

### Image Optimization

1. Use WebP format for images
2. Compress images before adding
3. Use appropriate sizes for different screens

### Code Splitting

For larger portfolios, implement lazy loading:

```javascript
const ProjectsSection = defineAsyncComponent(() =>
  import('./components/ProjectsSection.vue')
)
```

### Bundle Size Analysis

```bash
npm run build -- --mode production
npx vite-bundle-analyzer
```

## SEO Optimization

### Update Meta Tags

Edit `index.html`:

```html
<meta name="description" content="Your SEO-friendly description">
<meta property="og:title" content="Your Name - Portfolio">
<meta property="og:description" content="Your description">
<meta property="og:image" content="/og-image.jpg">
<meta name="twitter:card" content="summary_large_image">
```

### Add Structured Data

Add JSON-LD schema to `index.html`:

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Your Name",
  "jobTitle": "Software Developer",
  "url": "https://yourwebsite.com"
}
</script>
```

## Testing Changes

Always test your changes:

```bash
# Development
npm run dev

# Production build
npm run build
npm run preview

# Check on different screen sizes
# Use browser DevTools responsive mode
```

## Maintaining Your Portfolio

### Regular Updates

- Add new projects every 2-3 months
- Update skills as you learn
- Keep contact information current
- Refresh design annually

### Content Guidelines

- Use action verbs in project descriptions
- Quantify achievements when possible
- Keep descriptions concise and clear
- Proofread all content

### Version Control

Commit changes regularly:

```bash
git add .
git commit -m "Update: Added new project"
git push origin main
```

## Getting Help

- **Tailwind CSS Docs**: https://tailwindcss.com/docs
- **Vue 3 Docs**: https://vuejs.org/guide
- **Vite Docs**: https://vitejs.dev/guide
- **Lucide Icons**: https://lucide.dev

## Common Issues

### Fonts not loading
- Check Google Fonts link in index.html
- Verify font names in tailwind.config.js

### Colors not applying
- Rebuild: `npm run build`
- Clear browser cache
- Check Tailwind config syntax

### Layout breaks on mobile
- Test with browser DevTools
- Check responsive classes (sm:, md:, lg:)
- Verify max-width containers

For more help, refer to the main README.md or DEPLOYMENT.md files.
