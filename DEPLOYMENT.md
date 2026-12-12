# Deployment Guide

This portfolio can be deployed to various hosting platforms. Here are the recommended options:

## Railway (Recommended)

Railway is the easiest way to deploy this portfolio with automatic HTTPS and custom domain support.

### Steps:

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Connect to Railway**
   - Go to [railway.app](https://railway.app)
   - Click "New Project"
   - Select "Deploy from GitHub repo"
   - Choose your repository
   - Railway will automatically detect the configuration

3. **Custom Domain (Optional)**
   - Go to your project settings
   - Add your custom domain
   - Update your DNS records as instructed

### Environment Variables

No environment variables are required for the basic setup.

## Netlify

### Steps:

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Deploy via Netlify CLI**
   ```bash
   npm install -g netlify-cli
   netlify deploy --prod --dir=dist
   ```

   Or drag and drop the `dist` folder to [Netlify Drop](https://app.netlify.com/drop).

3. **Automatic Deployment from Git**
   - Connect your GitHub repository
   - Build command: `npm run build`
   - Publish directory: `dist`

### Configuration

Create a `netlify.toml` file (already included):

```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

## Vercel

### Steps:

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Deploy**
   ```bash
   vercel
   ```

3. **Or connect via Git**
   - Go to [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Vercel will auto-detect Vite configuration

### Configuration

Create a `vercel.json` file:

```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "devCommand": "npm run dev",
  "installCommand": "npm install"
}
```

## GitHub Pages

### Steps:

1. **Install gh-pages**
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Update package.json**
   ```json
   {
     "scripts": {
       "deploy": "npm run build && gh-pages -d dist"
     }
   }
   ```

3. **Update vite.config.js** (set base to your repo name)
   ```js
   export default defineConfig({
     base: '/your-repo-name/',
     // ...
   })
   ```

4. **Deploy**
   ```bash
   npm run deploy
   ```

5. **Enable GitHub Pages**
   - Go to repository Settings > Pages
   - Select `gh-pages` branch
   - Save

## Custom VPS / Server

### Using serve

1. **Install serve globally**
   ```bash
   npm install -g serve
   ```

2. **Build and serve**
   ```bash
   npm run build
   serve -s dist -p 3000
   ```

### Using Nginx

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Copy dist to server**
   ```bash
   scp -r dist/* user@server:/var/www/portfolio
   ```

3. **Configure Nginx**
   ```nginx
   server {
       listen 80;
       server_name yourdomain.com;
       root /var/www/portfolio;
       index index.html;

       location / {
           try_files $uri $uri/ /index.html;
       }

       # Cache static assets
       location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2)$ {
           expires 1y;
           add_header Cache-Control "public, immutable";
       }
   }
   ```

4. **Restart Nginx**
   ```bash
   sudo systemctl restart nginx
   ```

## Post-Deployment Checklist

- [ ] Test all navigation links
- [ ] Verify responsive design on mobile
- [ ] Check that all images load correctly
- [ ] Test contact email link
- [ ] Verify social media links (when added)
- [ ] Test on different browsers
- [ ] Check page load speed
- [ ] Verify meta tags for SEO
- [ ] Test accessibility with screen reader
- [ ] Add Google Analytics (optional)

## Updating Content

1. Edit `src/data/portfolio.js` to update:
   - Personal information
   - Skills
   - Projects
   - Education

2. Rebuild and redeploy:
   ```bash
   npm run build
   # Then deploy using your chosen method
   ```

## Domain Configuration

After deployment, point your custom domain to your hosting provider:

### For Railway:
- Add CNAME record: `www` → `your-app.railway.app`
- Add A record: `@` → Railway's IP (provided in dashboard)

### For Netlify:
- Add CNAME record: `www` → `your-site.netlify.app`
- Add A record: `@` → `75.2.60.5`

### For Vercel:
- Add CNAME record: `www` → `cname.vercel-dns.com`
- Add A record: `@` → `76.76.21.21`

## Troubleshooting

### Build Fails
- Clear node_modules: `rm -rf node_modules package-lock.json && npm install`
- Check Node version: `node -v` (should be 16+)

### 404 on Refresh
- Ensure your hosting is configured for SPA routing
- Check that redirects/rewrites are properly configured

### Assets Not Loading
- Verify `base` in vite.config.js matches your deployment path
- Check that all file paths are relative

### Fonts Not Loading
- Fonts are loaded from Google Fonts CDN
- Check internet connection and CDN availability
- Consider self-hosting fonts for better performance

## Support

For issues or questions:
- Check the main README.md
- Review Vite documentation
- Contact: olandazo37@gmail.com
