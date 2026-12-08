import { useState, type ComponentType } from 'react';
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
import { GROWTH_FINDER_OPTIONS, type GrowthFinderOption } from '../data/idmContent';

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

  const active: GrowthFinderOption =
    GROWTH_FINDER_OPTIONS.find((opt) => opt.id === selectedId) ?? GROWTH_FINDER_OPTIONS[0];

  const ActiveIcon = OPTION_ICONS[active.id] ?? TrendingUp;

  const whatsappHref = `https://wa.me/918519837818?text=${encodeURIComponent(
    active.whatsappMessage
  )}`;

  return (
    <section
      aria-label="Interactive Growth and Fix Finder"
      className="mx-auto max-w-[1240px] px-6 md:px-10 pt-14 md:pt-16 pb-4"
    >
      <div className="idm-card overflow-hidden p-5 sm:p-7 md:p-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-[#011D42]/12">
          <div>
            <h2 className="font-serif text-[23px] sm:text-[27px] font-bold leading-tight text-[#011D42]">
              Find your exact growth fix in seconds
            </h2>
            <p className="mt-1 text-[14.5px] text-[#132B5E] font-medium">
              Select your current bottleneck to see the fastest recommended INR solution.
            </p>
          </div>

          <span className="inline-flex items-center gap-2 self-start lg:self-auto rounded-md bg-[#FFF5BE] px-3 py-1.5 font-sans text-[12.5px] font-bold text-[#011D42]">
            <Clock className="h-3.5 w-3.5 text-[#011D42]" strokeWidth={2.2} aria-hidden="true" />
            <span>Fixed INR scope · Zero retainers needed for GMB fixes</span>
          </span>
        </div>

        {/* 4 Interactive Bottleneck Selector Chips */}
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
                className={`idm-press rounded-lg px-4 py-3.5 text-left flex items-center gap-3 border transition-[background-color,color,border-color,box-shadow,transform] duration-200 ease-out ${
                  isSelected
                    ? 'bg-[#011D42] text-white border-[#011D42] shadow-md'
                    : 'bg-[#FAF8F5] text-[#011D42] border-[#011D42]/15 hover:bg-[#FFFBEB] hover:border-[#011D42]/35'
                }`}
              >
                <span
                  className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md ${
                    isSelected
                      ? 'bg-[#FECE03] text-[#011D42]'
                      : 'bg-white text-[#011D42] shadow-xs ring-1 ring-[#011D42]/10'
                  }`}
                >
                  <Icon className="h-4 w-4" strokeWidth={2.1} aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span
                    className={`block text-[12px] font-sans uppercase tracking-wider font-bold ${
                      isSelected ? 'text-[#FECE03]' : 'text-[#132B5E]'
                    }`}
                  >
                    {option.shortTag}
                  </span>
                  <span className="block text-[14.5px] font-bold truncate">{option.label}</span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Dynamic Recommendation Output */}
        <div
          key={active.id}
          className="mt-5 rounded-lg bg-[#011D42] text-white p-6 md:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-6 transition-opacity duration-200 ease-out"
        >
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-[#FECE03] text-[#011D42] shrink-0">
                <ActiveIcon className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
              </span>
              <h3 className="font-serif text-[22px] sm:text-[26px] font-bold text-white">
                {active.recommendedTitle}
              </h3>
              <span className="rounded-md bg-white/15 px-3 py-1 font-sans text-[12.5px] font-bold text-[#FECE03] tabular-nums">
                {active.timeline}
              </span>
            </div>

            <p className="mt-3 text-[15px] leading-[1.6] text-[#F5F2EC] max-w-2xl font-medium">
              {active.outcomeSummary}
            </p>

            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
              {active.proofBullets.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-white"
                >
                  <Check className="h-4 w-4 text-[#FECE03] shrink-0" strokeWidth={2.3} aria-hidden="true" />
                  <span>{item}</span>
                </span>
              ))}
            </div>
          </div>

          <div className="shrink-0 flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-3 border-t lg:border-t-0 lg:border-l border-white/18 pt-5 lg:pt-0 lg:pl-7">
            <div className="lg:text-right">
              <div className="font-sans text-[12px] uppercase tracking-wider text-[#FFF5BE] font-semibold">
                Upfront Investment
              </div>
              <div className="font-serif text-[32px] font-bold leading-none text-[#FECE03] tabular-nums mt-1">
                {active.priceInr}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="idm-press inline-flex items-center justify-center gap-2 rounded-md bg-[#FECE03] hover:bg-white text-[#011D42] pl-3.5 pr-4 py-3 text-[13.5px] font-bold transition-[background-color,color,transform] duration-150"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={2.1} aria-hidden="true" />
                <span>Start on WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={() => onOpenConsultation(active.consultationTopic)}
                className="idm-press inline-flex items-center justify-center gap-1.5 rounded-md bg-white/15 hover:bg-white/25 text-white pl-4 pr-3.5 py-3 text-[13.5px] font-semibold transition-[background-color,transform] duration-150"
              >
                <span>Request Callback</span>
                <ArrowRight className="h-4 w-4" strokeWidth={2.1} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
