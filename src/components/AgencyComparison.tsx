import { useRef, useState } from 'react';
import { CheckCircle2, XCircle, ArrowRight } from 'lucide-react';
import { IDM_VS_TRADITIONAL } from '../data/idmContent';
import { BrandLogo } from './BrandLogo';
import { gsap, useGSAP } from '../lib/gsapSetup';

export function AgencyComparison() {
  const sectionRef = useRef<HTMLElement>(null);
  const [highlightIdmOnly, setHighlightIdmOnly] = useState(false);

  useGSAP(
    () => {
      gsap.from('[data-comp-header]', {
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

      gsap.from('[data-comp-row]', {
        y: 10,
        opacity: 0.85,
        duration: 0.32,
        stagger: 0.04,
        ease: 'expo.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '[data-comp-matrix]',
          start: 'top 97%',
          once: true,
        },
      });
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
      {/* Header + Quick Filter Switch */}
      <div
        data-comp-header
        className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-12"
      >
        <div>
          <p className="font-sans text-[12.5px] uppercase tracking-[0.09em] text-[#102D5E] font-bold">
            Agency Standards
          </p>
          <h2 className="mt-2 font-serif text-[32px] sm:text-[42px] font-bold leading-[1.12] tracking-[-0.02em] text-[#011D42]">
            Why ambitious brands switch to IDM Smart Tech
          </h2>
        </div>

        <div className="inline-flex rounded-lg bg-[#F3EFE8] p-1 self-start md:self-auto shrink-0 ring-1 ring-[#011D42]/10">
          <button
            type="button"
            onClick={() => setHighlightIdmOnly(false)}
            className={`idm-press whitespace-nowrap shrink-0 rounded-md px-3.5 py-2 text-[13px] font-bold transition-[background-color,color,transform] duration-150 ${
              !highlightIdmOnly
                ? 'bg-[#011D42] text-white shadow-xs'
                : 'text-[#132B5E] hover:text-[#011D42]'
            }`}
          >
            Side-by-Side (5)
          </button>
          <button
            type="button"
            onClick={() => setHighlightIdmOnly(true)}
            className={`idm-press whitespace-nowrap shrink-0 rounded-md px-3.5 py-2 text-[13px] font-bold transition-[background-color,color,transform] duration-150 ${
              highlightIdmOnly
                ? 'bg-[#011D42] text-[#FECE03] shadow-xs'
                : 'text-[#132B5E] hover:text-[#011D42]'
            }`}
          >
            IDM Edge Only
          </button>
        </div>
      </div>

      {/* Comparison Matrix Container */}
      <div data-comp-matrix className="idm-card overflow-hidden">
        {/* Desktop Header */}
        <div className="hidden md:grid md:grid-cols-12 gap-4 bg-[#011D42] px-8 py-4 text-[12.5px] font-sans tracking-[0.08em] uppercase items-center">
          <div className="md:col-span-3 text-[#FAF8F5] font-bold">Standard</div>
          <div
            className={`${
              highlightIdmOnly ? 'md:col-span-9' : 'md:col-span-5'
            } text-white flex items-center gap-2.5 font-bold`}
          >
            <BrandLogo variant="dark-badge" size="xs" />
            <span>IDM Smart Tech</span>
            <span className="rounded-sm bg-[#FECE03] text-[#011D42] px-2.5 py-0.5 text-[12px] font-extrabold">
              Senior Operators
            </span>
          </div>
          {!highlightIdmOnly && (
            <div className="md:col-span-4 text-[#FAF8F5] font-semibold">Typical Agencies</div>
          )}
        </div>

        {/* Rows */}
        <div className="divide-y divide-[#011D42]/12">
          {IDM_VS_TRADITIONAL.map((item, idx) => (
            <div
              key={idx}
              data-comp-row
              className="grid grid-cols-1 md:grid-cols-12 gap-3.5 md:gap-6 px-6 py-5 md:px-8 items-center hover:bg-[#FFFBEB] transition-colors duration-150"
            >
              <div className="md:col-span-3">
                <span className="font-serif text-[18px] font-bold text-[#011D42]">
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
                  strokeWidth={2}
                  aria-hidden="true"
                />
                <p className="text-[14.5px] leading-[1.5] text-[#011D42] font-bold">
                  {item.idmAdvantage}
                </p>
              </div>

              {!highlightIdmOnly && (
                <div className="md:col-span-4 flex items-center gap-2.5 text-[#132B5E]">
                  <XCircle className="h-4 w-4 text-[#132B5E] shrink-0" strokeWidth={2} aria-hidden="true" />
                  <p className="text-[14px] leading-[1.5] font-medium">
                    {item.traditionalLimitation}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Footer CTA Strip */}
        <div className="border-t border-[#011D42]/12 bg-[#FAF8F5] px-6 sm:px-8 py-4.5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[14.5px] text-[#011D42] font-semibold">
            Month-to-month merit — stay because your metrics grow, never due to lock-in.
          </p>
          <a
            href="#packages"
            className="idm-press shrink-0 inline-flex items-center gap-1.5 rounded-md bg-[#011D42] hover:bg-[#102D5E] text-[#FECE03] pl-4 pr-3.5 py-2.5 text-[13px] font-bold transition-[background-color,transform] duration-150"
          >
            <span>Compare INR Plans</span>
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={2.2} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
