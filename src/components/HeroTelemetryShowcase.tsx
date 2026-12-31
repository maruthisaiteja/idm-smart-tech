import { useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { RollingCounter, SpotlightCard } from './MotionPrimitives';

type TelemetryKey = 'maps' | 'ads' | 'gmb';

interface TelemetryChannel {
  id: TelemetryKey;
  tabLabel: string;
  headlineMetric: string;
  comparisonNote: string;
  seriesLabel: string;
  pathD: string;
  areaD: string;
  endPoint: { x: number; y: number };
  axisLabels: string[];
  proofPoints: { title: string; detail: string }[];
  actionText: string;
  actionHref: string;
  serviceSlug: string;
}

const CHANNELS: TelemetryChannel[] = [
  {
    id: 'maps',
    tabLabel: 'Map Pack',
    headlineMetric: '+287%',
    comparisonNote: 'Maps direction & call volume vs quarter prior',
    seriesLabel: 'Top 3 map pack coverage across pins',
    pathD: 'M 18 142 C 98 134, 178 104, 260 76 C 344 48, 424 28, 502 18',
    areaD: 'M 18 142 C 98 134, 178 104, 260 76 C 344 48, 424 28, 502 18 L 502 158 L 18 158 Z',
    endPoint: { x: 502, y: 18 },
    axisLabels: ['Month 1', 'Month 2', 'Month 3'],
    proofPoints: [
      { title: '13×13 Geo-Grid Coverage', detail: 'Hyper-local pin tracking across city zones' },
      { title: '30 Monthly Citations', detail: 'Consistent NAP authority & local schema' },
      { title: 'Automated Review Flow', detail: 'Higher velocity without policy flags' },
    ],
    actionText: 'Explore Local SEO',
    actionHref: '#/services/local-seo',
    serviceSlug: 'local-seo',
  },
  {
    id: 'ads',
    tabLabel: 'Paid Ads',
    headlineMetric: '5.2x',
    comparisonNote: 'Blended ROAS across Google & Meta lead sprints',
    seriesLabel: 'Direct WhatsApp attribution',
    pathD: 'M 18 146 C 106 124, 188 94, 266 72 C 352 46, 428 32, 502 22',
    areaD: 'M 18 146 C 106 124, 188 94, 266 72 C 352 46, 428 32, 502 22 L 502 158 L 18 158 Z',
    endPoint: { x: 502, y: 22 },
    axisLabels: ['Sprint 1', 'Sprint 2', 'Sprint 3'],
    proofPoints: [
      { title: 'High-Intent Search & Meta', detail: 'Negative keyword discipline & creative testing' },
      { title: 'Conversion Landing Pages', detail: 'Sub-2s pages engineered for buyer action' },
      { title: 'Instant WhatsApp Routing', detail: 'Zero lead leakage between click and sales' },
    ],
    actionText: 'Explore Google Ads',
    actionHref: '#/services/google-ads',
    serviceSlug: 'google-ads',
  },
  {
    id: 'gmb',
    tabLabel: 'GBP Recovery',
    headlineMetric: '48 hrs',
    comparisonNote: 'Typical turnaround for verification & appeal fixes',
    seriesLabel: 'Policy recovery & verification support',
    pathD: 'M 18 148 C 92 146, 146 88, 248 46 C 334 20, 420 16, 502 16',
    areaD: 'M 18 148 C 92 146, 146 88, 248 46 C 334 20, 420 16, 502 16 L 502 158 L 18 158 Z',
    endPoint: { x: 502, y: 16 },
    axisLabels: ['Audit', 'Appeal', 'Live'],
    proofPoints: [
      { title: 'Live Video Rehearsal', detail: 'Signage & proof checklist before recording' },
      { title: 'Forensic Reinstatement', detail: 'Official policy dossier & direct escalation' },
      { title: 'Transparent Scope', detail: 'Tailored intervention, zero hidden fees' },
    ],
    actionText: 'Explore GBP Solutions',
    actionHref: '#gmb-services',
    serviceSlug: 'local-seo',
  },
];

interface HeroTelemetryShowcaseProps {
  onNavigateService?: (slug: string) => void;
  onScrollToSection?: (sectionId: string) => void;
}

export function HeroTelemetryShowcase({
  onNavigateService,
  onScrollToSection,
}: HeroTelemetryShowcaseProps) {
  const [activeId, setActiveId] = useState<TelemetryKey>('maps');
  const current = CHANNELS.find((c) => c.id === activeId) ?? CHANNELS[0];

  const handleActionClick = () => {
    if (current.actionHref.startsWith('#gmb-services') && onScrollToSection) {
      onScrollToSection('gmb-services');
      return;
    }
    if (onNavigateService) {
      onNavigateService(current.serviceSlug);
    }
  };

  return (
    <SpotlightCard
      tone="light"
      className="rounded-2xl bg-white text-[#011D42] p-5 sm:p-7 lg:p-8 shadow-[var(--shadow-surface-hover)] ring-1 ring-[#011D42]/12"
    >
      <div data-hero-stage>
        {/* Console Chrome: Brand Seal + Interactive Mode Switcher */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#011D42]/10">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FAF8F5] ring-1 ring-[#011D42]/10 p-1.5 shadow-xs">
              <img
                src="./idm-logo.png"
                alt="IDM Smart Tech Emblem"
                className="h-full w-full object-contain"
              />
            </div>
            <div>
              <div className="font-sans text-[14px] font-semibold text-[#011D42] leading-tight">
                Client Growth Telemetry
              </div>
              <div className="font-sans text-[13px] text-[#2C4473] leading-tight mt-0.5">
                Hyderabad &amp; global accounts · Live channel benchmarks
              </div>
            </div>
          </div>

          {/* High-Contrast Segmented Console Tabs with Shared Spring Pill */}
          <div
            role="tablist"
            aria-label="Inspect IDM delivery outcomes"
            className="inline-flex self-start sm:self-auto rounded-xl bg-[#F3EFE8] p-1 ring-1 ring-[#011D42]/10"
          >
            {CHANNELS.map((item) => {
              const active = item.id === current.id;
              return (
                <button
                  key={item.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setActiveId(item.id)}
                  className={`idm-press relative whitespace-nowrap rounded-lg px-3.5 py-1.5 text-[13px] font-semibold transition-transform duration-150 ${
                    active ? 'text-[#FECE03]' : 'text-[#132B5E] hover:text-[#011D42]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="telemetry-active-tab"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-lg bg-[#011D42] shadow-xs"
                    />
                  )}
                  <span className="relative z-10">{item.tabLabel}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Dual-Pane Architectural Console */}
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.24, ease: [0.32, 0.72, 0, 1] }}
            className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
          >
          {/* Left: Metric + Beacon Tethered Proof Spine */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-5">
            <div>
              <div className="inline-block font-serif text-[46px] sm:text-[54px] font-semibold leading-none tracking-tight text-[#011D42] tabular-nums border-b-4 border-[#FECE03] pb-1">
                {current.headlineMetric}
              </div>
              <p className="mt-3 text-[15px] font-medium leading-[1.5] text-[#132B5E]">
                {current.comparisonNote}
              </p>
            </div>

            {/* Beacon-Inspired Tethered Node List */}
            <div className="relative pl-5 border-l border-[#011D42]/15 space-y-3.5">
              {current.proofPoints.map((pt) => (
                <div key={pt.title} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full bg-[#FECE03] ring-2 ring-[#011D42]"
                  />
                  <div className="text-[14px] font-semibold text-[#011D42] leading-snug">
                    {pt.title}
                  </div>
                  <div className="text-[13px] text-[#2C4473] leading-snug mt-0.5">
                    {pt.detail}
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-1 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={handleActionClick}
                className="idm-press inline-flex items-center gap-2 rounded-md bg-[#011D42] hover:bg-[#102D5E] text-[#FECE03] pl-4 pr-3.5 py-2.5 text-[13.5px] font-semibold transition-[background-color,transform] duration-200"
              >
                <span>{current.actionText}</span>
                <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              </button>

              {onNavigateService && (
                <button
                  type="button"
                  onClick={() => onNavigateService(current.serviceSlug)}
                  className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#011D42] hover:text-[#102D5E] underline decoration-[#FECE03] decoration-2 underline-offset-4"
                >
                  <span>Full breakdown</span>
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          {/* Right: Kinetic SVG Trajectory Canvas */}
          <div className="lg:col-span-7 rounded-xl bg-[#FAF8F5] p-5 sm:p-6 ring-1 ring-[#011D42]/10 flex flex-col justify-between">
            <div className="flex items-center justify-between gap-4">
              <span className="text-[13.5px] font-semibold text-[#011D42]">
                {current.seriesLabel}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF5BE] px-2.5 py-0.5 text-[12px] text-[#011D42] font-semibold shrink-0 tabular-nums">
                <span className="h-2 w-2 rounded-full bg-[#011D42]" />
                <span>Verified curve</span>
              </span>
            </div>

            <div className="mt-4">
              <svg
                key={current.id}
                viewBox="0 0 520 170"
                className="w-full h-[155px] sm:h-[175px] overflow-visible"
                role="img"
                aria-label={current.seriesLabel}
              >
                <line
                  x1="0"
                  y1="28"
                  x2="520"
                  y2="28"
                  stroke="rgba(1, 29, 66, 0.10)"
                  strokeDasharray="3 4"
                />
                <line
                  x1="0"
                  y1="92"
                  x2="520"
                  y2="92"
                  stroke="rgba(1, 29, 66, 0.10)"
                  strokeDasharray="3 4"
                />
                <line x1="0" y1="158" x2="520" y2="158" stroke="rgba(1, 29, 66, 0.18)" />

                <defs>
                  <linearGradient id="idmLightChartWash" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#FECE03" stopOpacity="0.36" />
                    <stop offset="100%" stopColor="#FECE03" stopOpacity="0.0" />
                  </linearGradient>
                </defs>

                <path
                  d={current.areaD}
                  fill="url(#idmLightChartWash)"
                />
                <path
                  d={current.pathD}
                  fill="none"
                  stroke="#011D42"
                  strokeWidth="3"
                  strokeLinecap="round"
                  className="idm-path-draw"
                />

                <circle
                  cx={current.endPoint.x}
                  cy={current.endPoint.y}
                  r="7"
                  fill="#FECE03"
                  stroke="#011D42"
                  strokeWidth="3"
                />
              </svg>

              <div className="mt-2 flex items-center justify-between text-[12.5px] font-medium text-[#2C4473] tabular-nums">
                {current.axisLabels.map((lbl) => (
                  <span key={lbl}>{lbl}</span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
      </div>
    </SpotlightCard>
  );
}

/**
 * OriginKit Stats-01 Inspired Baseline Counter Strip for Hero Bottom
 */
export function HeroMetricBaseline({
  stats,
}: {
  stats: { value: string; label: string }[];
}) {
  return (
    <div className="mt-8 md:mt-10 border-y border-[#011D42]/12 py-5 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:divide-x lg:divide-[#011D42]/12">
      {stats.map((stat, idx) => (
        <div key={stat.label} className={idx > 0 ? 'lg:pl-8' : ''}>
          <div className="font-serif text-[32px] sm:text-[38px] font-semibold leading-none text-[#011D42]">
            <RollingCounter value={stat.value} />
          </div>
          <div className="mt-2 font-sans text-[13.5px] font-medium text-[#132B5E]">
            {stat.label}
          </div>
        </div>
      ))}
    </div>
  );
}
