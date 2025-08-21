# 🚀 Deployment Guide - GitHub & Netlify

## 📋 Prerequisites
- GitHub account
- Netlify account
- Node.js 16+ installed
- Git installed

## 🔧 Step 1: GitHub Repository Setup

### 1.1 Initialize Git Repository (if not already done)
```bash
# Check if git is initialized
git status

# If not initialized, run:
git init
```

### 1.2 Add Files to Git
```bash
# Add all files
git add .

# Commit changes
git commit -m "Initial commit: Portfolio website ready for deployment"
```

### 1.3 Create GitHub Repository
1. Go to [GitHub.com](https://github.com)
2. Click "New repository"
3. Repository name: `portfolio` or `ankit-jangid-portfolio`
4. Make it **Public** (for free Netlify hosting)
5. Don't initialize with README (we already have one)
6. Click "Create repository"

### 1.4 Push to GitHub
```bash
# Add remote origin (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/portfolio.git

# Set main branch
git branch -M main

# Push to GitHub
git push -u origin main
```

## 🌐 Step 2: Netlify Deployment

### 2.1 Connect to Netlify
1. Go to [Netlify.com](https://netlify.com)
2. Sign up/Login with GitHub
3. Click "New site from Git"
4. Choose "GitHub" as Git provider
5. Authorize Netlify to access your GitHub

### 2.2 Configure Build Settings
1. Select your `portfolio` repository
2. Configure build settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `build`
   - **Node version**: `18` (already set in netlify.toml)

### 2.3 Deploy
1. Click "Deploy site"
2. Wait for build to complete (usually 2-3 minutes)
3. Your site will be live at: `https://random-name.netlify.app`

### 2.4 Custom Domain (Optional)
1. In Netlify dashboard, go to "Domain settings"
2. Click "Add custom domain"
3. Enter your domain (e.g., `ankitjangid.com`)
4. Follow DNS configuration instructions

## 🔄 Step 3: Continuous Deployment

### 3.1 Automatic Deployments
- Every push to `main` branch will trigger automatic deployment
- Netlify will rebuild and deploy your site automatically

### 3.2 Manual Deployment
```bash
# Make changes to your code
git add .
git commit -m "Update portfolio content"
git push origin main
# Netlify will automatically deploy the changes
```

## 🛠️ Step 4: Environment Variables (if needed)

### 4.1 Add Environment Variables in Netlify
1. Go to Site settings > Environment variables
2. Add any required environment variables:
   - `REACT_APP_API_URL`
   - `REACT_APP_GOOGLE_ANALYTICS_ID`
   - etc.

### 4.2 Local Development
Create `.env.local` file for local development:
```env
REACT_APP_API_URL=http://localhost:3000
REACT_APP_GOOGLE_ANALYTICS_ID=your-ga-id
```

## 📊 Step 5: Performance Optimization

### 5.1 Build Optimization
Your project is already optimized with:
- ✅ Code splitting
- ✅ Lazy loading
- ✅ Bundle optimization
- ✅ Service worker for caching
- ✅ Image optimization

### 5.2 Performance Monitoring
1. Use Netlify Analytics (if available)
2. Monitor Core Web Vitals
3. Check Lighthouse scores

## 🔧 Troubleshooting

### Common Issues:

#### 1. Build Fails
```bash
# Check build locally first
npm run build

# If it fails, check:
- Node version (should be 18+)
- Dependencies are installed
- No syntax errors
```

#### 2. 404 Errors on Refresh
- Already configured in `netlify.toml` with redirects
- Should work automatically

#### 3. Images Not Loading
- Check if images are in `public/assets/` folder
- Use relative paths in your code

#### 4. Styling Issues
- Ensure Tailwind CSS is building correctly
- Check if all CSS files are included

## 📱 Step 6: Mobile Testing

### 6.1 Test Responsiveness
1. Open your deployed site on mobile
2. Test all pages and interactions
3. Check loading times on slow connections

### 6.2 PWA Testing
1. Install as PWA on mobile
2. Test offline functionality
3. Verify app-like experience

## 🎯 Step 7: SEO & Analytics

### 7.1 SEO Setup
- Meta tags are already configured
- Structured data is included
- Sitemap generation (if needed)

### 7.2 Analytics
1. Add Google Analytics (if desired)
2. Monitor user behavior
3. Track performance metrics

## 🔄 Step 8: Updates & Maintenance

### 8.1 Regular Updates
```bash
# Update dependencies
npm update

# Test locally
npm start

# Deploy changes
git add .
git commit -m "Update dependencies"
git push origin main
```

### 8.2 Content Updates
1. Edit content in your code
2. Commit and push changes
3. Netlify will auto-deploy

## 📞 Support

### If you encounter issues:
1. Check Netlify build logs
2. Verify GitHub repository settings
3. Test build locally first
4. Check browser console for errors

### Useful Links:
- [Netlify Documentation](https://docs.netlify.com/)
- [GitHub Pages](https://pages.github.com/)
- [Vite Documentation](https://vitejs.dev/)

---

## 🎉 Congratulations!

Your portfolio is now live and will automatically update whenever you push changes to GitHub!

**🌐 Your site URL:** `https://your-site-name.netlify.app`

**📱 Mobile-friendly and optimized for performance!**

---

*Last updated: December 2024* 