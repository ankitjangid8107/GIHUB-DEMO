# 🚀 Quick Start - GitHub & Netlify Deployment

## ⚡ 5-Minute Setup Guide

### Step 1: GitHub Setup
```bash
# Initialize git (if not done)
git init

# Add all files
git add .

# Commit changes
git commit -m "Initial portfolio commit"

# Create repository on GitHub.com (public)
# Then push:
git remote add origin https://github.com/YOUR_USERNAME/portfolio.git
git branch -M main
git push -u origin main
```

### Step 2: Netlify Deployment
1. Go to [Netlify.com](https://netlify.com)
2. Sign up with GitHub
3. Click "New site from Git"
4. Select your portfolio repository
5. Build settings:
   - Build command: `npm run build`
   - Publish directory: `build`
6. Click "Deploy site"

### Step 3: Automatic Updates
```bash
# Make changes to your code
git add .
git commit -m "Update portfolio"
git push origin main
# Netlify will auto-deploy!
```

## 🛠️ Quick Commands

### Windows Users:
```bash
deploy.bat
```

### Mac/Linux Users:
```bash
chmod +x deploy.sh
./deploy.sh
```

### Manual Commands:
```bash
npm run build          # Build for production
npm run deploy:check   # Check if build works
npm run clean          # Clean build files
```

## 📁 Important Files

- `netlify.toml` - Netlify configuration
- `deploy.sh` - Linux/Mac deployment script
- `deploy.bat` - Windows deployment script
- `DEPLOYMENT.md` - Detailed deployment guide
- `SETUP_HINDI.md` - Hindi setup guide

## ✅ Pre-Deployment Checklist

- [ ] `npm run build` succeeds locally
- [ ] All images are in `public/assets/` folder
- [ ] No console errors in browser
- [ ] Mobile responsive design works
- [ ] All links and forms work correctly

## 🌐 Your Site Will Be Live At:
`https://your-site-name.netlify.app`

## 🔧 Troubleshooting

### Build Fails?
```bash
npm run clean
npm install
npm run build
```

### 404 on Refresh?
- Already configured in `netlify.toml`
- Should work automatically

### Images Not Loading?
- Check `public/assets/` folder
- Use relative paths in code

## 📞 Need Help?

1. Check `DEPLOYMENT.md` for detailed guide
2. Check `SETUP_HINDI.md` for Hindi guide
3. Check Netlify build logs
4. Test locally first with `npm run build`

---

**🎉 Ready to deploy! Your portfolio is optimized for performance and mobile!** 