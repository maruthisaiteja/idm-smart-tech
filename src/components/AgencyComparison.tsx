import { useRef, useState } from 'react';
import { CheckCircle2, XCircle, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { IDM_VS_TRADITIONAL } from '../data/idmContent';
import { BrandLogo } from './BrandLogo';
import { HighlightGrid } from './MotionPrimitives';
import { gsap, useGSAP } from '../lib/gsapSetup';

export function AgencyComparison() {
  const sectionRef = useRef<HTMLElement>(null);
  const [highlightIdmOnly, setHighlightIdmOnly] = useState(false);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('[data-comp-header]', {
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

        gsap.from('[data-comp-row]', {
          y: 16,
          opacity: 0,
          duration: 0.44,
          stagger: 0.06,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '[data-comp-matrix]',
            start: 'top 88%',
            once: true,
          },
        });
      });
      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="comparison"
      aria-label="IDM Smart Tech vs Traditional Agencies"
      className="mx-auto max-w-[1240px] px-6 md:px-10 py-16 md:py-24"
    >
      {/* Header + Switch */}
      <div
        data-comp-header
        className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-12"
      >
        <div>
          <h2 className="font-serif text-[32px] sm:text-[42px] font-semibold leading-[1.12] tracking-[-0.02em] text-[#011D42]">
            Why ambitious brands switch to IDM Smart Tech
          </h2>
          <p className="mt-2.5 text-[15px] text-[#132B5E] font-medium max-w-xl">
            Zero lock-in contracts, direct senior engineers, and accountable local growth metrics.
          </p>
        </div>

        <div className="inline-flex rounded-lg bg-[#F3EFE8] p-1 self-start md:self-auto shrink-0 ring-1 ring-[#011D42]/10">
          <button
            type="button"
            onClick={() => setHighlightIdmOnly(false)}
            className={`idm-press relative whitespace-nowrap shrink-0 rounded-md px-3.5 py-2 text-[13px] font-semibold transition-transform duration-150 ${
              !highlightIdmOnly ? 'text-white' : 'text-[#132B5E] hover:text-[#011D42]'
            }`}
          >
            {!highlightIdmOnly && (
              <motion.span
                layoutId="comp-mode-pill"
                transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                className="absolute inset-0 rounded-md bg-[#011D42] shadow-xs"
              />
            )}
            <span className="relative z-10">Side-by-Side</span>
          </button>
          <button
            type="button"
            onClick={() => setHighlightIdmOnly(true)}
            className={`idm-press relative whitespace-nowrap shrink-0 rounded-md px-3.5 py-2 text-[13px] font-semibold transition-transform duration-150 ${
              highlightIdmOnly ? 'text-[#FECE03]' : 'text-[#132B5E] hover:text-[#011D42]'
            }`}
          >
            {highlightIdmOnly && (
              <motion.span
                layoutId="comp-mode-pill"
                transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                className="absolute inset-0 rounded-md bg-[#011D42] shadow-xs"
              />
            )}
            <span className="relative z-10">IDM Edge Only</span>
          </button>
        </div>
      </div>

      {/* Matrix Container */}
      <div data-comp-matrix className="idm-card overflow-hidden">
        {/* Desktop Header */}
        <div className="hidden md:grid md:grid-cols-12 gap-4 bg-[#F3EFE8] border-b border-[#011D42]/14 px-8 py-4 text-[13px] font-sans items-center">
          <div className="md:col-span-3 text-[#011D42] font-bold">Standard</div>
          <div
            className={`${
              highlightIdmOnly ? 'md:col-span-9' : 'md:col-span-5'
            } text-[#011D42] flex items-center gap-2.5 font-bold`}
          >
            <BrandLogo variant="light" size="xs" />
            <span>IDM Smart Tech</span>
            <span className="rounded-sm bg-[#FFF5BE] px-2 py-0.5 font-mono text-[11.5px] text-[#011D42] font-semibold">
              Senior Operators
            </span>
          </div>
          {!highlightIdmOnly && (
            <div className="md:col-span-4 text-[#2C4473] font-semibold">Typical Agencies</div>
          )}
        </div>

        {/* Gliding Row Highlights via VengeanceUI HighlightGrid */}
        <HighlightGrid className="divide-y divide-[#011D42]/10">
          {IDM_VS_TRADITIONAL.map((item, idx) => (
            <div
              key={idx}
              data-comp-row
              data-highlight-item
              className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-3.5 md:gap-6 px-6 py-5 md:px-8 items-center transition-colors duration-150"
            >
              <div className="md:col-span-3">
                <span className="font-serif text-[18px] font-semibold text-[#011D42]">
                  {item.dimension}
                </span>
              </div>

              <div
                className={`${
                  highlightIdmOnly ? 'md:col-span-9' : 'md:col-span-5'
                } flex items-center gap-3`}
              >
                <CheckCircle2
                  className="h-5 w-5 text-[#011D42] fill-[#FECE03] shrink-0"
                  strokeWidth={1.85}
                  aria-hidden="true"
                />
                <p className="text-[14.5px] leading-[1.5] text-[#011D42] font-semibold">
                  {item.idmAdvantage}
                </p>
              </div>

              {!highlightIdmOnly && (
                <div className="md:col-span-4 flex items-center gap-2.5 text-[#2C4473]">
                  <XCircle className="h-4 w-4 text-[#2C4473] shrink-0" strokeWidth={1.75} aria-hidden="true" />
                  <p className="text-[14px] leading-[1.5] font-medium">
                    {item.traditionalLimitation}
                  </p>
                </div>
              )}
            </div>
          ))}
        </HighlightGrid>

        {/* Footer CTA Strip */}
        <div className="border-t border-[#011D42]/10 bg-[#FAF8F5] px-6 sm:px-8 py-4.5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[14.5px] text-[#011D42] font-medium">
            Month-to-month merit — stay because your metrics grow, never due to lock-in.
          </p>
          <a
            href="#packages"
            className="idm-press shrink-0 inline-flex items-center gap-1.5 rounded-md bg-[#011D42] hover:bg-[#102D5E] text-[#FECE03] pl-4 pr-3.5 py-2.5 text-[13px] font-semibold transition-[background-color,transform] duration-150"
          >
            <span>Compare INR plans</span>
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
