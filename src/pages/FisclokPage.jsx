import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowUpRight,
  Bell,
  Briefcase,
  CalendarClock,
  Check,
  Cloud,
  Download,
  FileDown,
  Handshake,
  LayoutGrid,
  LineChart,
  Mail,
  Navigation,
  ReceiptText,
  Server,
  ShoppingCart,
  Smartphone,
  Target,
  Wallet,
  X,
} from 'lucide-react';
import SEO from '../components/SEO';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { pageMeta, SITE_URL } from '../data/routeMeta';
import { products } from '../data/productsData';

const fisclok = products.find((p) => p.id === 'fisclok');

// FISCLOK's own brand purple (#7F5DF0, from the app). As text it is lightened
// on the dark theme and darkened on the light one so it stays readable.
const ink = 'dark:text-[#B6A2FF] text-[#5B3FD0]';
const PURPLE = '#7F5DF0';

/* ───────────────────────────── content ───────────────────────────── */

const features = [
  {
    icon: ReceiptText,
    title: 'Every rupee, in two taps',
    text: 'Add income or an expense with a category, date and note. History searches by category, amount or note and filters by month, with totals for whatever you are looking at.',
  },
  {
    icon: Handshake,
    title: 'Money you lent and borrowed',
    text: 'Track who owes you and whom you owe. Record part repayments and top-ups; a loan moves to Settled on its own once it is paid back, and every step shows up in your balance.',
  },
  {
    icon: Target,
    title: 'A budget that keeps pace',
    text: 'Set one monthly limit. FISCLOK compares your spending with how far into the month you are, projects where you will end up, and tells you a safe amount to spend each day.',
  },
  {
    icon: CalendarClock,
    title: 'Rent, salary and other regulars',
    text: 'Make rules from daily to yearly, at any interval, and pause them when life changes. Due entries wait in a review queue so nothing is added without you seeing it.',
  },
  {
    icon: LineChart,
    title: 'Insights you can read at a glance',
    text: 'Income against expense over a month, three months, six months or all time, your top categories, and a short list of what stands out this period.',
  },
  {
    icon: LayoutGrid,
    title: 'A home-screen widget',
    text: 'See your balance without opening the app, with an option to hide the amounts when other people can see your screen.',
  },
  {
    icon: Bell,
    title: 'One gentle daily reminder',
    text: 'Pick a time and FISCLOK nudges you once a day to log what you spent. Off unless you turn it on.',
  },
  {
    icon: FileDown,
    title: 'Your data, in files you keep',
    text: 'Export to CSV for a spreadsheet or JSON for a full backup, import it again on a new phone, or let FISCLOK back up to your own Google Drive.',
  },
];

const dataPlaces = [
  {
    icon: Smartphone,
    where: 'On your phone',
    state: 'Always',
    tone: 'yes',
    text: 'Transactions, loans, budget, categories, recurring rules and settings live in encrypted storage on the device. This is the only copy unless you make another.',
  },
  {
    icon: Cloud,
    where: 'In your Google Drive',
    state: 'Only if you connect it',
    tone: 'maybe',
    text: 'Backup is off by default. Turn it on and FISCLOK writes one file, fisclok-backup.json, to your own Drive. It can only see files it created, nothing else in your Drive.',
  },
  {
    icon: Server,
    where: 'On AstriOrb servers',
    state: 'Never',
    tone: 'no',
    text: 'There are no FISCLOK accounts and no FISCLOK server. We never see your numbers, and there is nothing of yours for us to lose or sell.',
  },
];

const permissions = [
  { name: 'Internet', use: 'Google Drive backup, if you turn it on, and a small public notice file for in-app announcements.' },
  { name: 'Notifications', use: 'The daily reminder, if you turn it on.' },
  { name: 'Storage', use: 'Saving and opening your export and backup files.' },
];

const notAsked = ['Camera', 'Photos', 'Contacts', 'SMS', 'Location'];

const faqs = [
  {
    q: 'Is FISCLOK free?',
    a: 'Yes. Every feature is free, with no ads and no subscription.',
  },
  {
    q: 'Do I need an account?',
    a: 'No. Open the app and start adding entries. The only sign-in is Google, and only if you choose to back up to your own Drive.',
  },
  {
    q: 'What happens when I change phones?',
    a: 'Restore from your Google Drive backup, or export a JSON file on the old phone and import it on the new one. Uninstalling the app without a backup deletes your data for good, because no other copy exists.',
  },
  {
    q: 'Is my Drive backup encrypted?',
    a: 'It travels to Google over an encrypted connection and sits in your Google account, but the file itself is readable JSON, so anyone who can open your Google account can read it. Keep your Google account secure.',
  },
  {
    q: 'Which currencies does it support?',
    a: 'Indian rupee, US dollar, euro, pound, yen, Australian, Canadian and Singapore dollars, Swiss franc, yuan, UAE dirham and Omani rial. Pick one in settings and the whole app follows it.',
  },
  {
    q: 'Is there an iPhone version?',
    a: 'Not yet. FISCLOK is on Android through Google Play.',
  },
];

/* ───────────────────────────── the phone ─────────────────────────────
   A coded illustration of FISCLOK's dashboard in the app's own colours,
   filled with sample numbers. The balance card flips like the real one. */

/* Sample ledger behind the mock. Totals agree with each other the way the app
   computes them: balance = income - expenses; available = balance + to receive
   - to pay. Amounts are written the app's way: "₹ 48,260.00". */
const inr = (n) => `₹ ${n.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

// Weekly closing balance in thousands, 26 weeks (the app's "last 6 months").
const closes = [
  37.2, 36.1, 38.9, 38.0, 36.5, 39.8, 41.2, 40.1, 39.0, 42.6, 43.1, 41.8, 44.0,
  45.2, 43.9, 42.7, 45.8, 46.4, 44.9, 47.1, 46.0, 48.9, 47.6, 49.3, 47.9, 48.26,
];
const OPENING = 35.85;
const candles = closes.map((close, i) => {
  const open = i === 0 ? OPENING : closes[i - 1];
  const reach = [0.7, 0.4, 0.9][i % 3];
  return { open, close, high: Math.max(open, close) + reach, low: Math.min(open, close) - reach * 0.8 };
});
const average = closes.map((_, i) =>
  i < 3 ? null : closes.slice(i - 3, i + 1).reduce((a, b) => a + b, 0) / 4
);

const BalanceCandles = () => {
  const W = 260;
  const H = 92;
  const lo = Math.min(...candles.map((c) => c.low));
  const hi = Math.max(...candles.map((c) => c.high));
  const y = (v) => 4 + ((hi - v) / (hi - lo)) * (H - 8);
  const slot = W / candles.length;
  const body = slot * 0.62;
  const avgPoints = average
    .map((v, i) => (v === null ? null : `${(i * slot + slot / 2).toFixed(1)},${y(v).toFixed(1)}`))
    .filter(Boolean)
    .join(' ');

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto block" aria-hidden="true">
      {candles.map((c, i) => {
        const x = i * slot + slot / 2;
        const color = c.close >= c.open ? '#22C55E' : '#EF4444';
        const top = y(Math.max(c.open, c.close));
        const h = Math.max(1.5, Math.abs(y(c.open) - y(c.close)));
        return (
          <g key={i}>
            <line x1={x} x2={x} y1={y(c.high)} y2={y(c.low)} stroke={color} strokeWidth="1" />
            <rect x={x - body / 2} y={top} width={body} height={h} rx="1" fill={color} />
          </g>
        );
      })}
      <polyline points={avgPoints} fill="none" stroke="#7F5DF0" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  );
};

const recent = [
  { category: 'Groceries', date: 'Tue, 15 Dec 2026', amount: 1840, income: false, color: '#10B981', Icon: ShoppingCart },
  { category: 'Lent Money', date: 'Mon, 14 Dec 2026', amount: 5000, income: false, color: '#F59E0B', Icon: Wallet },
  { category: 'Transportation', date: 'Sat, 12 Dec 2026', amount: 900, income: false, color: '#3B82F6', Icon: Navigation },
  { category: 'Salary', date: 'Tue, 1 Dec 2026', amount: 60000, income: true, color: '#22C55E', Icon: Briefcase },
];

// The app's own tab-bar glyphs (constants.tsx), redrawn as inline SVG.
const TabGlyph = ({ name, color }) => {
  const p = { stroke: color, strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', fill: 'none' };
  return (
    <svg viewBox="0 0 24 24" className="w-[19px] h-[19px]" aria-hidden="true">
      {name === 'home' && (
        <>
          <path {...p} d="M3 9L12 2L21 9V20a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9Z" />
          <path {...p} d="M9 22V12H15V22" />
        </>
      )}
      {name === 'history' && (
        <>
          <circle {...p} cx="12" cy="12" r="10" />
          <path {...p} d="M12 6V12L16 14" />
        </>
      )}
      {name === 'loans' && (
        <path {...p} d="M12 2V22M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
      )}
      {name === 'profile' && (
        <>
          <path {...p} d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
          <circle {...p} cx="12" cy="7" r="4" />
        </>
      )}
      {name === 'plus' && <path {...p} d="M12 5v14M5 12h14" />}
    </svg>
  );
};

const card = 'rounded-[14px] p-[13px] bg-gradient-to-b from-[#1F2937] to-[#111827] shadow-[0_4px_8px_rgba(0,0,0,0.15)]';
const muted = 'text-[#9CA3AF]';

const PhoneDashboard = () => {
  const [flipped, setFlipped] = useState(false);

  return (
    <figure className="relative mx-auto w-[300px] sm:w-[318px]">
      <div
        className="absolute -inset-10 rounded-[60px] blur-3xl opacity-50 dark:opacity-40 pointer-events-none"
        style={{ background: `radial-gradient(closest-side, ${PURPLE}, transparent)` }}
        aria-hidden="true"
      />
      <div className="relative rounded-[44px] p-[10px] bg-[#0B0F17] shadow-[0_40px_80px_-30px_rgba(17,24,39,0.7)] ring-1 ring-white/10">
        <div className="relative h-[700px] rounded-[35px] overflow-hidden bg-[#111827] text-[#E5E7EB] text-left">
          {/* status bar */}
          <div className="flex items-center justify-between text-[10px] text-white/70 px-6 pt-3" aria-hidden="true">
            <span>9:41</span>
            <span className="w-[72px] h-[18px] rounded-full bg-black" />
            <span>100%</span>
          </div>

          <div className="px-[13px]">
            {/* header: logo + Dashboard, caption under the title */}
            <div className="pt-3 pb-3">
              <div className="flex items-center gap-2">
                <img src="/fisclok/fisclok-logo.webp" alt="" width={26} height={26} className="w-[26px] h-[26px]" />
                <span className="text-[19px] font-bold tracking-[-0.3px] text-[#F9FAFB]">Dashboard</span>
              </div>
              <p className={`text-[11px] mt-[3px] ml-[34px] ${muted}`}>Welcome back, Anjali</p>
            </div>

            <p className="text-[16px] font-bold mb-[13px]">Financial Overview</p>

            {/* flip card: both faces share one grid cell so it takes the taller face's height */}
            <button
              type="button"
              onClick={() => setFlipped((f) => !f)}
              aria-pressed={flipped}
              className="block w-full text-left [perspective:900px] cursor-pointer rounded-[14px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B6A2FF]"
            >
              <div
                className="grid transition-transform duration-700 [transform-style:preserve-3d] motion-reduce:transition-none"
                style={{ transform: flipped ? 'rotateY(180deg)' : 'none' }}
              >
                <div aria-hidden={flipped} className={`${card} [grid-area:1/1] [backface-visibility:hidden] flex flex-col gap-[13px]`}>
                  <div>
                    <p className={`text-[11.5px] ${muted}`}>Current Balance</p>
                    <p className="text-[23px] font-bold text-[#3B82F6] leading-tight">{inr(48260)}</p>
                  </div>
                  <div>
                    <p className={`text-[11.5px] ${muted}`}>Available Balance</p>
                    <p className="text-[23px] font-bold text-[#22C55E] leading-tight">{inr(51260)}</p>
                  </div>
                  <p className={`text-[10px] italic text-center ${muted}`}>Tap to see details →</p>
                </div>
                <div
                  aria-hidden={!flipped}
                  className={`${card} [grid-area:1/1] [backface-visibility:hidden] [transform:rotateY(180deg)] flex flex-col gap-[8px] bg-gradient-to-b from-[#111827] to-[#1F2937]`}
                >
                  <p className="text-[12.5px] font-bold">Breakdown</p>
                  {[
                    ['💰 Total Income', 62000, '#16A34A'],
                    ['💸 Total Expenses', 13740, '#DC2626'],
                    ['📥 To Receive', 5000, '#10B981'],
                    ['📤 To Pay', 2000, '#F59E0B'],
                  ].map(([label, value, color]) => (
                    <div key={label} className="flex items-center justify-between">
                      <span className={`text-[11.5px] ${muted}`}>{label}</span>
                      <span className="text-[13px] font-semibold" style={{ color }}>
                        {inr(value)}
                      </span>
                    </div>
                  ))}
                  <p className={`text-[10px] italic text-center ${muted}`}>← Tap to go back</p>
                </div>
              </div>
            </button>

            {/* Monthly Budget */}
            <div className={`${card} mt-[10px]`}>
              <p className="text-[12.5px] font-bold mb-[6px]">Monthly Budget</p>
              <p className="text-[15px] font-bold mb-[4px]">
                {inr(13740)} / {inr(20000)}
              </p>
              <div className="h-2 rounded-full bg-[#374151]">
                <div className="h-2 rounded-full bg-[#8B5CF6]" style={{ width: '68.7%' }} />
              </div>
            </div>

            {/* Net Balance */}
            <div className={`${card} mt-[20px]`}>
              <div className="flex items-start justify-between mb-2">
                <div>
                  <p className="text-[12.5px] font-bold">Net Balance</p>
                  <p className={`text-[10px] mt-[2px] ${muted}`}>Weekly · last 6 months</p>
                </div>
                <span className="text-[11px] font-semibold text-[#7F5DF0]">See details ›</span>
              </div>
              <div className="flex items-end gap-2 mb-[10px]">
                <span className="text-[20px] font-extrabold tracking-[-0.5px] leading-none">{inr(48260)}</span>
                <span className="text-[11px] font-bold text-[#16A34A]">↗ +₹12.4K (34.6%)</span>
              </div>
              <div className="rounded-[10px] bg-[#0B1220] px-2 pt-[6px] pb-[3px]">
                <BalanceCandles />
              </div>
              <p className="text-[9px] mt-[7px] text-[#8A93A6]">Each candle is one week. Green closed up, red closed down.</p>
            </div>

            {/* Recent Activity */}
            <div className={`${card} mt-[20px]`}>
              <div className="flex items-center justify-between mb-1">
                <p className="text-[12.5px] font-bold">Recent Activity</p>
                <span className="text-[11px] font-semibold text-[#7F5DF0]">See all ›</span>
              </div>
              {recent.map(({ category, date, amount, income, color, Icon }, i) => (
                <div
                  key={category}
                  className={`flex items-center gap-[10px] py-[9px] ${i < recent.length - 1 ? 'border-b border-white/[0.07]' : ''}`}
                >
                  <span className="w-[30px] h-[30px] rounded-[10px] grid place-items-center shrink-0" style={{ background: `${color}26` }}>
                    <Icon size={16} color={color} aria-hidden="true" />
                  </span>
                  <span className="flex-1 min-w-0">
                    <span className="block text-[12px] font-semibold truncate">{category}</span>
                    <span className={`block text-[10px] mt-[1px] ${muted}`}>{date}</span>
                  </span>
                  <span className={`text-[12px] font-bold ${income ? 'text-[#16A34A]' : 'text-[#DC2626]'}`}>
                    {income ? '+' : '−'}
                    {inr(amount)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* floating tab bar with the scrim behind it */}
          <div className="absolute inset-x-0 bottom-0 pt-10 pb-3 px-3 bg-gradient-to-b from-[#111827]/0 via-[#111827]/90 to-[#111827]" aria-hidden="true">
            <div className="h-[52px] rounded-full bg-[#1F2937] border border-white/10 shadow-[0_6px_14px_rgba(0,0,0,0.35)] grid grid-cols-5 items-center">
              {['home', 'history', 'plus', 'loans', 'profile'].map((name) =>
                name === 'plus' ? (
                  <span key={name} className="mx-auto w-[40px] h-[40px] rounded-full bg-[#7F5DF0] grid place-items-center shadow-[0_4px_10px_rgba(127,93,240,0.5)]">
                    <TabGlyph name="plus" color="#FFFFFF" />
                  </span>
                ) : (
                  <span
                    key={name}
                    className={`mx-auto w-[40px] h-[30px] rounded-[10px] grid place-items-center ${name === 'home' ? 'bg-[rgba(127,93,240,0.22)]' : ''}`}
                  >
                    <TabGlyph name={name} color={name === 'home' ? '#7F5DF0' : '#8A93A6'} />
                  </span>
                )
              )}
            </div>
          </div>
        </div>
      </div>
      <figcaption className="mt-4 text-center text-xs dark:text-titanium-400 text-sand-charcoal/60">
        FISCLOK&rsquo;s home screen, shown with sample data. Tap the balance card to flip it.
      </figcaption>
    </figure>
  );
};

/* ───────────────────────────── shared bits ───────────────────────────── */

const PlayButton = ({ className = '' }) => (
  <a
    href={fisclok.playStoreUrl}
    target="_blank"
    rel="noopener noreferrer"
    className={`inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full text-[15px] font-semibold text-white bg-[#7352EA] hover:bg-[#6342DC] shadow-[0_12px_30px_-10px_rgba(127,93,240,0.8)] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7F5DF0] ${className}`}
  >
    <Download size={18} aria-hidden="true" />
    Get it on Google Play
    <ArrowUpRight size={16} className="opacity-70" aria-hidden="true" />
  </a>
);

const toneStyles = {
  yes: 'bg-emerald-500/15 dark:text-emerald-300 text-emerald-800',
  maybe: 'bg-amber-500/15 dark:text-amber-300 text-amber-800',
  no: 'dark:bg-white/10 bg-sand-charcoal/10 dark:text-titanium-200 text-sand-charcoal/80',
};

/* ───────────────────────────── page ───────────────────────────── */

const FisclokPage = () => {
  const pageUrl = `${SITE_URL}${fisclok.pageUrl}`;
  const iconUrl = `${SITE_URL}${fisclok.icon}`;

  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: 'FISCLOK',
      url: pageUrl,
      image: iconUrl,
      operatingSystem: 'Android',
      applicationCategory: 'FinanceApplication',
      softwareVersion: fisclok.version.replace(/^v/, ''),
      isAccessibleForFree: true,
      installUrl: fisclok.playStoreUrl,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
      author: { '@type': 'Organization', name: 'AstriOrb Pvt. Ltd.', url: SITE_URL },
      description: fisclok.shortDescription,
      featureList: fisclok.keyFeatures,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Products', item: `${SITE_URL}/products` },
        { '@type': 'ListItem', position: 3, name: 'FISCLOK', item: pageUrl },
      ],
    },
  ];

  return (
    <>
      <SEO {...pageMeta['/products/fisclok']} schema={schema} />
      <Navbar />

      <main
        id="main-content"
        className="min-h-screen pt-24 sm:pt-28 md:pt-32 pb-24 dark:bg-obsidian bg-sand dark:text-white text-sand-charcoal overflow-hidden relative transition-colors duration-300"
      >
        <div
          className="absolute inset-x-0 top-0 h-[720px] pointer-events-none opacity-60 dark:opacity-40"
          style={{ background: `radial-gradient(60% 60% at 75% 10%, ${PURPLE}40, transparent 70%)` }}
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/products"
            className="inline-flex items-center gap-1.5 text-sm dark:text-titanium-300 text-sand-charcoal/70 hover:underline underline-offset-4 mb-10"
          >
            <ArrowLeft size={14} aria-hidden="true" />
            All products
          </Link>

          {/* Hero */}
          <section className="grid grid-cols-1 lg:grid-cols-[1.15fr_1fr] gap-14 lg:gap-12 items-center mb-28">
            <div>
              <div className="flex items-center gap-3 mb-8">
                <img
                  src={fisclok.icon}
                  alt=""
                  width={56}
                  height={56}
                  className="w-14 h-14 rounded-2xl shadow-lg"
                />
                <div>
                  <p className="text-xl font-bold tracking-tight">FISCLOK</p>
                  <p className="text-sm dark:text-titanium-300 text-sand-charcoal/70">Personal finance for Android</p>
                </div>
              </div>

              <h1 className="text-[40px] sm:text-[56px] lg:text-[64px] font-extrabold tracking-[-0.03em] leading-[1.02] max-w-[14ch]">
                Your money, kept on your phone.
              </h1>
              <p className="mt-6 text-lg leading-relaxed dark:text-titanium-200 text-sand-charcoal/80 max-w-[52ch]">
                Track spending, loans, budgets and regular payments in one calm app. No account, no ads, no
                server: everything you enter stays on your device unless you choose to back it up to your own
                Google Drive.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                <PlayButton />
                <Link
                  to={fisclok.privacyUrl}
                  className="text-[15px] font-medium underline underline-offset-4 decoration-2 decoration-[#7F5DF0]/60 hover:decoration-[#7F5DF0]"
                >
                  Read the privacy policy
                </Link>
              </div>

              <dl className="mt-10 grid grid-cols-3 max-w-md border-t dark:border-white/10 border-sand-border">
                {[
                  ['Price', 'Free'],
                  ['Version', fisclok.version],
                  ['Ads', 'None'],
                ].map(([k, v]) => (
                  <div key={k} className="pt-4">
                    <dt className="text-xs dark:text-titanium-400 text-sand-charcoal/60">{k}</dt>
                    <dd className="mt-1 text-lg font-semibold">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <PhoneDashboard />
          </section>

          {/* Where your data lives */}
          <section className="mb-28" aria-labelledby="data-heading">
            <div className="max-w-2xl mb-10">
              <p className={`text-sm font-semibold ${ink}`}>Privacy</p>
              <h2 id="data-heading" className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight">
                Where your data lives
              </h2>
              <p className="mt-4 text-base leading-relaxed dark:text-titanium-300 text-sand-charcoal/75">
                Most finance apps start by asking you to sign up. FISCLOK starts on your phone and stays there.
                Here is every place your numbers can exist.
              </p>
            </div>

            <div className="grid md:grid-cols-3 rounded-3xl overflow-hidden border dark:border-white/10 border-sand-border dark:bg-white/[0.02] bg-white/60 md:divide-x divide-y md:divide-y-0 dark:divide-white/10 divide-sand-border">
              {dataPlaces.map(({ icon: Icon, where, state, tone, text }) => (
                <div key={where} className="p-7 sm:p-8">
                  <Icon className={`w-6 h-6 ${ink}`} aria-hidden="true" />
                  <h3 className="mt-5 text-lg font-semibold">{where}</h3>
                  <span className={`mt-2 inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${toneStyles[tone]}`}>
                    {state}
                  </span>
                  <p className="mt-4 text-[15px] leading-relaxed dark:text-titanium-300 text-sand-charcoal/75">{text}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Features */}
          <section className="mb-28" aria-labelledby="features-heading">
            <div className="max-w-2xl mb-12">
              <p className={`text-sm font-semibold ${ink}`}>What it does</p>
              <h2 id="features-heading" className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight">
                Everything a personal ledger needs, nothing it doesn&rsquo;t
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 gap-x-14">
              {features.map(({ icon: Icon, title, text }) => (
                <div key={title} className="flex gap-5 py-7 border-t dark:border-white/10 border-sand-border">
                  <span
                    className="w-11 h-11 shrink-0 grid place-items-center rounded-xl"
                    style={{ background: `${PURPLE}1f` }}
                    aria-hidden="true"
                  >
                    <Icon className={`w-5 h-5 ${ink}`} />
                  </span>
                  <div>
                    <h3 className="text-[17px] font-semibold">{title}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed dark:text-titanium-300 text-sand-charcoal/75">{text}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Permissions */}
          <section className="mb-28 grid lg:grid-cols-[1fr_1.4fr] gap-10 lg:gap-16" aria-labelledby="perm-heading">
            <div>
              <p className={`text-sm font-semibold ${ink}`}>Permissions</p>
              <h2 id="perm-heading" className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight">
                Three permissions, each for one job
              </h2>
              <p className="mt-4 text-base leading-relaxed dark:text-titanium-300 text-sand-charcoal/75">
                Profile pictures come from a set of built-in avatars, so FISCLOK never needs your camera or
                photo library.
              </p>
              <ul className="mt-6 flex flex-wrap gap-2" aria-label="Permissions FISCLOK never asks for">
                {notAsked.map((p) => (
                  <li
                    key={p}
                    className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm dark:bg-white/5 bg-sand-charcoal/5 dark:text-titanium-300 text-sand-charcoal/70"
                  >
                    <X size={13} aria-hidden="true" />
                    <span>
                      <span className="sr-only">Never asks for </span>
                      {p}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <ul className="border-t dark:border-white/10 border-sand-border">
              {permissions.map(({ name, use }) => (
                <li
                  key={name}
                  className="grid sm:grid-cols-[160px_1fr] gap-1 sm:gap-6 py-5 border-b dark:border-white/10 border-sand-border"
                >
                  <span className="flex items-center gap-2 font-semibold">
                    <Check size={16} className={ink} aria-hidden="true" />
                    {name}
                  </span>
                  <span className="text-[15px] leading-relaxed dark:text-titanium-300 text-sand-charcoal/75">{use}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* FAQ */}
          <section className="mb-28 max-w-3xl" aria-labelledby="faq-heading">
            <h2 id="faq-heading" className="text-3xl sm:text-4xl font-bold tracking-tight mb-8">
              Questions people ask
            </h2>
            <div className="border-t dark:border-white/10 border-sand-border">
              {faqs.map(({ q, a }) => (
                <details key={q} className="group border-b dark:border-white/10 border-sand-border">
                  <summary className="flex items-center justify-between gap-6 py-5 cursor-pointer list-none text-[17px] font-semibold [&::-webkit-details-marker]:hidden">
                    {q}
                    <span
                      className="w-7 h-7 shrink-0 grid place-items-center rounded-full dark:bg-white/5 bg-sand-charcoal/5 text-lg leading-none transition-transform group-open:rotate-45"
                      aria-hidden="true"
                    >
                      +
                    </span>
                  </summary>
                  <p className="pb-6 -mt-1 text-[15px] leading-relaxed dark:text-titanium-300 text-sand-charcoal/75 max-w-[64ch]">
                    {a}
                  </p>
                </details>
              ))}
            </div>
          </section>

          {/* Download */}
          <section
            className="relative rounded-[32px] overflow-hidden px-6 sm:px-12 py-14 sm:py-16 text-white"
            style={{ background: `linear-gradient(135deg, #1B1440 0%, #111827 55%, #0B0F17 100%)` }}
            aria-labelledby="get-heading"
          >
            <div
              className="absolute -right-24 -top-24 w-[420px] h-[420px] rounded-full blur-3xl opacity-50 pointer-events-none"
              style={{ background: PURPLE }}
              aria-hidden="true"
            />
            <div className="relative grid md:grid-cols-[auto_1fr] gap-8 items-center">
              <img src={fisclok.icon} alt="" width={96} height={96} className="w-20 h-20 sm:w-24 sm:h-24 rounded-3xl shadow-2xl" />
              <div>
                <h2 id="get-heading" className="text-3xl sm:text-4xl font-bold tracking-tight">
                  Start your ledger today
                </h2>
                <p className="mt-3 text-base text-white/75 max-w-[56ch]">
                  Free on Google Play. Open it, add your first entry, and you are done. Nothing to sign up for.
                </p>
                <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
                  <PlayButton />
                  <a
                    href="mailto:officialfisclok@gmail.com"
                    className="inline-flex items-center gap-2 text-[15px] text-white/85 hover:text-white underline underline-offset-4 decoration-white/30"
                  >
                    <Mail size={16} aria-hidden="true" />
                    officialfisclok@gmail.com
                  </a>
                </div>
              </div>
            </div>
          </section>

          <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-sm dark:text-titanium-400 text-sand-charcoal/75">
            <p className="max-w-[70ch]">
              <Wallet size={14} className="inline -mt-0.5 mr-1.5" aria-hidden="true" />
              FISCLOK helps you track and organise your money. It is not financial, tax or legal advice.
            </p>
            <div className="flex gap-5">
              <Link to={fisclok.privacyUrl} className="hover:underline underline-offset-4">
                Privacy policy
              </Link>
              <Link to={fisclok.termsUrl} className="hover:underline underline-offset-4">
                Terms of service
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
};

export default FisclokPage;
