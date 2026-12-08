import { useRef, useState } from 'react';
import {
  MessageCircle,
  Clock,
  Check,
  ChevronDown,
  ArrowRight,
} from 'lucide-react';
import { POPULAR_GMB_SERVICES, type GmbServiceItem } from '../data/idmContent';
import { gsap, ScrollTrigger, useGSAP } from '../lib/gsapSetup';

interface QuickGmbServicesProps {
  onOpenConsultation?: (serviceName: string) => void;
}

export function QuickGmbServices({ onOpenConsultation }: QuickGmbServicesProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        {
          isDesktop: '(min-width: 1024px)',
          isMobile: '(max-width: 1023px)',
        },
        (context) => {
          const { isDesktop } = context.conditions as { isDesktop: boolean };

          gsap.from('[data-gmb-header]', {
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

          gsap.from('[data-gmb-card]', {
            y: isDesktop ? 16 : 10,
            opacity: 0.85,
            duration: 0.35,
            stagger: 0.04,
            ease: 'expo.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: '[data-gmb-grid]',
              start: 'top 97%',
              once: true,
            },
          });
        }
      );

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  const toggleDeliverables = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
    requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
  };

  const getWhatsAppHref = (item: GmbServiceItem) => {
    return `https://wa.me/918519837818?text=${encodeURIComponent(item.whatsappMessage)}`;
  };

  return (
    <section
      ref={sectionRef}
      id="gmb-services"
      aria-label="Google Business Profile Speed Fixes"
      className="w-full border-b border-[#011D42]/12 bg-[#FAF8F5] py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1240px] px-6 md:px-10">
        {/* Section Header */}
        <div
          data-gmb-header
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-12"
        >
          <div>
            <p className="font-sans text-[12.5px] uppercase tracking-[0.09em] text-[#102D5E] font-bold">
              Rapid Turnaround Services
            </p>
            <h2 className="mt-2 font-serif text-[32px] sm:text-[42px] font-bold leading-[1.12] tracking-[-0.02em] text-[#011D42]">
              Google Business Profile Speed Fixes
            </h2>
          </div>

          <p className="max-w-[400px] text-[15px] leading-[1.6] text-[#132B5E] font-medium">
            Fixed upfront INR pricing by certified GBP specialists — fast resolution with zero monthly lock-in.
          </p>
        </div>

        {/* 4-Column Cards */}
        <div data-gmb-grid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {POPULAR_GMB_SERVICES.map((item) => {
            const isOpen = Boolean(expandedIds[item.id]);

            return (
              <div key={item.id} data-gmb-card className="group flex">
                <article className="idm-card flex flex-col justify-between w-full p-6 group-hover:-translate-y-1">
                  <div>
                    {/* Turnaround Pill */}
                    <div className="inline-flex items-center gap-1.5 rounded-md bg-[#FFF5BE] px-2.5 py-1 text-[12px] font-sans font-bold text-[#011D42] tabular-nums">
                      <Clock className="h-3.5 w-3.5 text-[#011D42]" strokeWidth={2.2} aria-hidden="true" />
                      <span>{item.tat}</span>
                    </div>

                    <h3 className="mt-4 font-serif text-[21px] font-bold leading-[1.25] text-[#011D42]">
                      {item.title}
                    </h3>

                    {/* Price Block */}
                    <div className="mt-3 flex items-baseline gap-1.5">
                      <span className="font-serif text-[32px] font-bold tracking-tight text-[#011D42] tabular-nums">
                        {item.priceInr}
                      </span>
                      <span className="text-[12.5px] font-sans uppercase tracking-wider text-[#132B5E] font-bold">
                        one-time
                      </span>
                    </div>

                    <p className="mt-3 text-[14.5px] leading-[1.6] text-[#132B5E] font-medium">
                      {item.shortOutcome}
                    </p>

                    {/* Progressive Disclosure Deliverables */}
                    <div className="mt-5 pt-4 border-t border-[#011D42]/12">
                      <button
                        type="button"
                        onClick={() => toggleDeliverables(item.id)}
                        aria-expanded={isOpen}
                        className="w-full flex items-center justify-between py-1 text-[13px] font-bold text-[#011D42] hover:text-[#102D5E] transition-colors"
                      >
                        <span>
                          {isOpen ? 'Hide deliverables' : `See ${item.deliverables.length} deliverables`}
                        </span>
                        <ChevronDown
                          className={`h-4 w-4 text-[#011D42] transition-transform duration-200 ease-out ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          strokeWidth={2.2}
                          aria-hidden="true"
                        />
                      </button>

                      {isOpen && (
                        <ul className="mt-3 rounded-lg bg-[#FAF8F5] p-3.5 space-y-2 border border-[#011D42]/10">
                          {item.deliverables.map((bullet, idx) => (
                            <li
                              key={idx}
                              className="flex items-start gap-2 text-[13px] leading-[1.45] text-[#011D42] font-semibold"
                            >
                              <Check
                                className="h-3.5 w-3.5 text-[#011D42] shrink-0 mt-0.5"
                                strokeWidth={2.4}
                                aria-hidden="true"
                              />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>

                  {/* Single Primary Action + Secondary Callback Link */}
                  <div className="mt-6 pt-4 border-t border-[#011D42]/12 flex flex-col items-center gap-2.5">
                    <a
                      href={getWhatsAppHref(item)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="idm-press w-full inline-flex items-center justify-center gap-2 rounded-md bg-[#011D42] hover:bg-[#102D5E] text-[#FECE03] pl-3.5 pr-4 py-3 text-[13.5px] font-bold shadow-xs transition-[background-color,transform] duration-150"
                    >
                      <MessageCircle className="h-4 w-4 shrink-0" strokeWidth={2.1} aria-hidden="true" />
                      <span>Book via WhatsApp</span>
                    </a>

                    {onOpenConsultation && (
                      <button
                        type="button"
                        onClick={() => onOpenConsultation(item.title)}
                        className="text-[13px] font-bold text-[#132B5E] hover:text-[#011D42] underline decoration-[#FECE03] decoration-2 underline-offset-4 py-1 transition-colors"
                      >
                        Or schedule callback
                      </button>
                    )}
                  </div>
                </article>
              </div>
            );
          })}
        </div>

        {/* Compliance Seal Bar */}
        <div className="mt-8 idm-card p-5 sm:px-7 sm:py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <img
              src="./idm-logo.png"
              alt="IDM Smart Tech Verified"
              className="h-8 w-8 object-contain shrink-0"
            />
            <div className="text-[14px] text-[#011D42]">
              <span className="font-bold">100% White-Hat Google Compliance Guarantee.</span>{' '}
              <span className="text-[#132B5E] font-medium hidden md:inline">
                Strict NDA and multi-factor access protection on every account.
              </span>
            </div>
          </div>

          <a
            href="https://wa.me/918519837818?text=Hi%20IDM%2C%20I%20have%20multi-location%20GMB%20profiles"
            target="_blank"
            rel="noopener noreferrer"
            className="idm-press shrink-0 inline-flex items-center gap-1.5 rounded-md bg-[#FECE03] hover:bg-[#011D42] text-[#011D42] hover:text-[#FECE03] pl-4 pr-3.5 py-2.5 text-[13px] font-bold transition-[background-color,color,transform] duration-150"
          >
            <span>Multi-Location Enquiry</span>
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={2.2} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
