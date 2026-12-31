import { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { motion } from 'motion/react';
import { gsap, useGSAP } from '../lib/gsapSetup';
import {
  FULL_STACK_PILLARS,
  getServiceEditorialImage,
  SERVICE_LANDING_PAGES,
  TECH_STACK_GROUPS,
  type ServiceCategoryGroup,
} from '../data/servicesData';
import { CornerButton, HighlightGrid, SpotlightCard, TiltCard } from './MotionPrimitives';

interface ServicesHubPageProps {
  onBackHome: () => void;
  onSelectService: (slug: string) => void;
  onOpenConsultation: (topic: string) => void;
}

const GROUPS: ServiceCategoryGroup[] = [
  'All',
  'Search & Growth',
  'Paid Media & Leads',
  'Content & Social',
  'Web, Apps & AI',
];

export function ServicesHubPage({
  onBackHome,
  onSelectService,
  onOpenConsultation,
}: ServicesHubPageProps) {
  const [group, setGroup] = useState<ServiceCategoryGroup>('All');
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.from('[data-hub-card]', {
        y: 20,
        opacity: 0,
        duration: 0.48,
        stagger: 0.05,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '[data-hub-grid]',
          start: 'top 90%',
          once: true,
        },
      });
    },
    { scope: rootRef }
  );

  const items =
    group === 'All'
      ? SERVICE_LANDING_PAGES
      : SERVICE_LANDING_PAGES.filter((s) => s.categoryGroup === group);

  return (
    <div ref={rootRef} className="min-h-screen bg-[#FAF8F5] text-[#011D42]">
      {/* Breadcrumb Bar */}
      <div className="border-b border-[#011D42]/10 bg-white">
        <div className="mx-auto max-w-[1240px] px-6 md:px-10 py-3.5 flex items-center justify-between gap-4">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[13px] font-medium text-[#2C4473]">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-1 hover:text-[#011D42] font-semibold"
            >
              <ArrowLeft className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
              <span>Home</span>
            </button>
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-[#011D42]">Services</span>
          </nav>

          <span className="font-mono text-[12px] text-[#2C4473]">
            Specialized Practice Areas
          </span>
        </div>
      </div>

      {/* Hero Section */}
      <section className="mx-auto max-w-[1240px] px-6 md:px-10 pt-12 md:pt-16 pb-12">
        <div className="max-w-3xl">
          <h1 className="font-serif text-[38px] sm:text-[54px] font-semibold leading-[1.1] tracking-[-0.02em] text-[#011D42]">
            Full-stack digital growth under one roof
          </h1>
          <p className="mt-5 text-[17px] leading-[1.6] text-[#132B5E]">
            Strategy, design, engineering, local search dominance, paid media, and AI automation — delivered coherently by one senior operator team.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <CornerButton
              variant="navy"
              onClick={() => onOpenConsultation('Full-Stack Growth Consultation')}
            >
              Book 30-Min Growth Call
            </CornerButton>
          </div>
        </div>
      </section>

      {/* 8 Full-Stack Core Pillars */}
      <section className="w-full border-y border-[#011D42]/12 bg-white py-14 md:py-20">
        <div className="mx-auto max-w-[1240px] px-6 md:px-10">
          <h2 className="font-serif text-[28px] sm:text-[36px] font-semibold text-[#011D42] mb-8">
            Core Agency Capabilities
          </h2>

          <HighlightGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {FULL_STACK_PILLARS.map((pillar) => (
              <button
                key={pillar.title}
                type="button"
                data-highlight-item
                onClick={() => onSelectService(pillar.targetSlug)}
                className="idm-card relative z-10 p-6 bg-[#FAF8F5] text-left flex flex-col justify-between group"
              >
                <div>
                  <span className="font-mono text-[12px] text-[#2C4473] font-medium">
                    {pillar.tag}
                  </span>
                  <h3 className="mt-2 font-serif text-[20px] font-semibold text-[#011D42]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.55] text-[#132B5E]">
                    {pillar.summary}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-[#011D42]/10 flex items-center justify-between text-[13px] font-semibold text-[#011D42]">
                  <span>Open service page</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={2} aria-hidden="true" />
                </div>
              </button>
            ))}
          </HighlightGrid>
        </div>
      </section>

      {/* Complete 13 Dedicated Service Landing Pages Directory */}
      <section className="mx-auto max-w-[1240px] px-6 md:px-10 py-14 md:py-20">
        <div className="flex flex-col items-start gap-5 mb-10">
          <div className="max-w-2xl">
            <h2 className="font-serif text-[28px] sm:text-[38px] font-semibold text-[#011D42]">
              Dedicated Service Landing Pages
            </h2>
            <p className="mt-2 text-[15px] text-[#132B5E]">
              Every specialized service has its own deliverables breakdown, impact carousel, and rollout roadmap.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter specialized service pages"
            className="inline-flex flex-wrap md:flex-nowrap items-center gap-1.5 rounded-lg bg-[#F3EFE8] p-1 ring-1 ring-[#011D42]/10"
          >
            {GROUPS.map((g) => {
              const active = group === g;
              return (
                <button
                  key={g}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setGroup(g)}
                  className={`idm-press relative whitespace-nowrap rounded-md px-3.5 py-1.5 text-[13px] font-semibold transition-transform duration-150 ${
                    active ? 'text-[#FECE03]' : 'text-[#132B5E] hover:text-[#011D42]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="hub-filter-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-md bg-[#011D42] shadow-xs"
                    />
                  )}
                  <span className="relative z-10">{g}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div data-hub-grid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((srv) => (
            <TiltCard key={srv.slug} className="flex">
              <SpotlightCard className="w-full flex rounded-2xl">
                <article
                  data-hub-card
                  onClick={() => onSelectService(srv.slug)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectService(srv.slug);
                    }
                  }}
                  className="idm-card relative group w-full rounded-2xl bg-white flex flex-col justify-between cursor-pointer overflow-hidden transition-[box-shadow,transform] duration-250 hover:-translate-y-1"
                >
                  <div>
                    <div className="relative overflow-hidden border-b border-[#011D42]/8 bg-[#EFECE5]">
                      <img
                        src={getServiceEditorialImage(srv)}
                        alt={srv.shortName}
                        className="w-full aspect-[16/10] object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-[1.05]"
                        loading="lazy"
                      />
                      <span className="absolute top-3 left-3 rounded-full bg-[#FECE03]/95 px-3 py-1 text-[11.5px] font-bold text-[#011D42] shadow-xs ring-1 ring-[#011D42]/10">
                        {srv.categoryGroup}
                      </span>
                    </div>
                    <div className="p-6">
                      <h3 className="font-serif text-[22px] font-semibold text-[#011D42]">
                        {srv.shortName}
                      </h3>
                      <p className="mt-2 text-[14.5px] leading-[1.58] text-[#132B5E]">
                        {srv.heroLead}
                      </p>

                      <ul className="mt-4 space-y-1.5 border-t border-[#011D42]/10 pt-3">
                        {srv.capabilities.slice(0, 3).map((cap) => (
                          <li key={cap.title} className="flex items-center gap-2 text-[13px] font-medium text-[#011D42]">
                            <Check className="h-3.5 w-3.5 text-[#011D42] shrink-0" strokeWidth={2} aria-hidden="true" />
                            <span>{cap.title}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mx-6 mb-5 pt-3 border-t border-[#011D42]/10 flex items-center justify-between text-[13.5px] font-semibold text-[#011D42]">
                    <span>Open landing page</span>
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#F3EFE8] text-[#011D42] transition-[background-color,color,transform] duration-200 group-hover:bg-[#011D42] group-hover:text-[#FECE03]">
                      <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                    </span>
                  </div>
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-[#FECE03] transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-x-100"
                  />
                </article>
              </SpotlightCard>
            </TiltCard>
          ))}
        </div>
      </section>

      {/* Tech & Tools Composition Grid */}
      <section className="w-full border-t border-[#011D42]/12 bg-white py-14 md:py-20">
        <div className="mx-auto max-w-[1240px] px-6 md:px-10">
          <h2 className="font-serif text-[28px] sm:text-[36px] font-semibold text-[#011D42] mb-8">
            Best-in-class tools, thoughtfully composed
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {TECH_STACK_GROUPS.map((grp) => (
              <div key={grp.category} className="rounded-xl bg-[#FAF8F5] p-6 ring-1 ring-[#011D42]/10">
                <h3 className="font-serif text-[19px] font-semibold text-[#011D42]">
                  {grp.category}
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {grp.items.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-md bg-white px-2.5 py-1 text-[12.5px] font-medium text-[#132B5E] ring-1 ring-[#011D42]/10"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
