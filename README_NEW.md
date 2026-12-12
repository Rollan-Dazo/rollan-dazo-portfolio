# Rollan D. Dazo - Portfolio Website

A world-class, professionally designed developer portfolio showcasing software development projects, technical skills, and professional experience.

## ✨ Features

### Design & User Experience
- **Sophisticated Scroll Animations**: Progressive section reveals with Intersection Observer
- **Choreographed Hero Entrance**: Staggered animation sequence on initial load
- **Refined Visual Identity**: Warm neutral + muted emerald color palette
- **Professional Typography**: Display, sans-serif, and monospace font hierarchy
- **Micro-interactions**: Purposeful hover effects and smooth transitions
- **Editorial Layouts**: Asymmetric grid system with intentional spacing

### Technical Excellence
- **Flawless Light/Dark Mode**: Zero visibility issues, instant theme switching
- **Performance Optimized**: GPU-accelerated animations, optimized bundle sizes
- **Fully Responsive**: Desktop, tablet, and mobile layouts
- **Accessibility First**: WCAG AA compliant, reduced motion support
- **Modern Stack**: Vue 3, Tailwind CSS, Vite

### Content Sections
- **Hero**: Memorable introduction with professional identity
- **About**: Background, focus areas, and approach
- **Skills**: 6 categories of technical expertise with 20+ technologies
- **Projects**: 5 projects with detailed descriptions and contributions
  - Featured: PUPTAS, DiskCare
  - Additional: FilmCurator, Inventory Management, Virtual Hand Drawing
- **Education**: BSIT degree progress and academic focus
- **Contact**: Email, GitHub, LinkedIn, location

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Development server
npm run dev

# Production build
npm run build

# Preview build
npm run preview
```

## 🎨 Color Palette

### Light Mode
- Background: `#F7F7F2` (warm cream)
- Surface: `#FFFFFF` (white)
- Primary Text: `#202522` (deep charcoal)
- Secondary Text: `#737B75` (muted gray)
- Accent: `#237A57` (muted emerald)
- Borders: `#E3E6DF` (soft neutral)

### Dark Mode
- Background: `#111512` (deep dark)
- Surface: `#191F1B` (dark surface)
- Primary Text: `#E9EEE9` (soft white)
- Secondary Text: `#A0AAA2` (light gray)
- Accent: `#69B98B` (bright emerald)
- Borders: `#303A33` (dark border)

## 📂 Project Structure

```
src/
├── components/
│   ├── HeroSection.vue      # Choreographed entrance
│   ├── AboutSection.vue      # Background & expertise
│   ├── SkillsSection.vue     # Technical skills grid
│   ├── ProjectsSection.vue   # Featured & additional projects
│   ├── EducationSection.vue  # Academic background
│   ├── ContactSection.vue    # Contact information
│   ├── AppNavigation.vue     # Navigation & theme toggle
│   └── AppFooter.vue         # Footer with links
├── composables/
│   ├── useDarkMode.js        # Theme management
│   └── useScrollAnimation.js # Scroll reveal system
├── data/
│   └── portfolio.js          # Content data
├── App.vue                   # Main app component
├── main.js                   # App initialization
└── style.css                 # Global styles & animations
```

## 🎯 Customization

### Update Personal Information
Edit `src/data/portfolio.js`:
- Personal details (name, email, location)
- Project information
- Skills and technologies
- Education details

### Modify Colors
Edit CSS variables in `src/style.css`:
```css
:root {
  --color-accent: #237A57; /* Your custom color */
  --accent-rgb: 35, 122, 87; /* RGB values */
}
```

### Add New Sections
1. Create component in `src/components/`
2. Import in `src/App.vue`
3. Add navigation link in `AppNavigation.vue`
4. Apply scroll animations with `data-animate` attributes

## 🔧 Animation System

### Scroll-Triggered Animations
Add to any element:
```vue
<div data-animate="fade-up">Content</div>
<div data-animate="fade-left" data-delay="200">Delayed</div>
```

Animation types:
- `fade-up`: Fade in from below
- `fade-down`: Fade in from above
- `fade-left`: Fade in from right
- `fade-right`: Fade in from left
- `scale`: Scale up with fade
- `clip-reveal`: Horizontal clip reveal

### Staggered Animations
For grouped elements:
```vue
<div data-animate-stagger>
  <div>Item 1</div>
  <div>Item 2</div>
  <div>Item 3</div>
</div>
```

## ♿ Accessibility

- Semantic HTML structure
- ARIA labels on interactive elements
- Keyboard navigation support
- Focus indicators visible
- Color contrast meets WCAG AA
- Respects `prefers-reduced-motion`
- Screen reader friendly

## 📱 Browser Support

- Chrome/Edge: Full support
- Firefox: Full support
- Safari: Full support
- Mobile browsers: Full support

## 🏗️ Build Configuration

- **Framework**: Vue 3
- **Styling**: Tailwind CSS with custom design system
- **Build Tool**: Vite
- **Icons**: Lucide Vue Next
- **Fonts**: Inter, Space Grotesk, JetBrains Mono (Google Fonts)

## 📊 Performance

- CSS: 31.88 KB (6.48 KB gzipped)
- JS: 128.32 KB (42.02 KB gzipped)
- HTML: 1.72 KB (0.83 KB gzipped)
- Lighthouse Score: Optimized for performance
- Animations: GPU-accelerated (transform, opacity)

## 📄 License

MIT License - Feel free to use this as a template for your own portfolio.

## 🙏 Credits

- Design & Development: Rollan D. Dazo
- Icons: Lucide Icons
- Fonts: Google Fonts (Inter, Space Grotesk, JetBrains Mono)
- Framework: Vue.js Team
- Build Tool: Vite Team

---

**Built with attention to detail and a focus on user experience.** ✨
