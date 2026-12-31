import { useRef, useState } from 'react';
import { ChevronDown, MessageCircle, ArrowRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { FAQS } from '../data/idmContent';
import { gsap, ScrollTrigger, useGSAP } from '../lib/gsapSetup';

export function FaqAccordion() {
  const [openId, setOpenId] = useState<string | null>(FAQS[0]?.id || null);
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from('[data-faq-left]', {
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

      gsap.from('[data-faq-item]', {
        y: 14,
        opacity: 0,
        duration: 0.42,
        stagger: 0.05,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '[data-faq-list]',
          start: 'top 88%',
          once: true,
        },
      });
    },
    { scope: sectionRef }
  );

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
    requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
  };

  return (
    <section
      ref={sectionRef}
      id="faq"
      aria-label="Frequently Asked Questions"
      className="w-full bg-[#FAF8F5] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1240px] px-6 md:px-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Left Context */}
        <div data-faq-left className="lg:col-span-4 space-y-6">
          <div>
            <h2 className="font-serif text-[32px] sm:text-[42px] font-semibold leading-[1.12] tracking-[-0.02em] text-[#011D42]">
              Frequently Asked Questions
            </h2>
            <p className="mt-3 text-[15px] leading-[1.6] text-[#132B5E] font-medium">
              Straightforward policies around Maps timelines, month-to-month contracts, and custom builds.
            </p>
          </div>

          <div className="idm-card p-5 space-y-2.5">
            <h3 className="font-serif text-[18px] font-semibold text-[#011D42]">
              Have an unlisted question?
            </h3>
            <p className="text-[13.5px] text-[#132B5E] leading-[1.55] font-medium">
              Message Co-Founder Bantaram Sanvika directly for an honest project timeline.
            </p>
            <a
              href="https://wa.me/918519837818?text=Hi%20Sanvika%2C%20I%20have%20a%20question%20regarding%20IDM%20services"
              target="_blank"
              rel="noopener noreferrer"
              className="idm-press inline-flex items-center gap-2 rounded-md bg-[#F3EFE8] hover:bg-[#011D42] text-[#011D42] hover:text-[#FECE03] pl-3.5 pr-4 py-2 text-[13px] font-semibold transition-[background-color,transform] duration-150"
            >
              <MessageCircle className="h-4 w-4" strokeWidth={1.85} aria-hidden="true" />
              <span>Chat with Sanvika</span>
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Hairline Interactive Accordion */}
        <div
          data-faq-list
          className="lg:col-span-8 idm-card overflow-hidden divide-y divide-[#011D42]/10"
        >
          {FAQS.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div key={faq.id} data-faq-item>
                <button
                  type="button"
                  onClick={() => toggleItem(faq.id)}
                  aria-expanded={isOpen}
                  className="w-full text-left px-6 py-5 sm:px-7 sm:py-5.5 flex items-center justify-between gap-4 hover:bg-[#FFFBEB] transition-colors duration-150"
                >
                  <h3 className="font-serif text-[18.5px] sm:text-[20px] font-semibold leading-[1.3] text-[#011D42] pr-2">
                    {faq.question}
                  </h3>

                  <span
                    className={`shrink-0 inline-flex h-9 w-9 items-center justify-center rounded-md transition-[transform,background-color,color] duration-200 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                      isOpen
                        ? 'rotate-180 bg-[#011D42] text-[#FECE03]'
                        : 'bg-[#F3EFE8] text-[#011D42]'
                    }`}
                  >
                    <ChevronDown className="h-4 w-4" strokeWidth={1.85} aria-hidden="true" />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.28, ease: [0.32, 0.72, 0, 1] }}
                      onAnimationComplete={() => ScrollTrigger.refresh()}
                      className="overflow-hidden bg-[#FAF8F5]"
                    >
                      <div className="px-6 pb-6 sm:px-7 pt-2 text-[15px] leading-[1.68] text-[#132B5E] font-medium">
                        <p>{faq.answer}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
      </div>
    </section>
  );
}
