/**
 * Single source of truth for page-level SEO metadata.
 *
 * Used in two places:
 *  - the <SEO> component at runtime (client-side, via react-helmet-async)
 *  - scripts/prerender.mjs at build time, which writes one static HTML file
 *    per route so GitHub Pages serves each URL with HTTP 200 and the right
 *    <title>, description and canonical tag before any JavaScript runs.
 *
 * Keep this file plain JavaScript (no JSX, no browser APIs) so Node can import it.
 */

export const SITE_URL = 'https://astriorb.com';
export const DEFAULT_TITLE = 'AstriOrb — Independent Multi-Product Software Company';
export const DEFAULT_DESCRIPTION =
  'AstriOrb is an independent software company from Kerala, India, building its own products: FISCLOK, Ride On Watch, Tastory, DocCo and Continuum.';
// 1200x630 share cards, made by scripts/make-og-images.mjs.
export const DEFAULT_IMAGE = `${SITE_URL}/og/og-default.png`;
export const FISCLOK_IMAGE = `${SITE_URL}/og/og-fisclok.png`;
export const ROW_IMAGE = `${SITE_URL}/og/og-ride-on-watch.png`;

// Search results cut titles near 60-65 characters and descriptions near 160.
export const MAX_TITLE = 65;

export const formatTitle = (title) => {
  if (!title) return DEFAULT_TITLE;
  if (title.includes('AstriOrb')) return title;
  const branded = `${title} | AstriOrb`;
  return branded.length <= MAX_TITLE ? branded : title;
};

// The homepage is https://astriorb.com/ (with the slash), matching the sitemap.
export const absoluteUrl = (path) =>
  path ? `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}` : `${SITE_URL}/`;

// sitemap.xml <lastmod> for pages: the date their content last changed. Bump it
// (or give a page its own `lastmod`) when you change what a page says; Google
// stops trusting lastmod if it moves without real changes. Blog posts use their date.
export const SITE_UPDATED = '2026-12-24';

export const pageMeta = {
  '/products': {
    title: 'Products & Systems Architecture | AstriOrb Digital Ecosystem',
    description:
      'FISCLOK for private personal finance, Ride On Watch for motorcycle riders, plus Tastory, DocCo and Continuum. See what each product does and where it stands.',
    url: '/products',
  },
  '/products/fisclok': {
    title: 'FISCLOK — Private Expense & Budget Tracker for Android',
    description:
      'Free Android app to track spending, loans and budgets. No account and no ads: your data stays on your phone, with optional backup to your own Google Drive.',
    image: FISCLOK_IMAGE,
    url: '/products/fisclok',
    type: 'website',
  },
  '/products/ride-on-watch': {
    title: 'Ride On Watch — Google Maps Directions on Your Watch',
    description:
      "Free Android app for riders, open-source release coming soon. It sends Google Maps' turn-by-turn directions to your smartwatch or fitness band, plus a bike garage and service reminders.",
    image: ROW_IMAGE,
    url: '/products/ride-on-watch',
    type: 'website',
  },
  '/about': {
    title: 'About AstriOrb Pvt. Ltd. | Multi-Product Venture Studio',
    description:
      'AstriOrb Pvt. Ltd. is an independent software company founded in Kerala, India by Mohammed Hashim. Read our founding thesis, our divisions and our milestones.',
    url: '/about',
  },
  '/careers': {
    title: 'Careers & Squad Initiation | AstriOrb Venture Studio',
    description:
      'Engineering, healthtech research and growth roles at AstriOrb Pvt. Ltd. in Kerala, India. Build real software products that real people use every day.',
    url: '/careers',
  },
  '/contact': {
    title: 'Contact AstriOrb | Direct Leadership & Institutional Gateway',
    description:
      'Contact AstriOrb Pvt. Ltd. for FISCLOK or Ride On Watch support, Tastory investment, DocCo clinical partnerships, or to reach the founder directly.',
    url: '/contact',
  },
  '/blog': {
    title: 'Engineering Dispatches & Founder Logs | AstriOrb',
    description:
      'First-hand stories, technical architecture breakdowns, and founder lessons from AstriOrb — building an independent venture studio from Kerala.',
    url: '/blog',
  },
  '/privacy-policy': {
    title: 'Privacy Policy | AstriOrb',
    description:
      'Privacy Policy for AstriOrb Pvt. Ltd.: what information this website collects, how we use and protect it, and the choices and rights you have over it.',
    url: '/privacy-policy',
  },
  '/terms': {
    title: 'Terms of Service | AstriOrb',
    description:
      'Terms of Service for AstriOrb Pvt. Ltd.: the rules for using our website and services, your responsibilities, our liability limits and governing law.',
    url: '/terms',
  },
  '/license': {
    title: 'License Agreement | AstriOrb',
    description:
      'End User License Agreement (EULA) for AstriOrb Pvt. Ltd. software: what the licence lets you do with our apps, what it does not, and how it can end.',
    url: '/license',
  },
  '/gdpr': {
    title: 'GDPR Compliance | AstriOrb',
    description:
      'How AstriOrb Pvt. Ltd. handles personal data under the GDPR: the legal bases we rely on, and your rights to access, correct, export or delete your data.',
    url: '/gdpr',
  },
  '/fisclok/privacy-policy': {
    title: 'Privacy Policy - Fisclok | AstriOrb',
    description:
      'Privacy Policy for Fisclok, a personal finance management app by AstriOrb Private Limited. Your data is stored on your device; optional Google Drive Backup writes a copy to your own Drive.',
    url: '/fisclok/privacy-policy',
    lastmod: '2026-09-10',
  },
  '/fisclok/terms': {
    title: 'Terms of Service - Fisclok | AstriOrb',
    description: 'Terms of Service for Fisclok, a personal finance management app by AstriOrb Private Limited.',
    url: '/fisclok/terms',
    lastmod: '2026-09-10',
  },
};

/** Alternate paths that render the same page; their canonical points at the primary path. */
export const routeAliases = {
  '/privacy': '/privacy-policy',
  '/terms-of-service': '/terms',
};

export const notFoundMeta = {
  title: 'Page Not Found',
  description:
    'This page does not exist on AstriOrb. Go back to the homepage, browse our products, or read the latest posts on the AstriOrb blog.',
  noindex: true,
};

export const blogPostMeta = (post) => ({
  // Long post titles drop the subtitle after the dash so the whole title shows in results.
  title:
    formatTitle(post.title).length <= MAX_TITLE ? post.title : post.title.split(' — ')[0],
  description: post.excerpt,
  url: `/blog/${post.slug}`,
  type: 'article',
  publishedTime: post.date,
  modifiedTime: post.date,
  author: post.author?.name || post.author || 'Mohammed Hashim',
  keywords: post.tags?.join(', '),
});
