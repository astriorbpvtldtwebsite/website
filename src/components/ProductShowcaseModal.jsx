import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { X, Download, Check, Layers, Sparkles, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

// Product blueprint dialog. Follows the site theme (light / dark) and takes its
// accent from product.accentColor; see .product-modal in index.css for the
// accent shades used for text in each theme.
const ProductShowcaseModal = ({ product, isOpen, onClose, onOpenTastoryModal }) => {
  const closeButtonRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const open = Boolean(isOpen && product);

  useEffect(() => {
    if (!open) return undefined;
    closeButtonRef.current?.focus();
    const handleEscape = (e) => {
      if (e.key === 'Escape') onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleEscape);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div
          key={product.id}
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 dark:bg-black/75 bg-sand-charcoal/40 backdrop-blur-sm"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="product-modal-title"
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            style={{ '--accent': product.accentColor || '#EA9216' }}
            className="product-modal relative w-full sm:max-w-3xl max-h-[92vh] sm:max-h-[88vh] flex flex-col overflow-hidden rounded-t-3xl sm:rounded-3xl border dark:border-white/10 border-sand-border dark:bg-[#0A1717] bg-[#FDFBF8] dark:text-white text-sand-charcoal shadow-[0_40px_120px_-30px_rgba(0,0,0,0.6)]"
          >
            {/* Header */}
            <header className="product-modal-head relative shrink-0 px-6 sm:px-9 pt-7 sm:pt-9 pb-6 border-b dark:border-white/10 border-sand-border">
              <div className="absolute inset-x-0 top-0 h-1 bg-[color:var(--accent)]" aria-hidden="true" />

              <button
                type="button"
                ref={closeButtonRef}
                onClick={onClose}
                aria-label="Close"
                className="absolute top-5 right-5 sm:top-6 sm:right-6 w-10 h-10 grid place-items-center rounded-full dark:text-titanium-300 text-sand-charcoal/70 dark:hover:text-white hover:text-sand-charcoal dark:bg-white/5 bg-sand-charcoal/5 dark:hover:bg-white/10 hover:bg-sand-charcoal/10 transition-colors cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--accent-ink)]"
              >
                <X size={18} />
              </button>

              <div className="relative flex items-start gap-4 sm:gap-5 pr-12">
                {product.icon ? (
                  <img
                    src={product.icon}
                    alt=""
                    width={72}
                    height={72}
                    className="w-14 h-14 sm:w-[72px] sm:h-[72px] rounded-2xl shrink-0 shadow-lg ring-1 dark:ring-white/10 ring-sand-border"
                  />
                ) : (
                  <div
                    aria-hidden="true"
                    className="w-14 h-14 sm:w-[72px] sm:h-[72px] rounded-2xl shrink-0 grid place-items-center text-2xl sm:text-3xl font-bold text-[#0A1212] bg-[color:var(--accent)] shadow-lg"
                  >
                    {product.name.charAt(0)}
                  </div>
                )}

                <div className="min-w-0">
                  <p className="text-sm font-medium text-[color:var(--accent-ink)]">{product.category}</p>
                  <h2
                    id="product-modal-title"
                    className="mt-0.5 text-[28px] sm:text-[40px] leading-[1.05] font-bold tracking-tight"
                  >
                    {product.name}
                  </h2>
                  <p className="mt-2 text-sm sm:text-base leading-relaxed dark:text-titanium-300 text-sand-charcoal/75 max-w-[56ch]">
                    {product.tagline}
                  </p>
                  {product.badge && (
                    <span className="mt-4 inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium dark:bg-white/5 bg-sand-charcoal/5 dark:text-titanium-200 text-sand-charcoal/80">
                      <span className="w-1.5 h-1.5 rounded-full bg-[color:var(--accent)]" aria-hidden="true" />
                      {product.badge}
                    </span>
                  )}
                </div>
              </div>
            </header>

            {/* Body */}
            <div className="product-modal-scroll flex-1 overflow-y-auto overscroll-contain px-6 sm:px-9 py-7 sm:py-8 space-y-9">
              <section className="grid sm:grid-cols-2 gap-6 sm:gap-0 sm:divide-x dark:divide-white/10 divide-sand-border">
                <div className="sm:pr-7">
                  <h3 className="text-[15px] font-semibold">The problem</h3>
                  <p className="mt-2 text-sm leading-[1.7] dark:text-titanium-300 text-sand-charcoal/75">
                    {product.problemStatement}
                  </p>
                </div>
                <div className="sm:pl-7">
                  <h3 className="text-[15px] font-semibold">How {product.shortName || product.name} solves it</h3>
                  <p className="mt-2 text-sm leading-[1.7] dark:text-titanium-300 text-sand-charcoal/75">
                    {product.solutionOverview}
                  </p>
                </div>
              </section>

              <section>
                <h3 className="text-[15px] font-semibold">What it does</h3>
                <ul className="mt-3 grid sm:grid-cols-2 gap-x-7 border-t dark:border-white/10 border-sand-border">
                  {product.keyFeatures.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-3 py-3 border-b dark:border-white/10 border-sand-border text-sm leading-relaxed dark:text-titanium-200 text-sand-charcoal/85"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-0.5 w-5 h-5 shrink-0 grid place-items-center rounded-full bg-[color:var(--accent-soft)] text-[color:var(--accent-ink)]"
                      >
                        <Check size={12} strokeWidth={3} />
                      </span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section>
                <h3 className="text-[15px] font-semibold">Built with</h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {product.techStack.map((tech) => (
                    <li
                      key={tech}
                      className="px-3 py-1.5 rounded-lg text-[13px] dark:bg-white/[0.04] bg-white border dark:border-white/10 border-sand-border dark:text-titanium-200 text-sand-charcoal/85"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </section>

              {product.roadmapNote && (
                <section className="flex gap-4 rounded-2xl p-5 bg-[color:var(--accent-soft)]">
                  <Layers className="w-5 h-5 shrink-0 mt-0.5 text-[color:var(--accent-ink)]" aria-hidden="true" />
                  <div>
                    <h3 className="text-[15px] font-semibold">Where it stands</h3>
                    <p className="mt-1 text-sm leading-[1.7] dark:text-titanium-200 text-sand-charcoal/85">
                      {product.roadmapNote}
                    </p>
                  </div>
                </section>
              )}
            </div>

            {/* Actions */}
            <footer className="shrink-0 flex flex-wrap items-center gap-3 px-6 sm:px-9 py-4 border-t dark:border-white/10 border-sand-border dark:bg-white/[0.02] bg-sand-charcoal/[0.025]">
              {product.pageUrl && (
                <Link
                  to={product.pageUrl}
                  onClick={onClose}
                  className="modal-primary inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold"
                >
                  Open the {product.shortName || product.name} page
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              )}

              {product.playStoreUrl && (
                <a
                  href={product.playStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="modal-primary inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  Get it on Google Play
                </a>
              )}

              {product.isFlagship && onOpenTastoryModal && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenTastoryModal();
                  }}
                  className="modal-primary inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold cursor-pointer"
                >
                  <Sparkles className="w-4 h-4" aria-hidden="true" />
                  See the Tastory pitch
                </button>
              )}

              {product.privacyUrl && (
                <Link
                  to={product.privacyUrl}
                  onClick={onClose}
                  className="text-sm font-medium dark:text-titanium-300 text-sand-charcoal/75 hover:underline underline-offset-4"
                >
                  Privacy policy
                </Link>
              )}

              <Link
                to="/contact"
                onClick={onClose}
                className="ml-auto text-sm font-medium dark:text-titanium-200 text-sand-charcoal hover:text-[color:var(--accent-ink)] underline underline-offset-4 decoration-[color:var(--accent)] decoration-2"
              >
                Ask us about {product.shortName || product.name}
              </Link>
            </footer>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ProductShowcaseModal;
