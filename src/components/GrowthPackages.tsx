import { useRef, useState } from 'react';
import { Check, MessageCircle, ChevronDown, Star, ArrowRight } from 'lucide-react';
import { GROWTH_PACKAGES, type GrowthPackageItem } from '../data/idmContent';
import { BrandLogo } from './BrandLogo';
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
        y: 12,
        opacity: 0.85,
        duration: 0.35,
        ease: 'expo.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 97%',
          once: true,
        },
      });

      gsap.from('[data-package-card]', {
        y: 16,
        opacity: 0.85,
        duration: 0.38,
        stagger: 0.05,
        ease: 'expo.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '[data-packages-grid]',
          start: 'top 97%',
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
      className="w-full border-y border-[#011D42]/12 bg-[#F3EFE8] py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1240px] px-6 md:px-10">
        {/* Header */}
        <div
          data-packages-header
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-12"
        >
          <div>
            <p className="font-sans text-[12.5px] uppercase tracking-[0.09em] text-[#102D5E] font-bold">
              Transparent INR Plans
            </p>
            <h2 className="mt-2 font-serif text-[32px] sm:text-[42px] font-bold leading-[1.12] tracking-[-0.02em] text-[#011D42]">
              Predictable Growth Packages
            </h2>
          </div>

          <p className="max-w-[400px] text-[15px] leading-[1.6] text-[#132B5E] font-medium">
            Month-to-month retainers priced in INR. Full account ownership and weekly KPI accountability included.
          </p>
        </div>

        {/* 4-Tier Grid */}
        <div
          data-packages-grid
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch"
        >
          {GROWTH_PACKAGES.map((pkg) => {
            const isPopular = Boolean(pkg.isPopular);
            const showExtra = Boolean(expandedScopes[pkg.id]);

            return (
              <div key={pkg.id} data-package-card className="group flex">
                <article
                  className={`relative flex flex-col justify-between w-full rounded-xl p-6 transition-[transform,box-shadow] duration-200 ease-out group-hover:-translate-y-1 ${
                    isPopular
                      ? 'bg-[#011D42] text-white shadow-[var(--shadow-navy-elevated)]'
                      : 'idm-card text-[#011D42]'
                  }`}
                >
                  {isPopular && (
                    <div className="inline-flex self-start items-center gap-1.5 rounded-md bg-[#FECE03] text-[#011D42] px-2.5 py-1 text-[12px] font-sans uppercase tracking-wider font-extrabold mb-3">
                      <Star className="h-3.5 w-3.5 fill-[#011D42]" strokeWidth={2} aria-hidden="true" />
                      <span>Most Popular</span>
                    </div>
                  )}

                  <div>
                    <h3
                      className={`font-serif text-[22px] font-bold leading-[1.2] ${
                        isPopular ? 'text-white' : 'text-[#011D42]'
                      }`}
                    >
                      {pkg.name}
                    </h3>

                    <p
                      className={`mt-1.5 text-[14px] leading-[1.45] font-medium ${
                        isPopular ? 'text-[#F5F2EC]' : 'text-[#132B5E]'
                      }`}
                    >
                      {pkg.targetFit}
                    </p>

                    {/* INR Price */}
                    <div
                      className={`mt-4 pb-4 border-b flex items-baseline gap-1.5 ${
                        isPopular ? 'border-white/18' : 'border-[#011D42]/12'
                      }`}
                    >
                      <span
                        className={`font-serif text-[34px] font-bold tracking-tight tabular-nums ${
                          isPopular ? 'text-[#FECE03]' : 'text-[#011D42]'
                        }`}
                      >
                        {pkg.priceInr}
                      </span>
                      <span
                        className={`text-[13px] font-sans font-semibold ${
                          isPopular ? 'text-[#FFF5BE]' : 'text-[#132B5E]'
                        }`}
                      >
                        {pkg.billingPeriod}
                      </span>
                    </div>

                    {/* Top 3 Outcomes */}
                    <ul className="mt-5 space-y-2.5">
                      {pkg.highlights.map((feat, idx) => (
                        <li
                          key={idx}
                          className={`flex items-start gap-2.5 text-[14px] leading-[1.45] font-semibold ${
                            isPopular ? 'text-white' : 'text-[#011D42]'
                          }`}
                        >
                          <Check
                            className={`h-4 w-4 shrink-0 mt-0.5 ${
                              isPopular ? 'text-[#FECE03]' : 'text-[#011D42]'
                            }`}
                            strokeWidth={2.3}
                            aria-hidden="true"
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Inline Progressive Deliverables */}
                    {pkg.extraDeliverables.length > 0 && (
                      <div className="mt-4">
                        {showExtra && (
                          <ul
                            className={`mb-3 rounded-lg p-3 space-y-2 ${
                              isPopular
                                ? 'bg-white/10'
                                : 'bg-[#FAF8F5] border border-[#011D42]/10'
                            }`}
                          >
                            {pkg.extraDeliverables.map((extra, idx) => (
                              <li
                                key={idx}
                                className={`flex items-start gap-2 text-[13px] leading-[1.4] font-medium ${
                                  isPopular ? 'text-[#F5F2EC]' : 'text-[#011D42]'
                                }`}
                              >
                                <Check
                                  className={`h-3.5 w-3.5 shrink-0 mt-0.5 ${
                                    isPopular ? 'text-[#FECE03]' : 'text-[#011D42]'
                                  }`}
                                  strokeWidth={2.2}
                                  aria-hidden="true"
                                />
                                <span>{extra}</span>
                              </li>
                            ))}
                          </ul>
                        )}

                        <button
                          type="button"
                          onClick={() => toggleScope(pkg.id)}
                          aria-expanded={showExtra}
                          className={`inline-flex items-center gap-1.5 text-[13px] font-bold transition-colors py-1 ${
                            isPopular
                              ? 'text-[#FECE03] hover:text-white'
                              : 'text-[#102D5E] hover:text-[#011D42]'
                          }`}
                        >
                          <span>
                            {showExtra
                              ? 'Show less'
                              : `+ ${pkg.extraDeliverables.length} more deliverables`}
                          </span>
                          <ChevronDown
                            className={`h-3.5 w-3.5 transition-transform duration-200 ${
                              showExtra ? 'rotate-180' : ''
                            }`}
                            strokeWidth={2.2}
                            aria-hidden="true"
                          />
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Single Primary CTA + Inline Scope Link */}
                  <div
                    className={`mt-6 pt-4 border-t flex flex-col items-center gap-2.5 ${
                      isPopular ? 'border-white/18' : 'border-[#011D42]/12'
                    }`}
                  >
                    <a
                      href={getWhatsAppHref(pkg)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`idm-press w-full inline-flex items-center justify-center gap-2 rounded-md pl-3.5 pr-4 py-3 text-[13.5px] font-bold shadow-xs transition-[background-color,color,transform] duration-150 ${
                        isPopular
                          ? 'bg-[#FECE03] hover:bg-white text-[#011D42]'
                          : 'bg-[#011D42] hover:bg-[#102D5E] text-[#FECE03]'
                      }`}
                    >
                      <MessageCircle className="h-4 w-4 shrink-0" strokeWidth={2.1} aria-hidden="true" />
                      <span>Book {pkg.id === 'pro' ? 'Pro Plan' : 'This Plan'}</span>
                    </a>

                    {onOpenConsultation && (
                      <button
                        type="button"
                        onClick={() => onOpenConsultation(pkg.name)}
                        className={`text-[13px] font-bold py-1 underline decoration-2 underline-offset-4 transition-colors ${
                          isPopular
                            ? 'text-[#FFF5BE] hover:text-white decoration-[#FECE03]'
                            : 'text-[#132B5E] hover:text-[#011D42] decoration-[#FECE03]'
                        }`}
                      >
                        Discuss custom scope
                      </button>
                    )}
                  </div>
                </article>
              </div>
            );
          })}
        </div>

        {/* Enterprise Custom Banner */}
        <div className="mt-8 idm-card p-6 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-5">
          <div className="flex items-center gap-4">
            <BrandLogo variant="light" size="md" className="hidden sm:inline-flex" />
            <div>
              <h3 className="font-serif text-[20px] text-[#011D42] font-bold">
                Multi-location brand or custom ERP scope?
              </h3>
              <p className="mt-0.5 text-[14.5px] text-[#132B5E] font-medium">
                Dedicated growth squads for hospital chains, real estate developers, and enterprise software.
              </p>
            </div>
          </div>

          <a
            href="https://wa.me/918519837818?text=Hi%20Sanvika%2C%20I%20need%20a%20custom%20enterprise%20quote%20for%20my%20business"
            target="_blank"
            rel="noopener noreferrer"
            className="idm-press shrink-0 inline-flex items-center gap-1.5 rounded-md bg-[#FECE03] hover:bg-[#011D42] text-[#011D42] hover:text-[#FECE03] pl-4 pr-3.5 py-3 text-[13.5px] font-bold transition-[background-color,color,transform] duration-150"
          >
            <span>Get Custom Quote</span>
            <ArrowRight className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
