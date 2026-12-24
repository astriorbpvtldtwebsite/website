import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Layers, Watch, Bike } from 'lucide-react';
import SpotlightCard from '../SpotlightCard';

const accentText = 'dark:text-[#C3F400] text-lime-800';

const RideOnWatchSpotlight = ({ product, onOpenBlueprintModal }) => {
  if (!product) return null;

  return (
    <div id="row" className="scroll-mt-32 mb-20">
      <SpotlightCard className="p-4 sm:p-8 lg:p-12 relative overflow-hidden" withCorners>
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-lime-400/10 blur-[150px] pointer-events-none" />

        <div className="flex flex-wrap items-center justify-between gap-3 mb-6 sm:mb-8 pb-4 sm:pb-6 border-b dark:border-white/10 border-sand-border">
          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-lime-400 animate-pulse shrink-0" />
            <span className={`text-xs font-mono uppercase tracking-widest font-bold ${accentText}`}>
              ANDROID APP FOR MOTORCYCLE RIDERS
            </span>
          </div>
          <div className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-full text-[10px] sm:text-xs font-mono font-bold bg-lime-500/15 border border-lime-500/30 dark:text-lime-300 text-lime-800">
            <CheckCircle2 size={13} className="shrink-0" />
            <span>v1.0.0 // RELEASE COMING SOON</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-7 flex flex-col space-y-6">
            <div>
              <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight dark:text-white text-sand-charcoal mb-2 sm:mb-3">
                {product.name} <span className="dark:text-titanium-400 text-sand-charcoal/50">({product.shortName})</span>
              </h2>
              <p className={`text-sm sm:text-lg font-semibold font-mono mb-3 sm:mb-4 ${accentText}`}>{product.tagline}</p>
              <p className="text-xs sm:text-sm dark:text-titanium-200 text-sand-charcoal/80 leading-relaxed mb-6">
                {product.shortDescription}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                <div className="p-3.5 sm:p-4 rounded-xl dark:bg-titanium-900 bg-sand-border/40 border dark:border-white/5 border-sand-border">
                  <div className={`flex items-center gap-2 text-xs font-mono font-bold mb-1 ${accentText}`}>
                    <Watch size={14} />
                    <span>DIRECTIONS ON YOUR WATCH</span>
                  </div>
                  <p className="text-xs dark:text-titanium-300 text-sand-charcoal/80">
                    Google Maps' turn-by-turn as short alerts any watch or band can show, timed to your speed.
                  </p>
                </div>
                <div className="p-3.5 sm:p-4 rounded-xl dark:bg-titanium-900 bg-sand-border/40 border dark:border-white/5 border-sand-border">
                  <div className="flex items-center gap-2 text-citron text-xs font-mono font-bold mb-1">
                    <Bike size={14} />
                    <span>3D GARAGE</span>
                  </div>
                  <p className="text-xs dark:text-titanium-300 text-sand-charcoal/80">
                    Your bike in 3D with maintenance points, a GPS odometer and ride stats.
                  </p>
                </div>
              </div>

              <div className="space-y-2 mb-6">
                {product.keyFeatures.map((feat) => (
                  <div key={feat} className="flex items-start gap-2.5 text-xs sm:text-sm dark:text-titanium-300 text-sand-charcoal/85">
                    <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${accentText}`} />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-2">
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

            <div className="pt-6 border-t dark:border-white/10 border-sand-border flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <Link
                to={product.pageUrl}
                className="w-full sm:w-auto px-5 py-3 rounded-xl text-xs font-mono font-bold bg-[#C3F400] text-[#131313] shadow-lg shadow-lime-500/20 hover:brightness-95 transition flex items-center justify-center gap-2"
              >
                <span>EXPLORE RIDE ON WATCH</span>
                <ArrowRight size={14} className="shrink-0" />
              </Link>
              <button
                type="button"
                onClick={() => onOpenBlueprintModal(product)}
                className="w-full sm:w-auto px-5 py-3 rounded-xl text-xs font-mono font-semibold dark:bg-titanium-800 bg-white border dark:border-white/10 border-sand-border dark:text-white text-sand-charcoal hover:border-lime-500 transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <Layers size={14} className="shrink-0" />
                <span>ARCHITECTURE BLUEPRINT</span>
              </button>
            </div>
            <p className="text-[11px] dark:text-titanium-400 text-sand-charcoal/60">
              Works with Google Maps. Google Maps is a trademark of Google LLC; Ride On Watch is an independent
              project, not affiliated with Google.
            </p>
          </div>

          <div className="lg:col-span-5 flex items-end justify-center gap-4">
            <div className="rounded-[1.5rem] p-1.5 dark:bg-titanium-800 bg-sand-charcoal shadow-2xl w-44 sm:w-52 shrink-0">
              <img
                src="/ride-on-watch/garage-tactical.webp"
                alt="Ride On Watch garage: the retro classic bike in 3D with maintenance points and the RIDE button"
                width={720}
                height={1607}
                loading="lazy"
                decoding="async"
                className="w-full h-auto rounded-[1.2rem] block"
              />
            </div>
            <img
              src="/ride-on-watch/watch-alerts.webp"
              alt="Ride On Watch alerts: CONTINUE, KEEP STRAIGHT PAST 2 SIDE ROADS, RIGHT NOW, ARRIVED"
              width={720}
              height={551}
              loading="lazy"
              decoding="async"
              className="hidden sm:block w-52 h-auto rounded-xl border dark:border-white/10 border-sand-border shadow-xl mb-8"
            />
          </div>
        </div>
      </SpotlightCard>
    </div>
  );
};

export default React.memo(RideOnWatchSpotlight);
