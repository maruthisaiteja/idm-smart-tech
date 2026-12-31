import { useRef, useState, type ComponentType } from 'react';
import {
  ShieldAlert,
  Video,
  MapPin,
  TrendingUp,
  MessageCircle,
  Clock,
  Check,
  ArrowRight,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { GROWTH_FINDER_OPTIONS, type GrowthFinderOption } from '../data/idmContent';
import { gsap, useGSAP } from '../lib/gsapSetup';

interface GrowthFinderBarProps {
  onOpenConsultation: (topic: string) => void;
}

const OPTION_ICONS: Record<string, ComponentType<{ className?: string; strokeWidth?: number }>> = {
  suspended: ShieldAlert,
  verification: Video,
  'map-rank': MapPin,
  'scale-leads': TrendingUp,
};

export function GrowthFinderBar({ onOpenConsultation }: GrowthFinderBarProps) {
  const [selectedId, setSelectedId] = useState<string>(GROWTH_FINDER_OPTIONS[0].id);
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('[data-finder-card]', {
          y: 22,
          opacity: 0,
          duration: 0.55,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 88%',
            once: true,
          },
        });
      });
      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  const active: GrowthFinderOption =
    GROWTH_FINDER_OPTIONS.find((opt) => opt.id === selectedId) ?? GROWTH_FINDER_OPTIONS[0];

  const ActiveIcon = OPTION_ICONS[active.id] ?? TrendingUp;

  const whatsappHref = `https://wa.me/918519837818?text=${encodeURIComponent(
    active.whatsappMessage
  )}`;

  return (
    <section
      ref={sectionRef}
      aria-label="Interactive Growth and Fix Finder"
      className="mx-auto max-w-[1240px] px-6 md:px-10 pt-14 md:pt-16 pb-4"
    >
      <div data-finder-card className="idm-card overflow-hidden p-5 sm:p-7 md:p-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-[#011D42]/10">
          <div>
            <h2 className="font-serif text-[23px] sm:text-[27px] font-semibold leading-tight text-[#011D42]">
              Find your exact growth fix in seconds
            </h2>
            <p className="mt-1 text-[14.5px] text-[#132B5E] font-medium">
              Select your current bottleneck to see the fastest recommended INR solution.
            </p>
          </div>

          <span className="inline-flex items-center gap-2 self-start lg:self-auto font-mono text-[12.5px] font-medium text-[#2C4473]">
            <Clock className="h-3.5 w-3.5 text-[#011D42]" strokeWidth={1.75} aria-hidden="true" />
            <span>Tailored scope · Zero lock-in</span>
          </span>
        </div>

        {/* OriginKit Bouncing Dot Tabs Selection Strip */}
        <div
          role="tablist"
          aria-label="Choose your business priority"
          className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3"
        >
          {GROWTH_FINDER_OPTIONS.map((option) => {
            const Icon = OPTION_ICONS[option.id] ?? MapPin;
            const isSelected = option.id === active.id;

            return (
              <button
                key={option.id}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => setSelectedId(option.id)}
                className={`idm-press relative rounded-lg px-4 py-3.5 text-left flex items-center gap-3 border transition-[background-color,color,border-color,box-shadow,transform] duration-240 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                  isSelected
                    ? 'bg-[#011D42] text-white border-[#011D42] shadow-sm'
                    : 'bg-[#FAF8F5] text-[#011D42] border-[#011D42]/12 hover:bg-[#FFFBEB] hover:border-[#011D42]/30'
                }`}
              >
                <span
                  className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md transition-colors duration-200 ${
                    isSelected
                      ? 'bg-[#FECE03] text-[#011D42]'
                      : 'bg-white text-[#011D42] ring-1 ring-[#011D42]/10'
                  }`}
                >
                  <Icon className="h-4 w-4" strokeWidth={1.85} aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span
                    className={`block text-[12px] font-sans font-medium ${
                      isSelected ? 'text-[#FFF5BE]' : 'text-[#2C4473]'
                    }`}
                  >
                    {option.shortTag}
                  </span>
                  <span className="block text-[14.5px] font-semibold truncate">{option.label}</span>
                </span>

                {/* Active Gliding Indicator Dot */}
                <span
                  aria-hidden="true"
                  className={`h-2 w-2 rounded-full transition-[transform,opacity,background-color] duration-250 ease-[cubic-bezier(0.3,0.7,0.3,1)] ${
                    isSelected ? 'scale-100 opacity-100 bg-[#FECE03]' : 'scale-0 opacity-0 bg-[#011D42]'
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Dynamic Recommendation Output */}
        <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={active.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.22, ease: [0.32, 0.72, 0, 1] }}
          className="mt-5 rounded-lg bg-[#FAF8F5] text-[#011D42] border border-[#011D42]/14 p-6 md:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
        >
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-[#FECE03] text-[#011D42] shrink-0">
                <ActiveIcon className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              </span>
              <h3 className="font-serif text-[22px] sm:text-[26px] font-semibold text-[#011D42]">
                {active.recommendedTitle}
              </h3>
              <span className="rounded-sm bg-[#FFF5BE] px-2.5 py-0.5 font-mono text-[12.5px] font-semibold text-[#011D42] tabular-nums">
                {active.timeline}
              </span>
            </div>

            <p className="mt-3 text-[15px] leading-[1.6] text-[#132B5E] max-w-2xl">
              {active.outcomeSummary}
            </p>

            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
              {active.proofBullets.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#011D42]"
                >
                  <Check className="h-4 w-4 text-[#011D42] shrink-0" strokeWidth={2} aria-hidden="true" />
                  <span>{item}</span>
                </span>
              ))}
            </div>
          </div>

          <div className="shrink-0 flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-3 border-t lg:border-t-0 lg:border-l border-[#011D42]/12 pt-5 lg:pt-0 lg:pl-7">
            <div className="lg:text-right">
              <div className="font-sans text-[12.5px] text-[#2C4473] font-medium">
                Upfront investment
              </div>
              <div className="font-serif text-[32px] font-semibold leading-none text-[#011D42] tabular-nums mt-1">
                {active.priceInr}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="idm-press inline-flex items-center justify-center gap-2 rounded-md bg-[#011D42] hover:bg-[#102D5E] text-[#FECE03] pl-3.5 pr-4 py-3 text-[13.5px] font-semibold transition-[background-color,color,transform] duration-150"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={1.85} aria-hidden="true" />
                <span>Start on WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={() => onOpenConsultation(active.consultationTopic)}
                className="idm-press inline-flex items-center justify-center gap-1.5 rounded-md bg-white hover:bg-[#FFFBEB] text-[#011D42] ring-1 ring-[#011D42]/15 pl-4 pr-3.5 py-3 text-[13.5px] font-semibold transition-[background-color,transform] duration-150"
              >
                <span>Request callback</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.85} aria-hidden="true" />
              </button>
            </div>
          </div>
        </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
