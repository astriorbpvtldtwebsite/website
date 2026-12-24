import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  BellRing,
  Bike,
  Code2,
  Download,
  Gauge,
  Github,
  Lock,
  MapPinned,
  ShieldCheck,
  Smartphone,
  Timer,
  Watch,
  Wrench,
} from 'lucide-react';
import SEO from '../components/SEO';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import SpotlightCard from '../components/SpotlightCard';
import { pageMeta, SITE_URL } from '../data/routeMeta';
import { products } from '../data/productsData';

const row = products.find((p) => p.id === 'row');
const IMG = '/ride-on-watch';

// ROW's own brand accent (neon lime) on dark; a darker lime keeps text readable on the light theme.
const accentText = 'dark:text-[#C3F400] text-lime-800';

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.5 },
};

const watchFeatures = [
  {
    icon: Smartphone,
    title: 'Navigate in Google Maps as usual',
    text: 'ROW works in the background. You never need to open it before a ride.',
  },
  {
    icon: BellRing,
    title: 'Short alerts any watch can show',
    text: 'Plain-text alerts, readable at a glance on even the cheapest band. No emoji, no long messages.',
  },
  {
    icon: Timer,
    title: 'Smart timing',
    text: "The \"turn coming\" and \"turn now\" alerts are timed to your speed and to your watch's own delay, so they arrive at the right moment, not too late.",
  },
  {
    icon: MapPinned,
    title: "Cues Google doesn't give on the wrist",
    text: 'Keep straight past side roads, flyover and service-road cues, a reminder on long straights, and a repeat while you wait at a signal.',
  },
  {
    icon: Gauge,
    title: 'Distance keeps counting down',
    text: "Between Google's updates, ROW keeps the distance to the turn current using GPS.",
  },
  {
    icon: ShieldCheck,
    title: 'No Google API, no extra battery',
    text: 'ROW reuses the GPS fixes Google Maps already requests.',
  },
];

const alertExamples = [
  { text: '-> RIGHT 200M', when: 'Turn coming' },
  { text: '-> RIGHT NOW', when: 'Turn now' },
  { text: '^ KEEP STRAIGHT · PAST 2 SIDE ROADS', when: 'Before side roads' },
  { text: 'TAKE FLYOVER', when: 'At a fork' },
  { text: 'TAKE SERVICE ROAD', when: 'At a fork' },
  { text: 'REROUTING...', when: 'Google reroutes' },
  { text: 'ARRIVED', when: 'At the destination' },
];

const steps = [
  { n: '01', title: 'Google Maps navigates', text: 'on your phone, as normal.' },
  {
    n: '02',
    title: 'ROW reads the notification',
    text: "including Google's turn-arrow picture. Google's text has no direction in it, so ROW recognises the arrow image itself.",
  },
  {
    n: '03',
    title: 'ROW decides what to say and when',
    text: 'using your speed, GPS and the road ahead from OpenStreetMap.',
  },
  { n: '04', title: 'Your watch buzzes', text: "ROW posts a short alert and your watch's companion app shows it on the wrist." },
];

const garageFeatures = [
  {
    icon: Bike,
    title: 'Your bike in interactive 3D',
    text: 'Drag to turn it, pinch to zoom. ROW ships its own original retro classic, and you can load a 3D model of your own bike (.glb) and place the maintenance points on it yourself.',
  },
  {
    icon: Wrench,
    title: 'Tappable maintenance points',
    text: 'Chain, engine oil, tyres, brakes and air filter. Each shows green (good), amber (due soon) or red (overdue). Tap one: the camera swings to the part and shows when it was last done, when it is due, and LOG SERVICE.',
  },
  {
    icon: Gauge,
    title: 'An odometer that stays right',
    text: "Type in the bike's reading once; ROW adds the kilometres you ride, with corrections and undo.",
  },
  {
    icon: Timer,
    title: 'RIDE button',
    text: 'Counts kilometres with GPS in the background (screen off is fine), with a STOP button in the notification and a summary after the ride. Rides navigated with Google Maps are counted automatically too.',
  },
];

const gallery = [
  { file: 'part-card-chain.webp', alt: 'Chain card in Ride On Watch: 60 km overdue, with LOG SERVICE', caption: 'Part card' },
  { file: 'maintenance.webp', alt: 'Ride On Watch maintenance list: one part overdue, one due soon, the rest good', caption: 'Maintenance' },
  { file: 'ride-live.webp', alt: 'Ride On Watch live ride card with distance, speed and STOP', caption: 'RIDE (live)' },
  { file: 'ride-summary.webp', alt: 'Ride On Watch ride summary: distance, time, average and top speed', caption: 'Ride summary' },
  { file: 'stats-riding.webp', alt: 'Ride On Watch STATS screen during a ride', caption: 'STATS' },
  { file: 'bike-3d-model.webp', alt: 'Ride On Watch screen for loading your own bike 3D model', caption: 'Your own bike' },
  { file: 'garage-civilian.webp', alt: 'Ride On Watch garage in the light theme', caption: 'Light theme' },
  { file: 'settings-mirror.webp', alt: 'Ride On Watch settings for the Google Maps mirror and smartwatch', caption: 'Mirror settings' },
];

const watches = [
  'Mi Band / Xiaomi',
  'Amazfit / Zepp',
  'Noise',
  'Fire-Boltt',
  'boAt',
  'Wear OS watches',
  'Galaxy watches',
  'and others',
];

const builtWith = [
  'Flutter / Dart app for Android, with native Kotlin for the notification listener and background location',
  'A headless Flutter engine runs the direction logic in the background, even when the app is closed',
  "Custom image recognition of Google Maps' arrow pictures, matched against ROW's own arrow drawings",
  'Real-time guidance engine: speed-based alert timing, GPS dead-reckoning between updates, junction detection from OpenStreetMap',
  "Interactive 3D with model-viewer, served from inside the app so it works offline; the built-in bike was generated entirely from code",
  'Background GPS ride tracker that filters bad fixes, running as an Android foreground service',
  'Over 590 automated tests; the direction engine is locked by checksums so it cannot break by accident',
];

const SectionLabel = ({ children }) => (
  <span className={`text-xs font-mono uppercase tracking-widest font-bold ${accentText}`}>{children}</span>
);

const Phone = ({ file, alt, className = '', eager = false }) => (
  <div
    className={`rounded-[1.75rem] p-1.5 dark:bg-titanium-800 bg-sand-charcoal shadow-2xl border dark:border-white/10 border-sand-charcoal/20 ${className}`}
  >
    <img
      src={`${IMG}/${file}`}
      alt={alt}
      width={720}
      height={1607}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      className="w-full h-auto rounded-[1.4rem] block"
    />
  </div>
);

const ComingSoonButton = ({ icon: Icon, label }) => (
  <span
    aria-disabled="true"
    title="Coming soon"
    className="px-5 py-3 rounded-xl text-xs font-mono font-semibold dark:bg-titanium-800/70 bg-white/70 border dark:border-white/10 border-sand-border dark:text-titanium-300 text-sand-charcoal/70 flex items-center gap-2 cursor-not-allowed select-none"
  >
    <Icon size={15} />
    <span>{label}</span>
    <span className="text-[10px] px-1.5 py-0.5 rounded dark:bg-titanium-700 bg-sand-border/70 uppercase tracking-wider">
      Coming soon
    </span>
  </span>
);

const DownloadButtons = () => (
  <div className="flex flex-wrap items-center gap-3">
    {row.githubUrl ? (
      <a
        href={row.githubUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="px-5 py-3 rounded-xl text-xs font-mono font-bold bg-[#C3F400] text-[#131313] hover:brightness-95 transition flex items-center gap-2 shadow-lg shadow-lime-500/20"
      >
        <Github size={15} />
        <span>Get it on GitHub</span>
      </a>
    ) : (
      <ComingSoonButton icon={Github} label="Get it on GitHub" />
    )}
    {row.apkUrl ? (
      <a
        href={row.apkUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="px-5 py-3 rounded-xl text-xs font-mono font-semibold dark:bg-titanium-800 bg-white border dark:border-white/10 border-sand-border dark:text-white text-sand-charcoal hover:border-lime-500 transition flex items-center gap-2"
      >
        <Download size={15} />
        <span>Download APK</span>
      </a>
    ) : (
      <ComingSoonButton icon={Download} label="Download APK" />
    )}
  </div>
);

const RideOnWatchPage = () => {
  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: 'Ride On Watch',
      alternateName: 'ROW',
      url: `${SITE_URL}${row.pageUrl}`,
      image: `${SITE_URL}${IMG}/garage-tactical.webp`,
      screenshot: [`${SITE_URL}${IMG}/garage-tactical.webp`, `${SITE_URL}${IMG}/watch-alerts.webp`],
      operatingSystem: 'Android 7.0 and up',
      applicationCategory: 'TravelApplication',
      softwareVersion: '1.0.0',
      isAccessibleForFree: true,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
      author: { '@type': 'Organization', name: 'AstriOrb Pvt. Ltd.', url: SITE_URL },
      description: row.shortDescription,
      featureList: row.keyFeatures,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Products', item: `${SITE_URL}/products` },
        { '@type': 'ListItem', position: 3, name: 'Ride On Watch', item: `${SITE_URL}${row.pageUrl}` },
      ],
    },
  ];

  return (
    <>
      <SEO {...pageMeta['/products/ride-on-watch']} schema={schema} />
      <Navbar />

      <main
        id="main-content"
        className="min-h-screen pt-24 sm:pt-28 md:pt-32 pb-20 dark:bg-obsidian bg-sand dark:text-white text-sand-charcoal overflow-hidden relative transition-colors duration-300"
      >
        <div className="absolute inset-0 bg-tech-grid opacity-20 pointer-events-none" />

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/products"
            className="inline-flex items-center gap-1.5 text-xs font-mono dark:text-titanium-300 text-sand-charcoal/70 hover:text-citron transition-colors mb-8"
          >
            <ArrowLeft size={13} />
            <span>All products</span>
          </Link>

          {/* 1. Hero */}
          <section className="grid grid-cols-1 lg:grid-cols-[1.25fr_1fr] gap-10 lg:gap-16 items-center mb-24">
            <div>
              <img
                src={`${IMG}/row_logo_dark.webp`}
                alt="Ride On Watch"
                width={600}
                height={225}
                className="w-56 sm:w-64 h-auto mb-6 hidden dark:block"
              />
              <img
                src={`${IMG}/row_logo_light.webp`}
                alt="Ride On Watch"
                width={600}
                height={225}
                className="w-56 sm:w-64 h-auto mb-6 dark:hidden"
              />
              <div className="flex flex-wrap gap-2 mb-5 text-[11px] font-mono">
                <span className="px-2.5 py-1 rounded-full bg-lime-500/15 border border-lime-500/30 dark:text-lime-300 text-lime-800 font-semibold">
                  v1.0.0 · Release coming soon
                </span>
                <span className="px-2.5 py-1 rounded-full dark:bg-titanium-800 bg-white border dark:border-white/10 border-sand-border dark:text-titanium-200 text-sand-charcoal/80">
                  Android 7.0+
                </span>
                <span className="px-2.5 py-1 rounded-full dark:bg-titanium-800 bg-white border dark:border-white/10 border-sand-border dark:text-titanium-200 text-sand-charcoal/80">
                  No account · No ads · No tracking
                </span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight mb-4">
                Google Maps turn-by-turn on your smartwatch,{' '}
                <span className={accentText}>plus a 3D garage for your motorcycle.</span>
              </h1>
              <p className="text-base sm:text-lg dark:text-titanium-300 text-sand-charcoal/80 leading-relaxed mb-8 max-w-xl">
                Keep your eyes on the road. Ride On Watch sends Google Maps' directions to any smartwatch or budget
                fitness band as short, clear alerts, so your wrist buzzes before every turn and the phone stays in
                your pocket.
              </p>
              <DownloadButtons />
              <p className="text-xs dark:text-titanium-400 text-sand-charcoal/60 mt-4 font-mono">
                Designed and developed by AstriOrb. Works with Google Maps. Source code and APK coming soon on GitHub.
              </p>
            </div>
            <div className="flex justify-center">
              <Phone
                file="garage-tactical.webp"
                alt="Ride On Watch garage: the retro classic bike in 3D with maintenance points, odometer and the RIDE button"
                className="w-64 sm:w-72"
                eager
              />
            </div>
          </section>

          {/* 2. The problem */}
          <motion.section {...fadeUp} className="max-w-3xl mx-auto text-center mb-24">
            <SectionLabel>The problem</SectionLabel>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight mt-2 mb-4">
              Your phone can't guide you from your pocket.
            </h2>
            <p className="text-sm sm:text-base dark:text-titanium-300 text-sand-charcoal/80 leading-relaxed">
              {row.problemStatement}
            </p>
          </motion.section>

          {/* 3. Directions on your watch */}
          <motion.section {...fadeUp} className="mb-24">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <SectionLabel>Part 1 · Directions on your watch</SectionLabel>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight mt-2">
                Every turn, on your wrist.
              </h2>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {watchFeatures.map(({ icon: Icon, title, text }) => (
                  <SpotlightCard key={title} className="p-5 h-full">
                    <Icon size={20} className={`${accentText} mb-3`} />
                    <h3 className="text-sm font-bold mb-1.5">{title}</h3>
                    <p className="text-xs dark:text-titanium-300 text-sand-charcoal/80 leading-relaxed">{text}</p>
                  </SpotlightCard>
                ))}
              </div>
              <div className="space-y-6">
                <img
                  src={`${IMG}/watch-alerts.webp`}
                  alt="Ride On Watch alerts as notifications: CONTINUE, KEEP STRAIGHT PAST 2 SIDE ROADS, RIGHT NOW, ARRIVED"
                  width={720}
                  height={551}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto rounded-2xl border dark:border-white/10 border-sand-border shadow-xl"
                />
                <SpotlightCard className="p-5">
                  <h3 className="text-xs font-mono uppercase tracking-wider font-bold mb-3 dark:text-titanium-200">
                    What your watch shows
                  </h3>
                  <ul className="divide-y dark:divide-white/5 divide-sand-border">
                    {alertExamples.map(({ text, when }) => (
                      <li key={text} className="flex items-center justify-between gap-4 py-2">
                        <code className={`text-xs sm:text-sm font-mono font-bold ${accentText}`}>{text}</code>
                        <span className="text-[11px] dark:text-titanium-400 text-sand-charcoal/60 text-right shrink-0">
                          {when}
                        </span>
                      </li>
                    ))}
                  </ul>
                </SpotlightCard>
              </div>
            </div>
          </motion.section>

          {/* 4. How it works */}
          <motion.section {...fadeUp} className="mb-24">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <SectionLabel>How it works</SectionLabel>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight mt-2">
                Google Maps <span className={accentText}>→</span> ROW <span className={accentText}>→</span> your
                watch buzzes.
              </h2>
            </div>
            <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {steps.map(({ n, title, text }) => (
                <li key={n}>
                  <SpotlightCard className="p-5 h-full">
                    <span className={`text-2xl font-mono font-extrabold ${accentText}`}>{n}</span>
                    <h3 className="text-sm font-bold mt-2 mb-1">{title}</h3>
                    <p className="text-xs dark:text-titanium-300 text-sand-charcoal/80 leading-relaxed">{text}</p>
                  </SpotlightCard>
                </li>
              ))}
            </ol>
          </motion.section>

          {/* 5. Garage */}
          <motion.section {...fadeUp} className="mb-24">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <SectionLabel>Part 2 · The Garage</SectionLabel>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight mt-2 mb-3">
                Your bike, in your pocket.
              </h2>
              <p className="text-sm dark:text-titanium-300 text-sand-charcoal/80">
                Maintenance reminders based on how far you actually rode.
              </p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-8 items-center mb-10">
              <img
                src={`${IMG}/garage-rotate.webp`}
                alt="The Ride On Watch retro classic bike turning in 3D"
                width={480}
                height={330}
                loading="lazy"
                decoding="async"
                className="w-full h-auto rounded-2xl border dark:border-white/10 border-sand-border shadow-xl bg-[#131313]"
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {garageFeatures.map(({ icon: Icon, title, text }) => (
                  <SpotlightCard key={title} className="p-5 h-full">
                    <Icon size={20} className={`${accentText} mb-3`} />
                    <h3 className="text-sm font-bold mb-1.5">{title}</h3>
                    <p className="text-xs dark:text-titanium-300 text-sand-charcoal/80 leading-relaxed">{text}</p>
                  </SpotlightCard>
                ))}
              </div>
            </div>
            <p className="text-xs text-center dark:text-titanium-300 text-sand-charcoal/80 mb-6">
              Plus <strong>STATS</strong> (live speed, distance, ride time, altitude and heading; your last ride;
              lifetime distance; the weather) and two looks: a dark "tactical" theme and a light one.
            </p>
            <div className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory">
              {gallery.map(({ file, alt, caption }) => (
                <figure key={file} className="snap-start shrink-0 w-40 sm:w-44">
                  <Phone file={file} alt={alt} />
                  <figcaption className="text-[11px] font-mono text-center mt-2 dark:text-titanium-300 text-sand-charcoal/70">
                    {caption}
                  </figcaption>
                </figure>
              ))}
            </div>
            <img
              src={`${IMG}/ride-notification.webp`}
              alt="The RIDE notification: RIDING 0.4 KM, 1 MIN, ODO 12,480 KM, with a STOP button"
              width={720}
              height={153}
              loading="lazy"
              decoding="async"
              className="w-full max-w-xl mx-auto h-auto rounded-xl border dark:border-white/10 border-sand-border mt-6"
            />
          </motion.section>

          {/* 6. Privacy + 7. Works with your watch */}
          <motion.section {...fadeUp} className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-24">
            <SpotlightCard className="p-6 sm:p-8 h-full" withCorners>
              <Lock size={22} className={`${accentText} mb-3`} />
              <SectionLabel>Privacy</SectionLabel>
              <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight mt-2 mb-4">Everything stays on your phone.</h2>
              <ul className="space-y-2.5 text-sm dark:text-titanium-300 text-sand-charcoal/80">
                <li>No account, no sign-up, no analytics, no ROW server.</li>
                <li>
                  The only internet use: OpenStreetMap road data for the side-road cues, and Open-Meteo for the
                  weather. Directions still arrive without mobile data.
                </li>
                <li>A bike model you load never leaves the phone.</li>
              </ul>
            </SpotlightCard>
            <SpotlightCard className="p-6 sm:p-8 h-full" withCorners>
              <Watch size={22} className={`${accentText} mb-3`} />
              <SectionLabel>Works with your watch</SectionLabel>
              <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight mt-2 mb-4">
                If its phone app shows notifications, ROW works with it.
              </h2>
              <ul className="flex flex-wrap gap-2">
                {watches.map((w) => (
                  <li
                    key={w}
                    className="px-3 py-1.5 rounded-lg text-xs font-mono dark:bg-titanium-800 bg-sand-border/50 border dark:border-white/10 border-sand-border"
                  >
                    {w}
                  </li>
                ))}
              </ul>
              <p className="text-xs dark:text-titanium-400 text-sand-charcoal/60 mt-4">
                Budget bands and smartwatches alike. Android phones only: iPhone doesn't let apps read other apps'
                notifications.
              </p>
            </SpotlightCard>
          </motion.section>

          {/* 8. Built with */}
          <motion.section {...fadeUp} className="mb-24">
            <SpotlightCard className="p-6 sm:p-8">
              <div className="flex items-center gap-2 mb-4">
                <Code2 size={20} className={accentText} />
                <SectionLabel>Built with</SectionLabel>
              </div>
              <div className="flex flex-wrap gap-2 mb-5">
                {row.techStack.map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-1 rounded-md text-[11px] font-mono dark:bg-titanium-800 bg-sand-border/50 border dark:border-white/10 border-sand-border"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2.5 text-xs sm:text-sm dark:text-titanium-300 text-sand-charcoal/80 list-disc pl-5">
                {builtWith.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </SpotlightCard>
          </motion.section>

          {/* 9. Download / source */}
          <motion.section {...fadeUp}>
            <SpotlightCard className="p-6 sm:p-10 text-center" withCorners>
              <img src={`${IMG}/row_icon_192.png`} alt="" width={64} height={64} className="w-16 h-16 mx-auto mb-4 rounded-2xl" />
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-2">Get Ride On Watch</h2>
              <p className="text-sm dark:text-titanium-300 text-sand-charcoal/80 mb-6">
                Free, with an open-source release coming soon. Android 7.0 or newer, with Google Maps installed.
              </p>
              <div className="flex justify-center mb-8">
                <DownloadButtons />
              </div>
              <p className="text-xs sm:text-sm font-semibold max-w-xl mx-auto mb-3">
                Ride safely. Don't operate your phone or watch while riding, and obey local laws. The road and its
                signs always come first.
              </p>
              <p className="text-[11px] dark:text-titanium-400 text-sand-charcoal/60 max-w-xl mx-auto">
                Google Maps is a trademark of Google LLC. Ride On Watch is an independent project, not affiliated with
                Google.
              </p>
            </SpotlightCard>
            <div className="text-center mt-8">
              <Link
                to="/products"
                className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-citron hover:text-citron-light"
              >
                <span>See all AstriOrb products</span>
                <ArrowRight size={13} />
              </Link>
            </div>
          </motion.section>
        </div>
      </main>

      <Footer />
    </>
  );
};

export default RideOnWatchPage;
