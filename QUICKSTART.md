# Quick Start Guide

Get your portfolio running in 5 minutes!

## 1. Install Dependencies (1 minute)

```bash
cd rollan-dazo-portfolio
npm install
```

## 2. Start Development Server (30 seconds)

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

## 3. Customize Your Content (2 minutes)

Edit `src/data/portfolio.js`:

### Update Personal Info
```javascript
export const personalInfo = {
  name: 'Your Name',
  email: 'your.email@example.com',
  github: 'https://github.com/yourusername',
  linkedin: 'https://linkedin.com/in/yourusername',
  // ... rest stays the same initially
}
```

That's it! Your customized portfolio is ready.

## 4. Build for Production (30 seconds)

```bash
npm run build
```

## 5. Deploy (1 minute)

### Option A: Railway (Recommended)
1. Push to GitHub
2. Connect repo to Railway
3. Done! Auto-deploys on push

### Option B: Netlify
1. Drag `dist` folder to netlify.com/drop
2. Done!

## Next Steps

- [ ] Add your GitHub and LinkedIn URLs
- [ ] Update project links as repos become available
- [ ] Add project screenshots (optional)
- [ ] Configure custom domain

## Need More Help?

- **Full documentation**: See README.md
- **Customization**: See CUSTOMIZATION.md
- **Deployment**: See DEPLOYMENT.md
- **Checklist**: See CHECKLIST.md

---

**You're ready to launch! 🚀**
