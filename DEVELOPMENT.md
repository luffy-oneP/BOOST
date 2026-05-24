# BOOST Energy Drink - Development & Deployment Guide

## 🚀 Quick Start

### Local Development

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Open http://localhost:5173
```

## 📝 Development Guidelines

### Code Structure
- Keep components focused and single-responsibility
- Use hooks for state management
- Leverage Framer Motion for animations
- Use Tailwind utility classes
- Follow React best practices

### Adding New Sections

1. Create component in `src/components/`
2. Use motion variants for animations
3. Add to `src/App.jsx`
4. Test responsiveness

Example section template:
```javascript
import { motion } from 'framer-motion'

export const NewSection = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  }

  return (
    <section className="relative py-32 px-6 bg-gradient-to-b from-boost-dark to-boost-darker">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {/* Your content here */}
      </motion.div>
    </section>
  )
}
```

## 🎨 Customization Guide

### Colors
Update in `tailwind.config.js`:
```javascript
colors: {
  boost: {
    dark: '#0a0e27',
    darker: '#050812',
    accent: '#00d9ff',
    gold: '#ffd700',
    neon: '#ff00ff',
  }
}
```

### Typography
Fonts are loaded from Google Fonts. Change in `index.html`:
```html
<link href="https://fonts.googleapis.com/css2?family=YOUR_FONT..." rel="stylesheet">
```

Then update `tailwind.config.js`:
```javascript
fontFamily: {
  display: ['Your Font', 'sans-serif'],
  body: ['Your Font', 'sans-serif'],
}
```

### 3D Bottle Model
Modify `src/components/Bottle3D.jsx`:
- Change geometry: `cylinderGeometry`, `sphereGeometry`, `boxGeometry`, etc.
- Update materials: colors, metalness, roughness, emissive
- Adjust lighting with `pointLight` components
- Change rotation speed in `useFrame` hook

## 🌐 Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Production deployment
vercel --prod
```

Vercel automatically detects Vite and builds correctly.

### Netlify

```bash
# Install Netlify CLI
npm i -g netlify-cli

# Build locally first
npm run build

# Deploy
netlify deploy --prod --dir=dist
```

### GitHub Pages

1. Update `vite.config.js`:
```javascript
export default {
  base: '/repository-name/',
}
```

2. Update `package.json`:
```json
{
  "deploy": "gh-pages -d dist"
}
```

3. Install and deploy:
```bash
npm install --save-dev gh-pages
npm run build
npm run deploy
```

### Docker

Create `Dockerfile`:
```dockerfile
FROM node:18-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

Build and run:
```bash
docker build -t boost-energy .
docker run -p 80:80 boost-energy
```

## 📊 Performance Optimization

### Lighthouse Improvements

1. **First Contentful Paint (FCP)**
   - Optimize hero image/animation
   - Minimize above-fold JavaScript
   - Use CSS for initial animations

2. **Largest Contentful Paint (LCP)**
   - Lazy load 3D bottles off-screen
   - Optimize image assets
   - Reduce main bundle size

3. **Cumulative Layout Shift (CLS)**
   - Set fixed dimensions for animations
   - Reserve space for dynamic content
   - Avoid inserting content above existing content

### Bundle Analysis

```bash
# Install bundle analyzer
npm install -D vite-plugin-visualizer

# Add to vite.config.js
import { visualizer } from 'vite-plugin-visualizer'

plugins: [
  visualizer({
    open: true,
  })
]

# Run
npm run build
```

## 🔐 Security

### Best Practices
- Keep dependencies updated: `npm audit fix`
- Use HTTPS in production
- Implement CSP headers
- Sanitize user inputs
- Use environment variables for sensitive data

### Security Headers (nginx)

```nginx
add_header X-Content-Type-Options "nosniff";
add_header X-Frame-Options "SAMEORIGIN";
add_header X-XSS-Protection "1; mode=block";
add_header Referrer-Policy "strict-origin-when-cross-origin";
add_header Permissions-Policy "geolocation=(), microphone=(), camera=()";
```

## 🧪 Testing

### Manual Testing Checklist
- [ ] Hero section loads smoothly
- [ ] 3D bottle renders correctly
- [ ] Smooth scroll works
- [ ] Animations trigger on scroll
- [ ] Mobile responsive at 320px, 768px, 1024px
- [ ] All buttons clickable
- [ ] Newsletter signup functional
- [ ] Images load quickly
- [ ] No console errors

### Automated Testing (Future)

```bash
npm install -D vitest @testing-library/react

# Create test files
npm test
```

## 📊 Analytics Setup

### Google Analytics

1. Add to `vite.config.js`:
```javascript
// Inject GA script
```

2. Or create `src/hooks/useAnalytics.js`:
```javascript
export const useAnalytics = () => {
  useEffect(() => {
    window.gtag = window.gtag || function(){}
    window.gtag('config', import.meta.env.VITE_GA_ID)
  }, [])
}
```

## 🐛 Debugging

### Browser DevTools

1. **React Developer Tools**
   - Install extension
   - Profile components
   - Inspect props and state

2. **Three.js Debugging**
   - Check WebGL stats: `console.log(gl.info)`
   - Use Three.js helper: `new THREE.AxesHelper()`

3. **Performance**
   - Lighthouse audit
   - Performance tab in DevTools
   - Network tab for assets

### Console Errors

Common issues:
- WebGL not supported: Fallback to 2D
- Module not found: Check import paths
- Memory leak: Clean up in useEffect return

## 📚 Resources

- [React Docs](https://react.dev)
- [Three.js Docs](https://threejs.org/docs)
- [Framer Motion](https://www.framer.com/motion)
- [Tailwind CSS](https://tailwindcss.com)
- [Vite Guide](https://vitejs.dev)

## 🤝 Contributing

1. Create feature branch
2. Make changes
3. Test thoroughly
4. Submit pull request
5. Code review and merge

## 📞 Support

For issues or questions:
- Check README.md
- Review component documentation
- Check browser console
- Verify environment setup

---

Happy coding! 🚀
