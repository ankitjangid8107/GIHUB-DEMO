# 🚀 GitHub और Netlify पर Portfolio Deploy करने का Guide

## 📋 आवश्यकताएं
- GitHub account
- Netlify account  
- Node.js 16+ installed
- Git installed

## 🔧 Step 1: GitHub Repository Setup

### 1.1 Git Repository Initialize करें
```bash
# Check करें कि git initialized है या नहीं
git status

# अगर नहीं है तो initialize करें
git init
```

### 1.2 Files को Git में Add करें
```bash
# सभी files add करें
git add .

# Changes commit करें
git commit -m "Initial commit: Portfolio website ready for deployment"
```

### 1.3 GitHub पर Repository बनाएं
1. [GitHub.com](https://github.com) पर जाएं
2. "New repository" पर click करें
3. Repository name: `portfolio` या `ankit-jangid-portfolio`
4. **Public** बनाएं (free Netlify hosting के लिए)
5. README initialize न करें (हमारे पास पहले से है)
6. "Create repository" पर click करें

### 1.4 GitHub पर Push करें
```bash
# Remote origin add करें (YOUR_USERNAME को अपने GitHub username से replace करें)
git remote add origin https://github.com/YOUR_USERNAME/portfolio.git

# Main branch set करें
git branch -M main

# GitHub पर push करें
git push -u origin main
```

## 🌐 Step 2: Netlify पर Deploy करें

### 2.1 Netlify से Connect करें
1. [Netlify.com](https://netlify.com) पर जाएं
2. GitHub से Sign up/Login करें
3. "New site from Git" पर click करें
4. Git provider के रूप में "GitHub" चुनें
5. Netlify को GitHub access authorize करें

### 2.2 Build Settings Configure करें
1. अपना `portfolio` repository select करें
2. Build settings configure करें:
   - **Build command**: `npm run build`
   - **Publish directory**: `build`
   - **Node version**: `18` (पहले से netlify.toml में set है)

### 2.3 Deploy करें
1. "Deploy site" पर click करें
2. Build complete होने का wait करें (usually 2-3 minutes)
3. आपकी site live होगी: `https://random-name.netlify.app`

### 2.4 Custom Domain (Optional)
1. Netlify dashboard में "Domain settings" पर जाएं
2. "Add custom domain" पर click करें
3. अपना domain enter करें (e.g., `ankitjangid.com`)
4. DNS configuration instructions follow करें

## 🔄 Step 3: Automatic Deployment

### 3.1 Automatic Deployments
- `main` branch पर हर push automatic deployment trigger करेगा
- Netlify automatically rebuild और deploy करेगा

### 3.2 Manual Deployment
```bash
# अपने code में changes करें
git add .
git commit -m "Update portfolio content"
git push origin main
# Netlify automatically changes deploy करेगा
```

## 🛠️ Quick Commands

### Windows Users के लिए:
```bash
# Deployment script run करें
deploy.bat

# या manually:
npm run build
git add .
git commit -m "Update portfolio"
git push origin main
```

### Mac/Linux Users के लिए:
```bash
# Script को executable बनाएं
chmod +x deploy.sh

# Deployment script run करें
./deploy.sh

# या manually:
npm run build
git add .
git commit -m "Update portfolio"
git push origin main
```

## 🔧 Troubleshooting

### Common Issues:

#### 1. Build Fail होता है
```bash
# पहले locally check करें
npm run build

# अगर fail होता है तो check करें:
- Node version (18+ होना चाहिए)
- Dependencies installed हैं
- कोई syntax error नहीं है
```

#### 2. 404 Errors on Refresh
- `netlify.toml` में redirects पहले से configured हैं
- Automatically work करना चाहिए

#### 3. Images Load नहीं हो रही हैं
- Check करें कि images `public/assets/` folder में हैं
- Code में relative paths use करें

## 📱 Testing

### Mobile पर Test करें
1. अपनी deployed site mobile पर open करें
2. सभी pages और interactions test करें
3. Slow connections पर loading times check करें

### PWA Testing
1. Mobile पर PWA के रूप में install करें
2. Offline functionality test करें
3. App-like experience verify करें

## 🎯 SEO और Analytics

### SEO Setup
- Meta tags पहले से configured हैं
- Structured data included है
- Sitemap generation (अगर needed हो)

### Analytics
1. Google Analytics add करें (अगर चाहें)
2. User behavior monitor करें
3. Performance metrics track करें

## 🔄 Updates और Maintenance

### Regular Updates
```bash
# Dependencies update करें
npm update

# Locally test करें
npm start

# Changes deploy करें
git add .
git commit -m "Update dependencies"
git push origin main
```

### Content Updates
1. अपने code में content edit करें
2. Commit और push changes करें
3. Netlify auto-deploy करेगा

## 📞 Support

### अगर कोई issue आए तो:
1. Netlify build logs check करें
2. GitHub repository settings verify करें
3. पहले locally build test करें
4. Browser console में errors check करें

### Useful Links:
- [Netlify Documentation](https://docs.netlify.com/)
- [GitHub Pages](https://pages.github.com/)
- [Vite Documentation](https://vitejs.dev/)

---

## 🎉 बधाई हो!

आपका portfolio अब live है और जब भी आप GitHub पर changes push करेंगे तो automatically update होगा!

**🌐 आपकी site URL:** `https://your-site-name.netlify.app`

**📱 Mobile-friendly और performance के लिए optimized!**

---

*Last updated: December 2024* 