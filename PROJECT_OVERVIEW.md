# Project Overview

## Portfolio Website for Rollan D. Dazo

A modern, production-ready personal developer portfolio built with Vue 3, Vite, and Tailwind CSS.

## 📁 Project Structure

```
rollan-dazo-portfolio/
├── public/                 # Static assets
│   └── favicon.svg        # Custom RD monogram favicon
├── src/
│   ├── components/        # Vue components
│   │   ├── AppNavigation.vue      # Sticky navigation with mobile menu
│   │   ├── HeroSection.vue        # Landing section with monogram
│   │   ├── AboutSection.vue       # Introduction and focus areas
│   │   ├── SkillsSection.vue      # Technical skills organized by category
│   │   ├── ProjectsSection.vue    # Featured and additional projects
│   │   ├── EducationSection.vue   # Educational background
│   │   ├── ContactSection.vue     # Contact methods and links
│   │   └── AppFooter.vue          # Footer with social links
│   ├── data/
│   │   └── portfolio.js          # Centralized data management
│   ├── App.vue            # Main application component
│   ├── main.js            # Application entry point
│   └── style.css          # Global styles and Tailwind imports
├── .vscode/               # VS Code configuration
├── dist/                  # Production build output (generated)
├── node_modules/          # Dependencies (generated)
├── index.html             # HTML template
├── package.json           # Project dependencies and scripts
├── vite.config.js         # Vite configuration
├── tailwind.config.js     # Tailwind CSS configuration
├── postcss.config.js      # PostCSS configuration
├── README.md              # Main documentation
├── DEPLOYMENT.md          # Deployment instructions
├── CUSTOMIZATION.md       # Customization guide
└── LICENSE                # MIT License
```

## 🎨 Design System

### Colors
- **Primary Accent**: Amber/Orange (#d97706)
- **Background**: Warm off-white (#fafaf8)
- **Text**: Deep charcoal (#1a1a1a)

### Typography
- **Display**: Space Grotesk (headings)
- **Body**: Inter (content)
- **Monospace**: JetBrains Mono (code, labels)

### Design Principles
- Editorial layout with asymmetric compositions
- Generous whitespace and precise alignment
- Subtle technical details (indexes, metadata, separators)
- Restrained transitions and hover states
- No excessive gradients or decorative elements

## 🚀 Features

### Implemented
✅ Fully responsive design (mobile, tablet, desktop)
✅ Smooth scrolling navigation
✅ Mobile-friendly hamburger menu
✅ SEO-optimized meta tags
✅ Custom monogram favicon
✅ Accessible color contrast
✅ Respects prefers-reduced-motion
✅ Project showcase with distinctive layouts
✅ Skills organized by category
✅ Email contact integration
✅ Social media placeholder links
✅ Production-ready build
✅ Deployment configurations (Railway, Netlify, Vercel)
✅ Comprehensive documentation

### Content Sections
1. **Hero**: Introduction with monogram identity
2. **About**: Professional positioning and focus areas
3. **Skills**: Technical skills by category
4. **Projects**: 5 projects with 2 featured
5. **Education**: BSIT at PUP Taguig
6. **Contact**: Email and social links
7. **Footer**: Branding and credits

## 📊 Technical Details

### Dependencies
- **vue**: 3.4.21 - Progressive JavaScript framework
- **lucide-vue-next**: 0.447.0 - Icon library
- **vite**: 5.1.6 - Build tool
- **tailwindcss**: 3.4.1 - Utility-first CSS framework
- **autoprefixer**: 10.4.19 - PostCSS plugin
- **@vitejs/plugin-vue**: 5.0.4 - Vite plugin for Vue

### Build Performance
- **Bundle Size**: ~115 KB (JS) + ~17 KB (CSS)
- **Build Time**: ~24 seconds
- **Lighthouse Score**: Expected 90+ across all metrics

### Browser Support
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🎯 Key Components

### HeroSection.vue
- Large monogram display (RD)
- Professional tagline
- Location and education metadata
- CTA buttons for projects and contact
- Statistics cards (5+ projects, 3+ languages, QA)

### ProjectsSection.vue
- Two featured projects with detailed layouts
- PUPTAS: Web application with QA focus
- DiskCare: Desktop tool with distinctive visual
- Three additional projects in card grid
- GitHub and demo link placeholders

### SkillsSection.vue
- Six categories: Languages, Frameworks, Databases, Testing, Security, Tools
- Icon-labeled sections
- Hover effects on skill badges
- Organized typographic layout

### ContactSection.vue
- Primary email contact (mailto link)
- GitHub and LinkedIn placeholders
- CV download placeholder
- Location information

## 🔧 Available Scripts

```bash
npm run dev      # Start development server (port 3000)
npm run build    # Build for production
npm run preview  # Preview production build
npm run serve    # Serve production build (port 3000)
```

## 📝 Content Management

All content is centralized in `src/data/portfolio.js`:

- **personalInfo**: Name, contact, tagline, introduction
- **education**: Degree, institution, period
- **skills**: Six categories of technical skills
- **projects**: Array of project objects with details

To update content:
1. Edit `src/data/portfolio.js`
2. Run `npm run build`
3. Deploy the updated build

## 🌐 Deployment Options

### Recommended: Railway
- Automatic HTTPS
- Zero configuration
- Custom domains
- Continuous deployment from Git

### Also Supported:
- Netlify (automatic deployment)
- Vercel (optimized for frontend)
- GitHub Pages (free hosting)
- Custom VPS (Nginx/Apache)

See `DEPLOYMENT.md` for detailed instructions.

## 🎨 Customization

### Quick Changes
1. **Colors**: Edit `tailwind.config.js` colors section
2. **Fonts**: Update Google Fonts link in `index.html`
3. **Content**: Edit `src/data/portfolio.js`
4. **Layout**: Modify component templates

See `CUSTOMIZATION.md` for comprehensive guide.

## ✅ Quality Checklist

- [x] No console errors
- [x] No broken links
- [x] Fully responsive
- [x] Semantic HTML
- [x] Accessible color contrast
- [x] SEO meta tags
- [x] Custom favicon
- [x] Mobile navigation works
- [x] All sections render correctly
- [x] Production build succeeds
- [x] Deployment configs present
- [x] Documentation complete

## 🚦 Getting Started

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start development**
   ```bash
   npm run dev
   ```

3. **Customize content**
   - Edit `src/data/portfolio.js`
   - Add GitHub and LinkedIn URLs
   - Update project details

4. **Build and deploy**
   ```bash
   npm run build
   ```
   Then deploy using Railway, Netlify, or Vercel.

## 📚 Documentation Files

- **README.md**: Main project documentation
- **DEPLOYMENT.md**: Platform-specific deployment guides
- **CUSTOMIZATION.md**: Design and content customization
- **PROJECT_OVERVIEW.md**: This file - project structure and features

## 🔮 Future Enhancements

Potential additions (not required for initial version):

- [ ] Dark mode toggle
- [ ] Blog section
- [ ] Working contact form (Formspree/EmailJS)
- [ ] Google Analytics
- [ ] Project screenshots
- [ ] Resume PDF download
- [ ] Animation on scroll
- [ ] Filtering projects by technology
- [ ] Case study pages for projects
- [ ] Testimonials section (when available)

## 📧 Support

For questions or issues:
- Email: olandazo37@gmail.com
- Review documentation files
- Check Vite/Vue/Tailwind official docs

## 📄 License

MIT License - See LICENSE file for details

---

**Built with care by Rollan D. Dazo**
