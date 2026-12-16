import React from 'react';
import {
  ShieldCheck,
  Download,
  ExternalLink,
  Lock,
  CheckCircle2,
  Layers,
  EyeOff,
  CloudOff,
  FileCheck2,
  XCircle,
  Zap,
  DollarSign,
  Database,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import SpotlightCard from '../SpotlightCard';

const comparisons = [
  {
    icon: EyeOff,
    title: 'No Tracking vs Data Mining',
    traditional: 'Forces a phone or email account, and shares spending habits with advertisers and data brokers.',
    fisclok: 'No account and no tracking SDKs. Your records stay on your phone unless you back them up to your own Drive.',
  },
  {
    icon: Zap,
    title: 'Offline & Instant vs Cloud Round-Trips',
    traditional: 'Every entry waits on a remote server, with loading spinners and nothing working offline.',
    fisclok: 'Everything is stored on the phone, so entries save instantly and the app works with no connection.',
  },
  {
    icon: DollarSign,
    title: 'Free vs Subscription Paywalls',
    traditional: 'Locks loan tracking, analytics and CSV exports behind monthly subscriptions.',
    fisclok: 'Free, with no subscription. Loan tracking, budgets, recurring payments, 12 currencies and CSV/JSON export are included.',
  },
  {
    icon: Database,
    title: 'You Own Your Data vs Cloud Lock-in',
    traditional: 'Trapped in proprietary cloud databases. If company pivots or servers crash, records are lost.',
    fisclok: 'Your ledger lives on your phone. Export it any time, or back it up straight to your own Google Drive.',
  },
];

const FisclokLiveSpotlight = ({ product, onOpenBlueprintModal }) => {
  if (!product) return null;

  return (
    <div id="fisclok" className="scroll-mt-32 mb-20">
      <SpotlightCard className="p-4 sm:p-8 lg:p-12 relative overflow-hidden" withCorners>
        {/* Background Ambient Glow */}
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-emerald-500/10 blur-[150px] pointer-events-none" />

        {/* Commercial Storefront Banner Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6 sm:mb-8 pb-4 sm:pb-6 border-b dark:border-white/10 border-sand-border">
          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse shrink-0" />
            <span className="text-xs font-mono uppercase tracking-widest text-emerald-400 font-bold">
              COMMERCIAL LIVE APP // GOOGLE PLAY STORE
            </span>
          </div>

          <div className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-full text-[10px] sm:text-xs font-mono font-bold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
            <ShieldCheck size={13} className="shrink-0" />
            <span>
              <span className="sm:hidden">v1.0.2 LIVE • UPDATE IN PREP</span>
              <span className="hidden sm:inline">VERSION 1.0.2 LIVE • MAJOR UPDATE IN PREPARATION</span>
            </span>
          </div>
        </div>

        {/* Two-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Column: App Identity & Philosophy */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
            <div>
              {/* App Icon + Title */}
              <div className="flex items-start gap-4 mb-4">
                <div className="relative shrink-0">
                  <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-2xl opacity-40 blur-md" />
                  <img
                    src="/fisclok_app_icon.png"
                    alt="FISCLOK App Icon"
                    className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-2xl shadow-xl border border-white/20 object-cover"
                  />
                  <div className="absolute -bottom-1 -right-1 bg-emerald-500 text-obsidian text-[9px] font-mono font-bold px-1.5 py-0.5 rounded shadow">
                    v1.0.2
                  </div>
                </div>

                <div>
                  <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight dark:text-white text-sand-charcoal">
                    {product.name}
                  </h2>
                  <p className="text-xs sm:text-sm font-semibold text-emerald-400 font-mono mt-0.5">
                    {product.tagline}
                  </p>
                  <p className="mt-1.5 text-[11px] font-mono dark:text-titanium-400 text-sand-charcoal/70">
                    Free on Google Play · Android
                  </p>
                </div>
              </div>

              <p className="text-xs sm:text-sm dark:text-titanium-200 text-sand-charcoal/80 leading-relaxed mb-6 font-normal">
                {product.shortDescription}
              </p>

              {/* Security Safeguards Callouts */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                <div className="p-3.5 rounded-xl dark:bg-titanium-900 bg-sand-border/40 border dark:border-white/5 border-sand-border">
                  <div className="flex items-center gap-1.5 text-emerald-400 text-xs font-mono font-bold mb-1">
                    <EyeOff size={13} />
                    <span>ZERO USER TRACKING</span>
                  </div>
                  <p className="text-xs dark:text-titanium-300 text-sand-charcoal/80">
                    No analytics SDKs, no ad trackers and no telemetry. Your records stay on your phone unless you turn on Drive backup.
                  </p>
                </div>

                <div className="p-3.5 rounded-xl dark:bg-titanium-900 bg-sand-border/40 border dark:border-white/5 border-sand-border">
                  <div className="flex items-center gap-1.5 text-citron text-xs font-mono font-bold mb-1">
                    <CloudOff size={13} />
                    <span>OPTIONAL DRIVE BACKUP</span>
                  </div>
                  <p className="text-xs dark:text-titanium-300 text-sand-charcoal/80">
                    Off by default. When you connect it, FISCLOK saves a backup file to your own Google Drive, never to our servers.
                  </p>
                </div>
              </div>

              {/* Core Feature List */}
              <div className="space-y-2 mb-6">
                {product.keyFeatures.map((feat, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2.5 text-xs sm:text-sm dark:text-titanium-300 text-sand-charcoal/85"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2 mb-6">
                {product.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-lg dark:bg-titanium-800 bg-sand-border/60 border dark:border-white/10 border-sand-border text-xs font-mono font-semibold dark:text-titanium-200 text-sand-charcoal"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* CTAs */}
            <div className="pt-6 border-t dark:border-white/10 border-sand-border flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <a
                href={product.playStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-4 sm:px-5 py-2.5 sm:py-3 rounded-xl text-xs font-mono font-bold bg-emerald-500 text-obsidian shadow-lg shadow-emerald-500/25 hover:bg-emerald-400 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Download size={15} />
                <span>INSTALL FROM GOOGLE PLAY</span>
                <ExternalLink size={12} className="opacity-70" />
              </a>

              <Link
                to={product.pageUrl}
                className="w-full sm:w-auto px-4 sm:px-5 py-2.5 sm:py-3 rounded-xl text-xs font-mono font-semibold dark:bg-titanium-800 bg-white border dark:border-white/10 border-sand-border dark:text-white text-sand-charcoal hover:border-emerald-400 hover:text-emerald-400 transition-colors flex items-center justify-center gap-2"
              >
                <span>EXPLORE FISCLOK</span>
              </Link>

              <button
                type="button"
                onClick={() => onOpenBlueprintModal(product)}
                className="w-full sm:w-auto px-4 sm:px-5 py-2.5 sm:py-3 rounded-xl text-xs font-mono font-semibold dark:bg-titanium-800 bg-white border dark:border-white/10 border-sand-border dark:text-white text-sand-charcoal hover:border-emerald-400 hover:text-emerald-400 transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <Layers size={14} />
                <span>VIEW ARCHITECTURE</span>
              </button>

              <div className="flex items-center justify-center sm:justify-start gap-3 sm:ml-auto text-xs font-mono pt-1 sm:pt-0">
                <Link
                  to={product.privacyUrl}
                  className="dark:text-titanium-400 text-sand-charcoal/70 hover:text-emerald-400 transition-colors underline underline-offset-4"
                >
                  Privacy Policy
                </Link>
                <span className="dark:text-titanium-600 text-sand-border">•</span>
                <Link
                  to={product.termsUrl}
                  className="dark:text-titanium-400 text-sand-charcoal/70 hover:text-emerald-400 transition-colors underline underline-offset-4"
                >
                  Terms
                </Link>
              </div>
            </div>
          </div>

          {/* Right Column: how and where FISCLOK stores data (checked against the app's code) */}
          <div className="lg:col-span-6 dark:bg-titanium-950 bg-white rounded-2xl border dark:border-white/10 border-sand-border p-3.5 sm:p-6 lg:p-8 flex flex-col justify-between shadow-md">
            <div>
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 sm:pb-4 mb-4 sm:mb-6 border-b dark:border-white/10 border-sand-border">
                <div className="flex items-center gap-2">
                  <Lock className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span className="text-[11px] sm:text-xs font-mono font-bold dark:text-white text-sand-charcoal uppercase">
                    ON-DEVICE STORAGE // SPECS
                  </span>
                </div>
                <span className="self-start sm:self-auto text-[9px] sm:text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400 border border-emerald-500/25 whitespace-nowrap">
                  NO ACCOUNT NEEDED
                </span>
              </div>

              {/* 4 Architectural Telemetry Metrics */}
              <div className="grid grid-cols-2 gap-2 sm:gap-3 mb-6">
                <div className="p-2.5 sm:p-3.5 rounded-xl dark:bg-titanium-900 bg-sand-border/30 border dark:border-white/5 border-sand-border">
                  <span className="text-[9px] sm:text-[10px] font-mono dark:text-titanium-400 text-sand-charcoal/60 block mb-1">
                    <span className="sm:hidden">OUR SERVERS</span>
                    <span className="hidden sm:inline">ASTRIORB SERVERS</span>
                  </span>
                  <span className="text-xs sm:text-sm font-mono font-bold text-emerald-400 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
                    None
                  </span>
                  <span className="text-[9px] sm:text-[10px] dark:text-titanium-400 text-sand-charcoal/60 font-mono mt-0.5 block truncate">
                    No sync server, no account
                  </span>
                </div>

                <div className="p-2.5 sm:p-3.5 rounded-xl dark:bg-titanium-900 bg-sand-border/30 border dark:border-white/5 border-sand-border">
                  <span className="text-[9px] sm:text-[10px] font-mono dark:text-titanium-400 text-sand-charcoal/60 block mb-1">
                    <span className="sm:hidden">STORAGE</span>
                    <span className="hidden sm:inline">STORAGE ENGINE</span>
                  </span>
                  <span className="text-xs sm:text-sm font-mono font-bold text-citron truncate block">
                    MMKV
                  </span>
                  <span className="text-[9px] sm:text-[10px] dark:text-titanium-400 text-sand-charcoal/60 font-mono mt-0.5 block truncate">
                    Encrypted, on your phone
                  </span>
                </div>

                <div className="p-2.5 sm:p-3.5 rounded-xl dark:bg-titanium-900 bg-sand-border/30 border dark:border-white/5 border-sand-border">
                  <span className="text-[9px] sm:text-[10px] font-mono dark:text-titanium-400 text-sand-charcoal/60 block mb-1">
                    <span className="sm:hidden">ADS & TRACKING</span>
                    <span className="hidden sm:inline">ADS & ANALYTICS SDKs</span>
                  </span>
                  <span className="text-xs sm:text-sm font-mono font-bold dark:text-white text-sand-charcoal block">
                    0
                  </span>
                  <span className="text-[9px] sm:text-[10px] dark:text-titanium-400 text-sand-charcoal/60 font-mono mt-0.5 block truncate">
                    No ads, no analytics
                  </span>
                </div>

                <div className="p-2.5 sm:p-3.5 rounded-xl dark:bg-titanium-900 bg-sand-border/30 border dark:border-white/5 border-sand-border">
                  <span className="text-[9px] sm:text-[10px] font-mono dark:text-titanium-400 text-sand-charcoal/60 block mb-1">
                    <span className="sm:hidden">PRICE</span>
                    <span className="hidden sm:inline">PRICE</span>
                  </span>
                  <span className="text-xs sm:text-sm font-mono font-bold text-emerald-400 block">
                    Free
                  </span>
                  <span className="text-[9px] sm:text-[10px] dark:text-titanium-400 text-sand-charcoal/60 font-mono mt-0.5 block truncate">
                    No subscription
                  </span>
                </div>
              </div>

              {/* Cryptographic Execution Pipeline */}
              <div className="space-y-2.5 mb-6">
                <span className="text-[10px] font-mono dark:text-titanium-400 text-sand-charcoal/60 uppercase tracking-wider block">
                  WHERE YOUR DATA GOES
                </span>

                <div className="p-3 rounded-xl dark:bg-titanium-900/80 bg-sand-border/30 border dark:border-white/5 border-sand-border space-y-1.5">
                  <div className="flex items-center gap-2.5 text-xs font-mono">
                    <div className="w-5 h-5 rounded-md bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-[10px]">
                      01
                    </div>
                    <span className="font-semibold dark:text-white text-sand-charcoal">
                      Stored on your phone (MMKV)
                    </span>
                  </div>
                  <p className="text-[11px] dark:text-titanium-300 text-sand-charcoal/70 pl-7.5">
                    Your ledger lives in MMKV, a fast key-value store, inside the app's private storage. It works fully offline.
                  </p>
                </div>

                <div className="p-3 rounded-xl dark:bg-titanium-900/80 bg-sand-border/30 border dark:border-white/5 border-sand-border space-y-1.5">
                  <div className="flex items-center gap-2.5 text-xs font-mono">
                    <div className="w-5 h-5 rounded-md bg-citron/20 text-citron flex items-center justify-center font-bold text-[10px]">
                      02
                    </div>
                    <span className="font-semibold dark:text-white text-sand-charcoal">
                      Encrypted at rest, no server copy
                    </span>
                  </div>
                  <p className="text-[11px] dark:text-titanium-300 text-sand-charcoal/70 pl-7.5">
                    The MMKV store is encrypted on the device. There is no FISCLOK server, so there is no copy of your data for us to read or lose.
                  </p>
                </div>

                <div className="p-3 rounded-xl dark:bg-titanium-900/80 bg-sand-border/30 border dark:border-white/5 border-sand-border space-y-1.5">
                  <div className="flex items-center gap-2.5 text-xs font-mono">
                    <div className="w-5 h-5 rounded-md bg-blue-500/20 text-blue-400 flex items-center justify-center font-bold text-[10px]">
                      03
                    </div>
                    <span className="font-semibold dark:text-white text-sand-charcoal">
                      Optional backup to your own Google Drive
                    </span>
                  </div>
                  <p className="text-[11px] dark:text-titanium-300 text-sand-charcoal/70 pl-7.5">
                    If you connect Drive, FISCLOK saves a readable JSON backup to your own Drive, using a permission limited to files it creates. Nothing passes through AstriOrb.
                  </p>
                </div>
              </div>
            </div>

            {/* Bottom Status strip */}
            <div className="pt-4 mt-6 border-t dark:border-white/10 border-sand-border flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono dark:text-titanium-400 text-sand-charcoal/60">
              <span className="flex items-center gap-1.5">
                <FileCheck2 size={13} className="text-emerald-400" />
                <span>No account, no ads, no analytics</span>
              </span>
              <span className="text-emerald-400 font-bold">Free on Google Play</span>
            </div>
          </div>
        </div>

        {/* Comprehensive Why Our Platform Is Better Section */}
        <div className="mt-10 pt-8 border-t dark:border-white/10 border-sand-border">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-emerald-400 uppercase tracking-widest mb-1">
                <ShieldCheck size={14} />
                <span>COMPARED WITH TYPICAL FINANCE APPS</span>
              </div>
              <h3 className="text-lg sm:text-2xl font-bold dark:text-white text-sand-charcoal tracking-tight font-mono">
                How FISCLOK is different
              </h3>
            </div>
            <span className="text-xs font-mono dark:text-titanium-400 text-sand-charcoal/70">
              No subscription • No account • No ads
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {comparisons.map((item, idx) => (
              <div
                key={idx}
                className="p-3.5 sm:p-5 rounded-2xl dark:bg-titanium-950 bg-white border dark:border-white/10 border-sand-border flex flex-col justify-between shadow-sm"
              >
                <div>
                  <div className="flex items-center gap-2 text-emerald-400 mb-3 font-mono font-bold text-xs">
                    <div className="p-2 rounded-lg dark:bg-titanium-900 bg-sand-light border dark:border-white/10 border-sand-border">
                      <item.icon size={15} />
                    </div>
                    <span>{item.title}</span>
                  </div>

                  {/* Traditional Apps Weakness */}
                  <div className="mb-3 p-3 rounded-xl dark:bg-obsidian dark:border-rose-500/20 bg-rose-50/70 border border-rose-200/60 text-xs">
                    <div className="flex items-center gap-1.5 text-rose-400 font-mono font-bold text-[10px] uppercase mb-1">
                      <XCircle size={12} className="shrink-0" />
                      <span>Traditional Apps</span>
                    </div>
                    <p className="text-[11px] dark:text-titanium-300 text-sand-charcoal/80 leading-relaxed">
                      {item.traditional}
                    </p>
                  </div>

                  {/* FISCLOK Advantage */}
                  <div className="p-3 rounded-xl dark:bg-emerald-950/40 dark:border-emerald-500/30 bg-emerald-500/10 border border-emerald-500/30 text-xs">
                    <div className="flex items-center gap-1.5 text-emerald-400 font-mono font-bold text-[10px] uppercase mb-1">
                      <CheckCircle2 size={12} className="shrink-0" />
                      <span>FISCLOK Advantage</span>
                    </div>
                    <p className="text-[11px] dark:text-emerald-200 text-sand-charcoal/90 font-medium leading-relaxed">
                      {item.fisclok}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </SpotlightCard>
    </div>
  );
};

export default React.memo(FisclokLiveSpotlight);
