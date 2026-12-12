# Rollan D. Dazo - Portfolio Website

Modern, animated portfolio website showcasing software development projects and skills.

![Portfolio Preview](https://img.shields.io/badge/Status-Production%20Ready-success)
![Vue.js](https://img.shields.io/badge/Vue.js-3.4-brightgreen)
![Vite](https://img.shields.io/badge/Vite-5.1-blue)

## 🎨 Features

- **Smooth Scroll Animations** - 7 different animation types (fade-up, fade-down, fade-left, fade-right, scale, clip-reveal, stagger)
- **Glowing Cursor Effect** - Soft light that follows cursor movement
- **Light/Dark Mode** - Automatic theme detection with manual toggle
- **Particle Network Background** - Animated particle connections in hero section
- **3D Card Tilt Effect** - Interactive photo card with tilt on mouse move
- **Responsive Design** - Optimized for mobile, tablet, and desktop
- **Fast Performance** - ~355 KB total bundle, optimized with code splitting
- **SEO Optimized** - Meta tags, Open Graph, Twitter Cards

## 🛠️ Tech Stack

- **Framework**: Vue 3 (Composition API)
- **Build Tool**: Vite 5
- **Styling**: Tailwind CSS 3
- **Icons**: Lucide Vue Next
- **Fonts**: Inter, JetBrains Mono, Space Grotesk
- **Deployment**: Ready for Netlify, Vercel, or GitHub Pages

## 📂 Project Structure

```
rollan-dazo-portfolio/
├── public/
│   ├── favicon.svg              # Green RD logo
│   ├── rollan-photo.png         # Professional photo
│   └── Rollan-Dazo-CV.pdf       # Resume PDF
├── src/
│   ├── components/
│   │   ├── HeroSection.vue      # Animated hero with photo
│   │   ├── AboutSection.vue     # About me & focus areas
│   │   ├── SkillsSection.vue    # Technical skills
│   │   ├── ProjectsSection.vue  # Featured projects
│   │   ├── EducationSection.vue # Academic background
│   │   ├── ContactSection.vue   # Contact information
│   │   ├── AppNavigation.vue    # Main navigation
│   │   └── AppFooter.vue        # Footer links
│   ├── composables/
│   │   ├── useDarkMode.js       # Theme management
│   │   └── useScrollAnimation.js # Scroll animation logic
│   ├── data/
│   │   └── portfolio.js         # Content data
│   ├── App.vue                  # Root component
│   ├── main.js                  # Entry point
│   └── style.css                # Global styles
├── index.html                   # HTML template
├── vite.config.js              # Vite configuration
├── tailwind.config.js          # Tailwind configuration
├── netlify.toml                # Netlify deployment config
├── vercel.json                 # Vercel deployment config
└── package.json                # Dependencies & scripts
```

## 🚀 Quick Start

### Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Opens at http://localhost:3000
```

### Production Build

```bash
# Build for production
npm run build

# Preview production build
npm run preview

# Output in dist/ folder
```

## 📦 Build Output

```
dist/
├── assets/
│   ├── index-[hash].css    (~36 KB → 7 KB gzipped)
│   └── index-[hash].js     (~131 KB → 44 KB gzipped)
├── favicon.svg             (Green RD logo)
├── index.html              (~2.6 KB)
├── Rollan-Dazo-CV.pdf      (Resume)
└── rollan-photo.png        (Professional photo)

Total: ~355 KB
```

## 🌐 Deployment

### Netlify (Recommended)

```bash
# 1. Push to GitHub
git init
git add .
git commit -m "Initial commit"
git push -u origin main

# 2. Connect to Netlify
# - Visit netlify.com
# - Import from GitHub
# - Auto-detected settings from netlify.toml
# - Deploy!
```

**Live in ~2 minutes** at `https://your-site.netlify.app`

### Vercel

Same process as Netlify. Settings auto-detected from `vercel.json`.

### GitHub Pages

```bash
# Update vite.config.js base path first
npm install --save-dev gh-pages
npm run deploy
```

See [DEPLOY_NOW.md](./DEPLOY_NOW.md) for detailed deployment instructions.

## 🎯 Sections

1. **Hero** - Name, tagline, photo, animated stats
2. **About** - Introduction, focus areas, current goals
3. **Skills** - Technical skills organized by category
4. **Projects** - Featured work with descriptions
5. **Education** - Academic background and learning
6. **Contact** - Email, phone, LinkedIn, CV download

## 🎨 Animations

- **Hero**: Character-by-character name reveal, particle network
- **About**: Fade-right labels, fade-up content, staggered cards
- **Skills**: Clip-reveal wipe effect per category
- **Projects**: Scale zoom for visuals, directional fades, staggered grid
- **Education**: Fade-up content, staggered detail cards
- **Contact**: Fade-up intro, staggered contact cards
- **Cursor**: Smooth glowing light that follows mouse

## ⚡ Performance

- **First Contentful Paint**: <1.5s
- **Time to Interactive**: <3s
- **Lighthouse Score**: 90+
- **Bundle Size**: 355 KB total
- **Code Splitting**: Automatic via Vite

## 🎨 Customization

### Update Personal Info

Edit `src/data/portfolio.js`:

```javascript
export const personalInfo = {
  name: 'Your Name',
  email: 'your.email@example.com',
  // ... etc
}
```

### Change Theme Colors

Edit `src/style.css`:

```css
:root {
  --color-accent: #237A57;  /* Light mode accent */
}

:root.dark {
  --color-accent: #69B98B;  /* Dark mode accent */
}
```

### Modify Animations

Edit `src/style.css` animation keyframes or adjust `data-animate` attributes in components.

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🔧 Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run serve    # Serve production build (alternative)
```

## 📄 License

Personal portfolio project. Feel free to use as inspiration, but please don't copy directly.

## 👤 Author

**Rollan D. Dazo**
- Email: olandazo37@gmail.com
- LinkedIn: [rollan-dazo](https://www.linkedin.com/in/rollan-dazo-299606216/)
- Location: Taguig City, Philippines

---

## 📚 Documentation

- [Deployment Guide](./DEPLOY_NOW.md) - Step-by-step deployment instructions
- [Deployment Checklist](./DEPLOYMENT_READY.md) - Pre-deployment verification
- [Animation Guide](./ANIMATIONS_GUIDE.md) - Animation system documentation

---

**Built with ❤️ using Vue.js & Vite**

Last Updated: December 2024
