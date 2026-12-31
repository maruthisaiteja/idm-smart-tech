import { useRef, useState } from 'react';
import {
  MessageCircle,
  Clock,
  Check,
  ChevronDown,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { POPULAR_GMB_SERVICES, type GmbServiceItem } from '../data/idmContent';
import { SpotlightCard } from './MotionPrimitives';
import { gsap, ScrollTrigger, useGSAP } from '../lib/gsapSetup';

interface QuickGmbServicesProps {
  onOpenConsultation?: (serviceName: string) => void;
}

export function QuickGmbServices({ onOpenConsultation }: QuickGmbServicesProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  useGSAP(
    () => {
      gsap.from('[data-gmb-header]', {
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

      gsap.from('[data-gmb-card]', {
        y: 20,
        opacity: 0,
        duration: 0.5,
        stagger: 0.07,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '[data-gmb-grid]',
          start: 'top 88%',
          once: true,
        },
      });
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
      aria-label="Google Business Profile Solutions"
      className="w-full border-b border-[#011D42]/12 bg-white py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-6 md:px-10">
        {/* Clean Editorial Header */}
        <div
          data-gmb-header
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#011D42]/14"
        >
          <div>
            <span className="font-mono text-[12px] font-semibold text-[#2C4473] tracking-wide">
              Google Business Profile
            </span>
            <h2 className="mt-2 font-serif text-[36px] sm:text-[48px] font-semibold leading-[1.06] tracking-[-0.025em] text-[#011D42]">
              Google Business Profile Solutions
            </h2>
            <p className="mt-3 text-[15.5px] leading-[1.6] text-[#132B5E] max-w-xl">
              Verification, reinstatement, and profile setup — zero monthly lock-in.
            </p>
          </div>
          <div className="font-mono text-[12.5px] font-medium text-[#2C4473] shrink-0">
            Dedicated specialist support
          </div>
        </div>

        {/* 4-Column Sculpted Rounded Cards */}
        <div
          data-gmb-grid
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-10"
        >
          {POPULAR_GMB_SERVICES.map((item) => {
            const isOpen = Boolean(expandedIds[item.id]);

            return (
              <div
                key={item.id}
                data-gmb-card
                className="flex"
              >
                <SpotlightCard className="w-full flex rounded-2xl">
                  <article className="idm-card group flex flex-col justify-between w-full rounded-2xl bg-white p-7 transition-[box-shadow,transform] duration-240 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-0.5">
                    <div>
                      <div className="inline-flex items-center gap-1.5 font-mono text-[12px] font-medium text-[#2C4473] tabular-nums">
                        <Clock className="h-3.5 w-3.5 text-[#011D42]" strokeWidth={1.75} aria-hidden="true" />
                        <span>{item.tat}</span>
                      </div>

                      <h3 className="mt-5 font-serif text-[23px] font-semibold leading-[1.2] text-[#011D42]">
                        {item.title}
                      </h3>

                      <p className="mt-4 text-[14.5px] leading-[1.6] text-[#132B5E]">
                        {item.shortOutcome}
                      </p>

                      {/* Inline Scope Drawer */}
                      <div className="mt-5 pt-4 border-t border-[#011D42]/10">
                        <button
                          type="button"
                          onClick={() => toggleDeliverables(item.id)}
                          aria-expanded={isOpen}
                          className="w-full flex items-center justify-between py-1 text-[13px] font-semibold text-[#011D42] hover:text-[#102D5E] transition-colors"
                        >
                          <span>
                            {isOpen ? 'Hide scope' : 'View scope'}
                          </span>
                          <ChevronDown
                            className={`h-4 w-4 text-[#011D42] transition-transform duration-200 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                            strokeWidth={1.75}
                            aria-hidden="true"
                          />
                        </button>

                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.26, ease: [0.32, 0.72, 0, 1] }}
                              onAnimationComplete={() => ScrollTrigger.refresh()}
                              className="overflow-hidden mt-3 rounded-xl bg-[#FAF8F5] border border-[#011D42]/10"
                            >
                              <ul className="p-3.5 space-y-2">
                                {item.deliverables.map((bullet, idx) => (
                                  <li
                                    key={idx}
                                    className="flex items-start gap-2 text-[13px] leading-[1.45] text-[#011D42] font-medium"
                                  >
                                    <Check
                                      className="h-3.5 w-3.5 text-[#011D42] shrink-0 mt-0.5"
                                      strokeWidth={2}
                                      aria-hidden="true"
                                    />
                                    <span>{bullet}</span>
                                  </li>
                                ))}
                              </ul>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>

                    {/* Clear Action Row */}
                    <div className="mt-7 pt-4 border-t border-[#011D42]/10 flex flex-col items-center gap-2.5">
                      <a
                        href={getWhatsAppHref(item)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="idm-press w-full inline-flex items-center justify-center gap-2 rounded-md bg-[#011D42] hover:bg-[#102D5E] text-[#FECE03] pl-3.5 pr-4 py-3 text-[13.5px] font-semibold transition-[background-color,transform] duration-150"
                      >
                        <MessageCircle className="h-4 w-4 shrink-0" strokeWidth={1.8} aria-hidden="true" />
                        <span>Book via WhatsApp</span>
                      </a>

                      {onOpenConsultation && (
                        <button
                          type="button"
                          onClick={() => onOpenConsultation(item.title)}
                          className="text-[13px] font-semibold text-[#132B5E] hover:text-[#011D42] underline decoration-[#FECE03] decoration-2 underline-offset-4 py-1 transition-colors"
                        >
                          Or schedule callback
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
