# 🔧 Troubleshooting Guide

## Common Netlify Deployment Issues

### 1. Package Not Found Errors

#### Issue: `npm error 404 Not Found - GET https://registry.npmjs.org/package-name`
**Solution:**
- Check if the package name is correct in `package.json`
- Verify the package exists in npm registry: `npm view package-name versions`
- Update to a valid version or find an alternative package

#### Example Fix (Recently Resolved):
```json
// ❌ Wrong package name
"class-variance-author": "^0.7.1"

// ✅ Correct package name  
"class-variance-authority": "^0.7.1"
```

### 2. Build Failures

#### Issue: Build fails during dependency installation
**Solutions:**
```bash
# Clean and reinstall
npm run clean:win  # Windows
npm run clean      # Mac/Linux
npm install

# Check for issues
npm audit
npm run build
```

#### Issue: Build fails during compilation
**Solutions:**
```bash
# Check for syntax errors
npm run build

# Check console for specific error messages
# Common issues:
# - Missing imports
# - Incorrect file paths
# - TypeScript errors
```

### 3. 404 Errors on Page Refresh

#### Issue: Direct URL access returns 404
**Solution:**
- Already configured in `netlify.toml`:
```toml
[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

### 4. Assets Not Loading

#### Issue: Images, CSS, or JS files not loading
**Solutions:**
- Ensure assets are in `public/assets/` folder
- Use relative paths in code
- Check file permissions
- Verify file names match exactly

### 5. Performance Issues

#### Issue: Slow loading times
**Solutions:**
- Check bundle size: `npm run build`
- Optimize images
- Enable compression in `netlify.toml`
- Use lazy loading for components

### 6. Environment Variables

#### Issue: Environment variables not working
**Solutions:**
- Add in Netlify dashboard: Site settings > Environment variables
- Use `REACT_APP_` prefix for React apps
- Restart deployment after adding variables

## Quick Fix Commands

### Windows:
```bash
# Clean and rebuild
npm run clean:win
npm install
npm run build

# Deploy
deploy.bat
```

### Mac/Linux:
```bash
# Clean and rebuild
npm run clean
npm install
npm run build

# Deploy
./deploy.sh
```

## Debugging Steps

### 1. Check Local Build
```bash
npm run build
```

### 2. Check Netlify Logs
- Go to Netlify dashboard
- Click on failed deployment
- Check "Deploy log" for specific errors

### 3. Check Package Versions
```bash
npm list
npm outdated
```

### 4. Check for Vulnerabilities
```bash
npm audit
npm audit fix
```

## Common Package Issues

### Recently Fixed Issues:

#### class-variance-authority
- **Issue**: Package name was `class-variance-author` (incorrect)
- **Fix**: Changed to `class-variance-authority` (correct)
- **Status**: ✅ Resolved

#### package-lock.json Sync Issues
- **Issue**: `npm ci` failed due to package-lock.json being out of sync
- **Fix**: Regenerated package-lock.json and changed to `npm install`
- **Status**: ✅ Resolved

### Package Name Corrections:
```json
{
  "dependencies": {
    "class-variance-authority": "^0.7.1",  // ✅ Correct
    "clsx": "^2.1.1",                      // ✅ Correct
    "tailwind-merge": "^3.3.1"             // ✅ Correct
  }
}
```

## Netlify Configuration

### Build Settings:
- **Build command**: `npm run build`
- **Publish directory**: `build`
- **Node version**: `18`

### Environment Variables:
- Add in Netlify dashboard
- Use `REACT_APP_` prefix
- Restart deployment after changes

## Performance Optimization

### Bundle Size:
- Current build: ~2.5MB (uncompressed)
- Gzipped: ~400KB
- Code splitting enabled
- Lazy loading implemented

### Caching:
- Static assets: 1 year
- HTML files: No cache
- Service worker for offline support

## Support Resources

### Documentation:
- [Netlify Docs](https://docs.netlify.com/)
- [Vite Docs](https://vitejs.dev/)
- [React Docs](https://reactjs.org/)

### Community:
- [Netlify Community](https://community.netlify.com/)
- [Stack Overflow](https://stackoverflow.com/)

---

**💡 Tip**: Always test locally with `npm run build` before pushing to GitHub! 