/**
 * Post-build step: write a static HTML file for every client-side route.
 *
 * Why: the site is hosted on GitHub Pages, which has no SPA fallback. Without a
 * real file, /about or /blog/<slug> answer with HTTP 404 (404.html), and crawlers
 * that don't run JavaScript only ever see the homepage's <title> and description.
 *
 * What it does: copies dist/index.html to dist/<route>.html (GitHub Pages serves
 * /about from about.html with HTTP 200), rewriting the head tags that
 * react-helmet-async manages (data-rh="true") with that route's metadata from
 * src/data/routeMeta.js. The React app still boots and renders as before; Helmet
 * takes over those tags on the client.
 *
 * It also writes dist/404.html as the app itself (noindex), so unknown URLs render
 * the NotFound page directly instead of redirecting through /?/.
 *
 * Finally, it writes dist/sitemap.xml from the same data and fails the build if
 * any URL in it has no file.
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  pageMeta,
  routeAliases,
  notFoundMeta,
  blogPostMeta,
  formatTitle,
  absoluteUrl,
  DEFAULT_DESCRIPTION,
  DEFAULT_IMAGE,
  SITE_UPDATED,
  SITE_URL,
} from '../src/data/routeMeta.js';
import { blogPosts } from '../src/data/blogPosts.js';
import { staticBody } from './staticBody.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const template = readFileSync(join(dist, 'index.html'), 'utf8');

const escapeHtml = (value) =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

/** Replace one data-rh tag (which may span lines); throw if it is missing so drift is caught. */
const replaceTag = (html, pattern, replacement, label) => {
  if (!pattern.test(html)) throw new Error(`prerender: could not find ${label} in dist/index.html`);
  return html.replace(pattern, replacement);
};

const metaPattern = (attr, key) =>
  new RegExp(`<meta data-rh="true" ${attr}="${key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"[\\s\\S]*?/>`);

// JSON-LD blocks in index.html that describe the homepage only. Left on every
// route they told Google that /about has the homepage's breadcrumb and FAQ.
const HOME_ONLY_SCHEMA = new Set(['BreadcrumbList', 'FAQPage', 'WebPage', 'SoftwareApplication']);

const stripHomeOnlySchema = (html) => {
  let removed = 0;
  const out = html.replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>\s*/g, (block, json) => {
    const types = [].concat(JSON.parse(json)).map((item) => item['@type']);
    if (types.every((type) => HOME_ONLY_SCHEMA.has(type))) {
      removed += 1;
      return '';
    }
    return block;
  });
  if (removed === 0) throw new Error('prerender: found no homepage-only JSON-LD to strip; check index.html');
  return out;
};

const renderPage = (meta, { canonicalPath, path } = {}) => {
  const title = escapeHtml(formatTitle(meta.title));
  const description = escapeHtml(meta.description || DEFAULT_DESCRIPTION);
  const url = escapeHtml(absoluteUrl(canonicalPath ?? meta.url));
  const robots = meta.noindex
    ? 'noindex, follow'
    : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

  let html = template;
  const set = (attr, key, content) => {
    html = replaceTag(
      html,
      metaPattern(attr, key),
      `<meta data-rh="true" ${attr}="${key}" content="${content}" />`,
      `${attr}="${key}"`,
    );
  };

  html = replaceTag(html, /<title data-rh="true">[\s\S]*?<\/title>/, `<title data-rh="true">${title}</title>`, '<title>');
  set('name', 'description', description);
  set('name', 'robots', robots);
  set('property', 'og:title', title);
  set('property', 'og:description', description);
  set('property', 'og:type', meta.type || 'website');
  set('property', 'og:url', url);
  set('property', 'og:image', escapeHtml(meta.image || DEFAULT_IMAGE));
  set('property', 'og:image:alt', title);
  set('name', 'twitter:title', title);
  set('name', 'twitter:description', description);
  set('name', 'twitter:image', escapeHtml(meta.image || DEFAULT_IMAGE));
  set('name', 'twitter:image:alt', title);
  if (meta.keywords) set('name', 'keywords', escapeHtml(meta.keywords));

  html = replaceTag(
    html,
    /<link data-rh="true" rel="canonical"[\s\S]*?\/>/,
    meta.noindex ? '' : `<link data-rh="true" rel="canonical" href="${url}" />`,
    'canonical link',
  );

  if (meta.type === 'article') {
    const extra = [
      meta.publishedTime && `<meta data-rh="true" property="article:published_time" content="${escapeHtml(meta.publishedTime)}" />`,
      meta.modifiedTime && `<meta data-rh="true" property="article:modified_time" content="${escapeHtml(meta.modifiedTime)}" />`,
      meta.author && `<meta data-rh="true" property="article:author" content="${escapeHtml(meta.author)}" />`,
    ].filter(Boolean);
    html = html.replace('</head>', `  ${extra.join('\n  ')}\n</head>`);
  }

  if (path) {
    html = stripHomeOnlySchema(html);
    html = replaceTag(
      html,
      /<noscript>\s*<div style="max-width:860px[\s\S]*?<\/noscript>/,
      `<noscript>${staticBody(path, { title: formatTitle(meta.title), description: meta.description || DEFAULT_DESCRIPTION })}</noscript>`,
      'homepage <noscript> block',
    );
  }

  return html;
};

const written = new Set();
const writePage = (relativeFile, html) => {
  const target = join(dist, relativeFile);
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, html);
  written.add(relativeFile.replace(/\\/g, '/'));
};

/** /about -> about.html. If a folder of the same name is also needed (/blog has /blog/<slug>), add blog/index.html too. */
const writeRoute = (path, html, { alsoIndex = false } = {}) => {
  const clean = path.replace(/^\/|\/$/g, '');
  writePage(`${clean}.html`, html);
  if (alsoIndex) writePage(`${clean}/index.html`, html);
};

// Routes that already ship as hand-written static HTML in public/ (the FISCLOK legal
// pages linked from the Android app and the Play listing). Never overwrite them.
const staticOwned = Object.keys(pageMeta).filter((path) => existsSync(join(dist, path, 'index.html')));

// A route that also has child routes (/blog -> /blog/<slug>, /products -> /products/ride-on-watch)
// shares its name with a folder, so it gets <name>/index.html as well as <name>.html.
const allPaths = [...Object.keys(pageMeta), ...blogPosts.map((post) => `/blog/${post.slug}`)];
const hasChildren = (path) => allPaths.some((other) => other.startsWith(`${path}/`));

for (const [path, meta] of Object.entries(pageMeta)) {
  if (staticOwned.includes(path)) continue;
  writeRoute(path, renderPage(meta, { path }), { alsoIndex: hasChildren(path) });
}

for (const [alias, primary] of Object.entries(routeAliases)) {
  writeRoute(alias, renderPage(pageMeta[primary], { canonicalPath: primary, path: primary }));
}

for (const post of blogPosts) {
  const meta = blogPostMeta(post);
  writeRoute(meta.url, renderPage(meta, { path: meta.url }));
}

writePage('404.html', renderPage(notFoundMeta, { path: '/404' }));

// sitemap.xml, generated from the same data as the pages, so a new page or blog
// post is listed automatically. Static pages in public/ keep their trailing slash,
// matching their canonical tags. Aliases and noindex pages are left out.
const sitemapEntries = [
  { path: '/', lastmod: SITE_UPDATED },
  ...Object.entries(pageMeta)
    .filter(([, meta]) => !meta.noindex)
    .map(([path, meta]) => ({
      path: staticOwned.includes(path) ? `${path}/` : path,
      lastmod: meta.lastmod || SITE_UPDATED,
    })),
  ...blogPosts.map((post) => ({ path: `/blog/${post.slug}`, lastmod: post.updated || post.date })),
];

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapEntries
  .map(({ path, lastmod }) => `  <url>\n    <loc>${SITE_URL}${path}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </url>`)
  .join('\n')}
</urlset>
`;
writeFileSync(join(dist, 'sitemap.xml'), sitemapXml);

// Guard: every sitemap URL must resolve to a file GitHub Pages will serve with 200.
const missing = sitemapEntries
  .map(({ path }) => path)
  .filter((path) => {
    if (path === '/') return false;
    const clean = path.replace(/^\/|\/$/g, '');
    return !existsSync(join(dist, `${clean}.html`)) && !existsSync(join(dist, clean, 'index.html'));
  });

if (missing.length) {
  console.error(`prerender: sitemap URLs with no HTML file (they would 404 on GitHub Pages):\n  ${missing.join('\n  ')}`);
  process.exit(1);
}

console.log(`prerender: wrote ${written.size} files and a sitemap of ${sitemapEntries.length} URLs (skipped static: ${staticOwned.join(', ') || 'none'})`);
