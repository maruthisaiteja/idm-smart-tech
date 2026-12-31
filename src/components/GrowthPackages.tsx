import { useRef, useState } from 'react';
import { Check, MessageCircle, ChevronDown } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { GROWTH_PACKAGES, type GrowthPackageItem } from '../data/idmContent';
import { SpotlightCard } from './MotionPrimitives';
import { gsap, ScrollTrigger, useGSAP } from '../lib/gsapSetup';

interface GrowthPackagesProps {
  onOpenConsultation?: (packageName: string) => void;
}

export function GrowthPackages({ onOpenConsultation }: GrowthPackagesProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [expandedScopes, setExpandedScopes] = useState<Record<string, boolean>>({});

  useGSAP(
    () => {
      gsap.from('[data-packages-header]', {
        y: 18,
        opacity: 0,
        duration: 0.5,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 88%',
          once: true,
        },
      });

      gsap.from('[data-package-card]', {
        y: 22,
        opacity: 0,
        duration: 0.52,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '[data-packages-grid]',
          start: 'top 88%',
          once: true,
        },
      });
    },
    { scope: sectionRef }
  );

  const toggleScope = (id: string) => {
    setExpandedScopes((prev) => ({ ...prev, [id]: !prev[id] }));
    requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
  };

  const getWhatsAppHref = (pkg: GrowthPackageItem) => {
    return `https://wa.me/918519837818?text=${encodeURIComponent(pkg.whatsappMessage)}`;
  };

  return (
    <section
      ref={sectionRef}
      id="packages"
      aria-label="Growth Packages and INR Retainers"
      className="w-full border-b border-[#011D42]/12 bg-[#F3EFE8] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-6 md:px-10">
        {/* Clean Editorial Header */}
        <div
          data-packages-header
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#011D42]/14"
        >
          <div>
            <span className="font-mono text-[12px] font-semibold text-[#2C4473] tracking-wide">
              Monthly Retainers
            </span>
            <h2 className="mt-2 font-serif text-[36px] sm:text-[48px] font-semibold leading-[1.06] tracking-[-0.025em] text-[#011D42]">
              Predictable Growth Packages
            </h2>
            <p className="mt-3 text-[15.5px] leading-[1.6] text-[#132B5E] max-w-xl">
              Month-to-month INR retainers with full account ownership.
            </p>
          </div>
          <div className="font-mono text-[12.5px] font-medium text-[#2C4473] shrink-0">
            Zero long-term lock-ins
          </div>
        </div>

        {/* 4 Sculpted Rounded Pricing Cards */}
        <div
          data-packages-grid
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mt-10 items-stretch"
        >
          {GROWTH_PACKAGES.map((pkg) => {
            const isPopular = Boolean(pkg.isPopular);
            const showExtra = Boolean(expandedScopes[pkg.id]);

            return (
              <div
                key={pkg.id}
                data-package-card
                className="group flex"
              >
                <SpotlightCard
                  tone="light"
                  className="w-full flex rounded-2xl"
                >
                <article
                  className={`relative flex flex-col justify-between w-full rounded-2xl p-7 sm:p-8 transition-[box-shadow,transform] duration-240 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:-translate-y-0.5 ${
                    isPopular
                      ? 'bg-[#FFFBEB] text-[#011D42] ring-2 ring-[#011D42] shadow-[var(--shadow-surface-hover)] z-10'
                      : 'idm-card bg-white text-[#011D42]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-serif text-[23px] font-semibold leading-[1.2] text-[#011D42]">
                        {pkg.name}
                      </h3>
                      {isPopular && (
                        <span className="rounded-sm bg-[#FECE03] px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#011D42] shrink-0">
                          Recommended
                        </span>
                      )}
                    </div>

                    <p className="mt-2 text-[14px] leading-[1.45] font-medium text-[#2C4473]">
                      {pkg.targetFit}
                    </p>

                    {/* Tabular INR Price */}
                    <div className="mt-5 pb-5 border-b border-[#011D42]/12 flex items-baseline gap-1.5">
                      <span className="font-serif text-[38px] font-semibold tracking-tight tabular-nums leading-none text-[#011D42]">
                        {pkg.priceInr}
                      </span>
                      <span className="text-[12.5px] font-mono text-[#2C4473]">
                        {pkg.billingPeriod}
                      </span>
                    </div>

                    {/* Top 3 Outcomes */}
                    <ul className="mt-5 space-y-2.5">
                      {pkg.highlights.map((feat, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2.5 text-[14px] leading-[1.45] font-medium text-[#011D42]"
                        >
                          <Check
                            className="h-4 w-4 shrink-0 mt-0.5 text-[#011D42]"
                            strokeWidth={2}
                            aria-hidden="true"
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Inline Progressive Deliverables */}
                    {pkg.extraDeliverables.length > 0 && (
                      <div className="mt-4">
                        <AnimatePresence initial={false}>
                          {showExtra && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.26, ease: [0.32, 0.72, 0, 1] }}
                              onAnimationComplete={() => ScrollTrigger.refresh()}
                              className="overflow-hidden mb-3"
                            >
                              <ul
                                className={`rounded-xl p-3.5 space-y-2 border border-[#011D42]/10 ${
                                  isPopular ? 'bg-white' : 'bg-[#FAF8F5]'
                                }`}
                              >
                                {pkg.extraDeliverables.map((extra, i) => (
                                  <li
                                    key={i}
                                    className="flex items-start gap-2 text-[13px] leading-[1.4] font-medium text-[#011D42]"
                                  >
                                    <Check
                                      className="h-3.5 w-3.5 shrink-0 mt-0.5 text-[#011D42]"
                                      strokeWidth={2}
                                      aria-hidden="true"
                                    />
                                    <span>{extra}</span>
                                  </li>
                                ))}
                              </ul>
                            </motion.div>
                          )}
                        </AnimatePresence>

                        <button
                          type="button"
                          onClick={() => toggleScope(pkg.id)}
                          aria-expanded={showExtra}
                          className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#102D5E] hover:text-[#011D42] transition-colors py-1"
                        >
                          <span>
                            {showExtra
                              ? 'Show less'
                              : '+ View more details'}
                          </span>
                          <ChevronDown
                            className={`h-3.5 w-3.5 transition-transform duration-200 ${
                              showExtra ? 'rotate-180' : ''
                            }`}
                            strokeWidth={2}
                            aria-hidden="true"
                          />
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Primary Action + Secondary Custom Scope */}
                  <div className="mt-7 pt-5 border-t border-[#011D42]/12 flex flex-col items-center gap-2.5">
                    <a
                      href={getWhatsAppHref(pkg)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="idm-press w-full inline-flex items-center justify-center gap-2 rounded-md bg-[#011D42] hover:bg-[#102D5E] text-[#FECE03] pl-3.5 pr-4 py-3 text-[13.5px] font-semibold transition-[background-color,color,transform] duration-150"
                    >
                      <MessageCircle className="h-4 w-4 shrink-0" strokeWidth={1.85} aria-hidden="true" />
                      <span>Book {pkg.id === 'pro' ? 'Pro Plan' : 'this plan'}</span>
                    </a>

                    {onOpenConsultation && (
                      <button
                        type="button"
                        onClick={() => onOpenConsultation(pkg.name)}
                        className="text-[13px] font-semibold py-1 text-[#132B5E] hover:text-[#011D42] underline decoration-[#FECE03] decoration-2 underline-offset-4 transition-colors"
                      >
                        Discuss custom scope
                      </button>
                    )}
                  </div>
                </article>
                </SpotlightCard>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
