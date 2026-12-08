import { useRef, useState } from 'react';
import { ChevronDown, MessageCircle, ArrowRight } from 'lucide-react';
import { FAQS } from '../data/idmContent';
import { gsap, ScrollTrigger, useGSAP } from '../lib/gsapSetup';

export function FaqAccordion() {
  const [openId, setOpenId] = useState<string | null>(FAQS[0]?.id || null);
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from('[data-faq-left]', {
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

      gsap.from('[data-faq-item]', {
        y: 10,
        opacity: 0.85,
        duration: 0.32,
        stagger: 0.04,
        ease: 'expo.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '[data-faq-list]',
          start: 'top 97%',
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
      className="mx-auto max-w-[1240px] px-6 md:px-10 py-16 md:py-24"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Left Context */}
        <div data-faq-left className="lg:col-span-4">
          <p className="font-sans text-[12.5px] uppercase tracking-[0.09em] text-[#102D5E] font-bold">
            Clear Answers
          </p>
          <h2 className="mt-2 font-serif text-[32px] sm:text-[42px] font-bold leading-[1.12] tracking-[-0.02em] text-[#011D42]">
            Frequently Asked Questions
          </h2>
          <p className="mt-3 text-[15px] leading-[1.6] text-[#132B5E] font-medium">
            Straightforward policies around Maps timelines, month-to-month contracts, and custom builds.
          </p>

          <div className="mt-7 idm-card p-6 space-y-3">
            <h3 className="font-serif text-[19px] font-bold text-[#011D42]">
              Have an unlisted question?
            </h3>
            <p className="text-[14px] text-[#132B5E] leading-[1.55] font-medium">
              Message Co-Founder Bantaram Sanvika directly for an honest project timeline.
            </p>
            <a
              href="https://wa.me/918519837818?text=Hi%20Sanvika%2C%20I%20have%20a%20question%20regarding%20IDM%20services"
              target="_blank"
              rel="noopener noreferrer"
              className="idm-press inline-flex items-center gap-2 rounded-md bg-[#011D42] hover:bg-[#102D5E] text-[#FECE03] pl-3.5 pr-4 py-2.5 text-[13.5px] font-bold transition-[background-color,transform] duration-150"
            >
              <MessageCircle className="h-4 w-4" strokeWidth={2.1} aria-hidden="true" />
              <span>Chat with Sanvika</span>
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={2.2} aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Interactive Accordion */}
        <div
          data-faq-list
          className="lg:col-span-8 idm-card overflow-hidden divide-y divide-[#011D42]/12"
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
                  <h3 className="font-serif text-[18.5px] sm:text-[20px] font-bold leading-[1.3] text-[#011D42] pr-2">
                    {faq.question}
                  </h3>

                  <span
                    className={`shrink-0 inline-flex h-9 w-9 items-center justify-center rounded-md transition-[transform,background-color,color] duration-200 ease-out ${
                      isOpen
                        ? 'rotate-180 bg-[#011D42] text-[#FECE03]'
                        : 'bg-[#F3EFE8] text-[#011D42]'
                    }`}
                  >
                    <ChevronDown className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
                  </span>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 sm:px-7 pt-2 text-[15px] leading-[1.68] text-[#132B5E] font-medium bg-[#FAF8F5]">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
