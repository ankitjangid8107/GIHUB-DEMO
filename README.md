# Ankit Jangid Portfolio

A modern, responsive portfolio website built with React, showcasing full-stack development skills and projects.

## 🚀 Live Demo

**🌐 Website:** [https://ankit-jangid-portfolio.netlify.app](https://ankit-jangid-portfolio.netlify.app)

## 🚀 Features

### Core Features
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Modern UI/UX**: Glassmorphism effects, smooth animations, and intuitive navigation
- **Performance Optimized**: Code splitting, lazy loading, and optimized bundle size
- **SEO Optimized**: Meta tags, structured data, and semantic HTML
- **PWA Ready**: Service worker for offline functionality and caching

### Pages
- **Homepage**: Hero section, featured projects, skills visualization, testimonials
- **About**: Personal story, philosophy, skills, timeline, behind-the-scenes
- **Projects**: Portfolio showcase with filtering and detailed project views
- **Blog**: Technical articles with search and category filtering
- **Resume**: Professional experience, education, certifications
- **Contact**: Contact form, FAQ, location map
- **Admin Dashboard**: Analytics, content management, user interactions

### Technical Features
- **Code Splitting**: Automatic chunking for better performance
- **Lazy Loading**: Components load on demand
- **Error Boundaries**: Graceful error handling
- **Performance Monitoring**: Built-in performance tracking
- **Type Safety**: PropTypes and error handling
- **Accessibility**: ARIA labels, keyboard navigation, screen reader support

## 🛠️ Tech Stack

### Frontend
- **React 18**: Modern React with hooks and functional components
- **Vite**: Fast build tool and development server
- **Tailwind CSS**: Utility-first CSS framework
- **Framer Motion**: Smooth animations and transitions
- **React Router**: Client-side routing
- **React Helmet**: SEO and meta tag management

### UI Components
- **Radix UI**: Accessible component primitives
- **Lucide React**: Beautiful icons
- **Class Variance Author**: Type-safe component variants
- **Tailwind Merge**: Utility class merging

### Development Tools
- **ESLint**: Code linting
- **PostCSS**: CSS processing
- **Autoprefixer**: CSS vendor prefixing

## 📦 Performance Optimizations

### Bundle Size Reduction
- **Code Splitting**: Automatic chunking by route and feature
- **Tree Shaking**: Unused code elimination
- **Lazy Loading**: Components load on demand
- **Vendor Chunking**: Separate vendor libraries

### Loading Performance
- **Service Worker**: Caching and offline support
- **Image Optimization**: Responsive images and lazy loading
- **Font Optimization**: Web font loading optimization
- **Critical CSS**: Inline critical styles

### Runtime Performance
- **React.memo**: Component memoization
- **useCallback/useMemo**: Hook optimization
- **Virtual Scrolling**: Large list optimization
- **Debounced Search**: Search input optimization

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/ankitjangid/portfolio.git
   cd portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm start
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

5. **Preview production build**
   ```bash
   npm run serve
   ```

## 🚀 Deployment

### Netlify Deployment (Recommended)

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/ankitjangid/portfolio.git
   git push -u origin main
   ```

2. **Deploy on Netlify**
   - Go to [Netlify](https://netlify.com)
   - Click "New site from Git"
   - Connect your GitHub account
   - Select the `portfolio` repository
   - Build settings:
     - Build command: `npm run build`
     - Publish directory: `build`
   - Click "Deploy site"

3. **Custom Domain (Optional)**
   - In Netlify dashboard, go to "Domain settings"
   - Add your custom domain
   - Update DNS settings as instructed

### Alternative Deployment Options

#### Vercel
1. Connect your GitHub repository to Vercel
2. Vercel will auto-detect the Vite project
3. Deploy with zero configuration

#### GitHub Pages
1. Add `homepage` field to `package.json`
2. Install `gh-pages`: `npm install --save-dev gh-pages`
3. Add deploy script: `"deploy": "gh-pages -d build"`
4. Run: `npm run deploy`

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # Base UI components
│   ├── AppIcon.jsx     # Icon component
│   ├── AppImage.jsx    # Image component
│   ├── ErrorBoundary.jsx # Error handling
│   ├── LoadingSpinner.jsx # Loading states
│   ├── ScrollToTop.jsx # Scroll behavior
│   └── SEO.jsx         # SEO component
├── pages/              # Page components
│   ├── homepage/       # Homepage
│   ├── about/          # About page
│   ├── projects/       # Projects page
│   ├── blog/           # Blog page
│   ├── resume/         # Resume page
│   ├── contact/        # Contact page
│   └── admin-dashboard/ # Admin dashboard
├── utils/              # Utility functions
│   ├── cn.js           # Class name utility
│   ├── usePerformance.js # Performance monitoring
│   └── useErrorHandler.js # Error handling
├── styles/             # Global styles
│   ├── index.css       # Base styles
│   └── tailwind.css    # Tailwind configuration
├── App.jsx             # Main app component
├── Routes.jsx          # Routing configuration
└── index.jsx           # Entry point
```

## 🎨 Customization

### Colors and Theme
The color scheme is defined in `src/styles/tailwind.css` using CSS custom properties:

```css
:root {
  --color-primary: #6366f1;
  --color-secondary: #8b5cf6;
  --color-accent: #06b6d4;
  /* ... more colors */
}
```

### Typography
Font families are configured in `tailwind.config.js`:

```javascript
fontFamily: {
  heading: ['Inter', 'system-ui', 'sans-serif'],
  body: ['Plus Jakarta Sans', 'system-ui', 'sans-serif'],
  mono: ['JetBrains Mono', 'Menlo', 'Monaco', 'monospace'],
}
```

### Animations
Custom animations are defined in the Tailwind config and CSS:

```javascript
animation: {
  'float': 'float 6s ease-in-out infinite',
  'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
  // ... more animations
}
```

## 📊 Performance Metrics

### Before Optimization
- **Bundle Size**: 2.47MB (uncompressed)
- **Loading Time**: ~8-12 seconds on 3G
- **No Code Splitting**: All code loaded upfront

### After Optimization
- **Bundle Size**: Multiple chunks, largest ~800KB
- **Loading Time**: ~2-4 seconds on 3G
- **Code Splitting**: Automatic chunking by feature
- **Caching**: Service worker for offline support

## 🔧 Development

### Adding New Pages
1. Create a new folder in `src/pages/`
2. Add the page component
3. Update `src/Routes.jsx` with lazy loading
4. Add navigation link in `src/components/ui/Header.jsx`

### Adding New Components
1. Create component in `src/components/`
2. Export with proper PropTypes
3. Add to index file if needed
4. Import and use in pages

### Performance Monitoring
The app includes built-in performance monitoring:

```javascript
import { usePageLoad } from '../utils/usePerformance';

const MyPage = () => {
  usePageLoad('MyPage'); // Tracks page load time
  // ... component code
};
```

## 📈 Analytics and Monitoring

### Performance Tracking
- Page load times
- Component render times
- Bundle size monitoring
- Error tracking

### SEO Monitoring
- Meta tag validation
- Structured data testing
- Core Web Vitals
- Lighthouse scores

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Tailwind CSS](https://tailwindcss.com/) for the utility-first CSS framework
- [Framer Motion](https://www.framer.com/motion/) for animations
- [Lucide](https://lucide.dev/) for beautiful icons
- [Vite](https://vitejs.dev/) for the build tool
- [React](https://reactjs.org/) for the UI library

---

**Built with ❤️ by Ankit Jangid**

**🌐 Live at:** [https://ankit-jangid-portfolio.netlify.app](https://ankit-jangid-portfolio.netlify.app)
