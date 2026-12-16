/**
 * Per-route fallback content for crawlers that do not run JavaScript.
 *
 * Many AI answer engines (GPTBot, ClaudeBot, PerplexityBot, CCBot) read the raw
 * HTML only. Without this, every URL showed them the homepage summary that lives
 * in index.html's <noscript>. Here each route gets its own heading, text and
 * internal links, built from the same data files the React pages render, so the
 * two cannot drift apart.
 *
 * The markup goes inside <noscript>: people with JavaScript never see it, and the
 * React app renders the page as before.
 */
import { products } from '../src/data/productsData.js';
import { blogPosts } from '../src/data/blogPosts.js';
import { jobRoles } from '../src/data/careersData.js';
import { SITE_URL } from '../src/data/routeMeta.js';

export const esc = (value) =>
  String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

const p = (text) => `<p>${esc(text)}</p>`;
const h2 = (text) => `<h2>${esc(text)}</h2>`;
const ul = (items) => `<ul>${items.map((item) => `<li>${item}</li>`).join('')}</ul>`;
const a = (href, text) => `<a href="${esc(href)}">${esc(text)}</a>`;

const productLink = (product) => product.pageUrl || `/products?id=${product.id}`;

const siteNav = () =>
  `<nav aria-label="Site">${ul([
    a('/', 'Home'),
    a('/products', 'Products'),
    a('/products/fisclok', 'FISCLOK'),
    a('/products/ride-on-watch', 'Ride On Watch'),
    a('/about', 'About'),
    a('/blog', 'Blog'),
    a('/careers', 'Careers'),
    a('/contact', 'Contact'),
  ])}</nav>`;

const productSection = (product) =>
  [
    p(product.shortDescription),
    h2('The problem'),
    p(product.problemStatement),
    h2('How it solves it'),
    p(product.solutionOverview),
    h2('Features'),
    ul(product.keyFeatures.map(esc)),
    h2('Built with'),
    p(product.techStack.join(', ')),
    product.roadmapNote ? `${h2('Status')}${p(product.roadmapNote)}` : '',
  ].join('');

const bodies = {
  '/products': () =>
    [
      h2('Our products'),
      ul(
        products.map(
          (product) =>
            `${a(productLink(product), product.name)}: ${esc(product.tagline)}. ${esc(product.shortDescription)}`,
        ),
      ),
    ].join(''),

  '/products/fisclok': () => {
    const fisclok = products.find((product) => product.id === 'fisclok');
    return [
      productSection(fisclok),
      h2('Download'),
      p('FISCLOK is free on Google Play for Android.'),
      ul([
        a(fisclok.playStoreUrl, 'Get FISCLOK on Google Play'),
        a(fisclok.privacyUrl, 'FISCLOK privacy policy'),
        a(fisclok.termsUrl, 'FISCLOK terms of service'),
      ]),
      p('FISCLOK helps you track and organise your money. It is not financial, tax or legal advice.'),
    ].join('');
  },

  '/products/ride-on-watch': () => {
    const row = products.find((product) => product.id === 'row');
    return [
      productSection(row),
      h2('Availability'),
      p('Android 7.0 and up. Free and open source; the GitHub repository and APK are coming soon.'),
      p("Ride safely. Don't operate your phone or watch while riding, and obey local laws. The road and its signs always come first."),
      p('Google Maps is a trademark of Google LLC. Ride On Watch is an independent project, not affiliated with Google.'),
    ].join('');
  },

  '/blog': () =>
    ul(
      blogPosts.map(
        (post) => `${a(`/blog/${post.slug}`, post.title)} (${esc(post.date)}): ${esc(post.excerpt)}`,
      ),
    ),

  '/careers': () =>
    [
      h2('Open roles'),
      ul(
        jobRoles.map(
          (role) =>
            `<strong>${esc(role.title)}</strong> (${esc(role.department)}, ${esc(role.location)}, ${esc(role.type)}): ${esc(role.description)}`,
        ),
      ),
      p('To apply, email hashim@astriorb.com with your work: repositories, apps or projects you have shipped.'),
    ].join(''),

  '/contact': () =>
    ul([
      `General and product support: ${a('mailto:support@astriorb.com', 'support@astriorb.com')}`,
      `Founder: ${a('mailto:hashim@astriorb.com', 'hashim@astriorb.com')}`,
      `FISCLOK support: ${a('mailto:officialfisclok@gmail.com', 'officialfisclok@gmail.com')}`,
      `LinkedIn: ${a('https://linkedin.com/company/astriorb', 'AstriOrb on LinkedIn')}`,
    ]),
};

const blogBody = (post) =>
  [
    `<p><time datetime="${esc(post.date)}">${esc(post.date)}</time></p>`,
    ...post.content.map((block) => (block.type === 'heading' ? h2(block.text) : p(block.text))),
    p(`${a('/blog', 'More posts from AstriOrb')}`),
  ].join('');

/**
 * @param {string} path  route path, e.g. "/products/fisclok" or "/blog/<slug>"
 * @param {{ title: string, description: string }} meta  the route's metadata
 * @returns {string} the inner HTML for <noscript>
 */
export const staticBody = (path, meta) => {
  const heading = String(meta.title).split(' | ')[0];
  const post = path.startsWith('/blog/') ? blogPosts.find((item) => `/blog/${item.slug}` === path) : null;
  const main = post ? blogBody(post) : bodies[path]?.() ?? '';

  return `
    <div style="max-width:860px;margin:0 auto;padding:2.5rem 1.5rem;font-family:Inter,sans-serif;color:#0f172a;background:#ffffff;line-height:1.6;">
      ${siteNav()}
      <main>
        <article>
          <h1>${esc(heading)}</h1>
          ${p(meta.description)}
          ${main}
        </article>
      </main>
      <footer>
        ${ul([
          a('/privacy-policy', 'Privacy policy'),
          a('/terms', 'Terms of service'),
          a('/license', 'License agreement'),
          a('/gdpr', 'GDPR compliance'),
          a('/fisclok/privacy-policy/', 'FISCLOK privacy policy'),
          a('/fisclok/terms/', 'FISCLOK terms'),
        ])}
        <p>AstriOrb Pvt. Ltd., Kerala, India. ${a(`${SITE_URL}/`, 'astriorb.com')}</p>
      </footer>
    </div>
  `;
};
