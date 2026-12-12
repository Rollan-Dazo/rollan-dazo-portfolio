# 🚂 Deploy to Railway

## Step-by-Step Guide

### 1. Push Docker Files to GitHub

```bash
cd rollan-dazo-portfolio
git add Dockerfile nginx.conf .dockerignore
git commit -m "Add Railway deployment config"
git push
```

### 2. Deploy on Railway

1. **Go to Railway**
   - Visit: https://railway.app
   - Sign up or log in with GitHub

2. **Create New Project**
   - Click "New Project"
   - Select "Deploy from GitHub repo"
   - Choose your `portfolio` repository

3. **Railway Auto-Detects Dockerfile**
   - Railway will automatically detect the `Dockerfile`
   - No configuration needed!

4. **Wait for Build** (~2-3 minutes)
   - Railway builds your Docker container
   - Installs dependencies
   - Builds production assets
   - Starts nginx server

5. **Get Your Live URL**
   - Click "Settings" tab
   - Under "Domains"
   - Click "Generate Domain"
   - You'll get: `https://your-app.up.railway.app`

### 3. Configure Custom Domain (Optional)

1. **In Railway Dashboard**
   - Go to Settings → Domains
   - Click "Add Custom Domain"
   - Enter your domain (e.g., `rollandazo.com`)

2. **Update DNS**
   - Add CNAME record pointing to Railway
   - Railway provides the target domain

3. **SSL Certificate**
   - Automatically provisioned by Railway
   - Takes ~5 minutes

---

## 🎯 What Railway Does

```
1. Reads Dockerfile
2. Builds Node.js app (npm run build)
3. Creates production build in dist/
4. Copies to nginx container
5. Serves on port 80
6. Provides HTTPS URL
```

---

## 📊 Railway Features

- ✅ **Automatic Deployments** - Push to GitHub = auto-deploy
- ✅ **Free Tier** - $5 credit/month (enough for portfolio)
- ✅ **HTTPS** - Automatic SSL certificates
- ✅ **Fast CDN** - Global content delivery
- ✅ **Zero Config** - Dockerfile detected automatically
- ✅ **Build Logs** - See deployment progress
- ✅ **Metrics** - CPU, Memory, Network usage

---

## 🔧 Railway Settings

### Environment Variables (None Needed!)
Your portfolio is a static site - no environment variables required.

### Port
- Railway automatically detects port 80 from Dockerfile
- No configuration needed

### Build Command
- Uses Dockerfile (already configured)
- Build: `npm run build`
- Serve: `nginx`

---

## 💰 Cost

**Free Tier:**
- $5 credit/month
- ~500 hours uptime
- 100 GB bandwidth
- Perfect for portfolio sites

**Your Usage:**
- ~$1-2 per month (portfolio traffic)
- Well within free tier

---

## 🔄 Updating Your Site

```bash
# 1. Make changes locally
# 2. Test
npm run dev

# 3. Commit and push
git add .
git commit -m "Update: description"
git push

# 4. Railway auto-deploys in ~2 minutes
```

---

## 🌐 Your Live URLs

After deployment:

**Railway URL:**
```
https://your-app.up.railway.app/
https://your-app.up.railway.app/#about
https://your-app.up.railway.app/#skills
https://your-app.up.railway.app/#projects
https://your-app.up.railway.app/#education
https://your-app.up.railway.app/#contact
```

**Custom Domain (if added):**
```
https://rollandazo.com/
https://rollandazo.com/#about
etc.
```

---

## 🐛 Troubleshooting

### Build Fails
```bash
# Check Railway logs
# Common fix: Clear build cache
# Settings → General → Clear Build Cache → Redeploy
```

### Site Not Loading
```bash
# Check deployment logs
# Verify nginx is running
# Check if port 80 is exposed
```

### Animations Not Working
```bash
# Hard refresh browser: Ctrl + Shift + R
# Clear browser cache
```

---

## 📱 After Deployment

### Test Your Site
- [ ] Visit your Railway URL
- [ ] Test all sections
- [ ] Check mobile responsive
- [ ] Test dark/light mode
- [ ] Download CV
- [ ] Click contact links
- [ ] Test on different browsers

### Share Your Portfolio
- LinkedIn profile
- Resume/CV
- Email signature
- GitHub profile

---

## 🎉 You're Live!

**Railway Dashboard:** https://railway.app/dashboard
**Your Site:** https://your-app.up.railway.app

---

## 🔗 Alternative: If Railway Doesn't Work

If you prefer simpler static hosting:

**Netlify** (Easier for static sites):
```bash
# 1. Go to netlify.com
# 2. Drag & drop the 'dist' folder
# 3. Live in 30 seconds
```

**Vercel** (Also easy):
```bash
# Same as Netlify
# Settings auto-detected from vercel.json
```

Railway is great for Docker/full-stack apps, but Netlify/Vercel are simpler for static sites like yours.

---

**Choose what works best for you!** 🚀
