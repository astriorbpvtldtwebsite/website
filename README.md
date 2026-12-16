# AstriOrb - Product Development Company Website

A modern, responsive portfolio website built with React 19, Vite 6, and Tailwind CSS featuring smooth animations, dark mode, and an innovative design.

🌐 **Live Site:** https://astriorb.com

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Create environment file
cp .env.example .env
# Edit .env with your EmailJS credentials

# 3. Start development server
npm run dev
```

Visit: http://localhost:5173

---

## 📋 Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Check code quality |
| `npm run deploy` | Deploy to GitHub Pages |

---

## 🎨 Tech Stack

- **Framework:** React 19
- **Build Tool:** Vite 6
- **Styling:** Tailwind CSS 3
- **Animations:** Framer Motion 12
- **Routing:** React Router 7
- **Icons:** Lucide React, React Icons
- **Email Service:** EmailJS

---

## 📁 Project Structure

```
src/
├── components/     # 17 React components
├── contexts/       # Theme & Modal contexts
├── hooks/          # Custom React hooks
├── pages/          # Legal pages (Privacy, Terms, etc.)
└── utils/          # Animations, constants, sanitization
```

---

## 🔒 Security Features

- ✅ Input sanitization for XSS protection
- ✅ Environment variables for sensitive data
- ✅ Error boundaries for graceful error handling
- ✅ No hardcoded secrets

---

## ♿ Accessibility

- ✅ Skip to content link
- ✅ Keyboard navigation
- ✅ ARIA labels
- ✅ Screen reader friendly
- ✅ Focus management in modals

---

## 📈 SEO

- ✅ Structured data (JSON-LD schemas)
- ✅ Sitemap & robots.txt
- ✅ Open Graph & Twitter Cards
- ✅ Plausible Analytics integration

---

## 🚀 Deployment

### GitHub Pages
```bash
npm run deploy
```

`npm run build` runs `scripts/prerender.mjs` after Vite. It writes one HTML file per route
(`about.html`, `blog/<slug>.html`, …) with that page's title, description and canonical tag,
so GitHub Pages answers every URL with HTTP 200 instead of 404. Page metadata lives in
`src/data/routeMeta.js`. When you add a page, add it to `routeMeta.js`; blog posts are picked up
from `blogPosts.js` automatically. The build also writes `sitemap.xml` from the same data, so new
pages are listed without editing it by hand. Each page's `<lastmod>` is `SITE_UPDATED` in
`routeMeta.js` (or the page's own `lastmod`); blog posts use their date. Bump it when page content
changes. The build fails if a sitemap URL has no file.

Social share images (1200x630) are in `public/og/`; regenerate them with
`node scripts/make-og-images.mjs`.

### Netlify / Vercel
1. Connect your repository
2. Build command: `npm run build`
3. Publish directory: `dist`
4. Add environment variables

---

## 📞 Contact
- **Founder & Leadership:** [hashim@astriorb.com](mailto:hashim@astriorb.com) | [hashim.astriorb.com](https://hashim.astriorb.com)  
- **Customer Support & Inquiries:** [support@astriorb.com](mailto:support@astriorb.com)  
- **Website:** https://astriorb.com

---

## 📄 License

All rights reserved © 2026 AstriOrb Pvt. Ltd.

---

Built with ❤️ by AstriOrb