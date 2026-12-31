import { useState, useRef } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Layers,
  MessageCircle,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { gsap, useGSAP } from '../lib/gsapSetup';
import {
  getServiceEditorialImage,
  SERVICE_LANDING_PAGES,
  type ServiceLandingPage,
} from '../data/servicesData';
import { SITE_INFO } from '../data/idmContent';
import { CornerButton, HighlightGrid, SpotlightCard, TiltCard } from './MotionPrimitives';

interface ServiceDetailPageProps {
  service: ServiceLandingPage;
  onBackHome: () => void;
  onNavigateServicesHub: () => void;
  onSelectService: (slug: string) => void;
  onOpenConsultation: (topic: string) => void;
}

export function ServiceDetailPage({
  service,
  onBackHome,
  onNavigateServicesHub,
  onSelectService,
  onOpenConsultation,
}: ServiceDetailPageProps) {
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const impactRailRef = useRef<HTMLDivElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.from('[data-detail-hero]', {
        y: 18,
        opacity: 0,
        duration: 0.55,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('[data-detail-cap]', {
        y: 20,
        opacity: 0,
        duration: 0.45,
        stagger: 0.05,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '[data-detail-caps]',
          start: 'top 88%',
          once: true,
        },
      });
    },
    { scope: rootRef, dependencies: [service.slug] }
  );

  const relatedServices = SERVICE_LANDING_PAGES.filter((s) => s.slug !== service.slug);

  const nudgeImpacts = (dir: -1 | 1) => {
    impactRailRef.current?.scrollBy({ left: dir * 320, behavior: 'smooth' });
  };

  const serviceWhatsApp = `https://wa.me/918519837818?text=${encodeURIComponent(
    `Hi IDM Smart Tech, I explored your ${service.shortName} page and would like a growth strategy call.`
  )}`;

  return (
    <div ref={rootRef} className="min-h-screen bg-[#FAF8F5] text-[#011D42]">
      {/* Top Breadcrumb + Horizontal Switcher Strip */}
      <div className="border-b border-[#011D42]/10 bg-white">
        <div className="mx-auto max-w-[1240px] px-6 md:px-10 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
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
            <button
              type="button"
              onClick={onNavigateServicesHub}
              className="hover:text-[#011D42] font-semibold"
            >
              Services
            </button>
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-[#011D42]">{service.shortName}</span>
          </nav>

          {/* Compact Quick-Switch Service Carousel Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {SERVICE_LANDING_PAGES.map((srv) => {
              const current = srv.slug === service.slug;
              return (
                <button
                  key={srv.slug}
                  type="button"
                  onClick={() => {
                    setActiveStepIdx(0);
                    onSelectService(srv.slug);
                  }}
                  className={`shrink-0 rounded-md px-2.5 py-1 text-[12px] font-semibold transition-colors duration-150 ${
                    current
                      ? 'bg-[#011D42] text-[#FECE03]'
                      : 'bg-[#FAF8F5] text-[#132B5E] hover:bg-[#FFF5BE]'
                  }`}
                >
                  {srv.shortName}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Dedicated Hero Section */}
      <section className="mx-auto max-w-[1240px] px-6 md:px-10 pt-12 md:pt-16 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div data-detail-hero className="lg:col-span-8">
            <div className="inline-flex items-center gap-2 rounded-md bg-[#FFF5BE] px-3 py-1 font-sans text-[12.5px] font-semibold text-[#011D42]">
              <span>{service.categoryGroup}</span>
              <span aria-hidden="true">·</span>
              <span>IDM Dedicated Service</span>
            </div>

            <h1 className="mt-4 font-serif text-[36px] sm:text-[50px] lg:text-[56px] font-semibold leading-[1.12] tracking-[-0.02em] text-[#011D42]">
              {service.heroTitle}
            </h1>

            <p className="mt-5 max-w-2xl text-[17px] leading-[1.6] text-[#132B5E]">
              {service.heroLead}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <CornerButton
                variant="navy"
                onClick={() => onOpenConsultation(service.shortName)}
                className="py-3.5 text-[14.5px]"
              >
                Book {service.shortName} Strategy
              </CornerButton>

              <a
                href={serviceWhatsApp}
                target="_blank"
                rel="noopener noreferrer"
                className="idm-press inline-flex items-center gap-2 rounded-md bg-white hover:bg-[#FFFBEB] text-[#011D42] shadow-[var(--shadow-surface)] pl-4 pr-4.5 py-3.5 text-[14.5px] font-semibold transition-[background-color,transform] duration-150"
              >
                <MessageCircle className="h-4 w-4 text-[#011D42]" strokeWidth={1.85} aria-hidden="true" />
                <span>WhatsApp Specialist</span>
              </a>
            </div>
          </div>

          <div data-detail-hero className="lg:col-span-4 space-y-4">
            <TiltCard>
              <div className="group overflow-hidden rounded-2xl bg-[#EFECE5] shadow-[var(--shadow-surface-hover)] ring-1 ring-[#011D42]/10">
                <img
                  src={getServiceEditorialImage(service)}
                  alt={`${service.shortName} studio visual`}
                  className="w-full aspect-[16/10] object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-[1.04]"
                />
              </div>
            </TiltCard>

            <div className="rounded-2xl bg-white text-[#011D42] border border-[#011D42]/10 shadow-[var(--shadow-surface)] p-6 sm:p-7">
              <div className="font-mono text-[12px] font-semibold text-[#2C4473]">At a glance</div>
              <h2 className="mt-2 font-serif text-[22px] font-semibold text-[#011D42]">
                {service.shortName} Scope
              </h2>
              <ul className="mt-5 space-y-3 text-[14px] text-[#132B5E]">
                <li className="flex items-center justify-between pb-2.5 border-b border-[#011D42]/10">
                  <span>Core Capabilities</span>
                  <span className="rounded-sm bg-[#FFF5BE] px-2 py-0.5 font-mono text-[12px] font-bold text-[#011D42]">
                    Full-Stack
                  </span>
                </li>
                <li className="flex items-center justify-between pb-2.5 border-b border-[#011D42]/10">
                  <span>Execution Cadence</span>
                  <span className="rounded-sm bg-[#FFF5BE] px-2 py-0.5 font-mono text-[12px] font-bold text-[#011D42]">
                    End-to-End
                  </span>
                </li>
                <li className="flex items-center justify-between pb-2.5 border-b border-[#011D42]/10">
                  <span>Response SLA</span>
                  <span className="font-mono text-[12.5px] font-bold text-[#011D42] text-right">{SITE_INFO.responseSla}</span>
                </li>
                <li className="flex items-center justify-between">
                  <span>Billing Terms</span>
                  <span className="font-mono text-[12.5px] font-bold text-[#011D42]">INR · Zero Lock-In</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Strategic Opportunity / Problem Split */}
      <section className="w-full border-y border-[#011D42]/12 bg-white py-14 md:py-20">
        <div className="mx-auto max-w-[1240px] px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5">
            <h2 className="font-serif text-[28px] sm:text-[36px] font-semibold leading-[1.15] text-[#011D42]">
              {service.problemTitle}
            </h2>
          </div>
          <div className="lg:col-span-7 space-y-4 text-[15.5px] leading-[1.68] text-[#132B5E]">
            {service.problemParagraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>
        </div>
      </section>

      {/* 8 Capabilities Grid with VengeanceUI HighlightGrid */}
      <section className="mx-auto max-w-[1240px] px-6 md:px-10 py-14 md:py-20">
        <div className="mb-9">
          <h2 className="font-serif text-[28px] sm:text-[38px] font-semibold text-[#011D42]">
            Everything you need to succeed
          </h2>
          <p className="mt-2 text-[15px] text-[#132B5E]">
            Core deliverables executed by senior operators inside {service.shortName}.
          </p>
        </div>

        <div data-detail-caps>
        <HighlightGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {service.capabilities.map((cap, idx) => (
            <SpotlightCard key={cap.title} className="flex rounded-xl">
              <article
                data-detail-cap
                data-highlight-item
                className="relative z-10 idm-card w-full p-6 flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-mono text-[12px] font-semibold text-[#2C4473] tabular-nums">
                      0{idx + 1}
                    </span>
                    <Check className="h-4 w-4 text-[#011D42]" strokeWidth={2} aria-hidden="true" />
                  </div>
                  <h3 className="font-serif text-[19px] font-semibold text-[#011D42]">
                    {cap.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.55] text-[#132B5E]">
                    {cap.description}
                  </p>
                </div>
              </article>
            </SpotlightCard>
          ))}
        </HighlightGrid>
        </div>
      </section>

      {/* Bottom-Line Impacts Horizontal Snap Carousel */}
      <section className="w-full border-y border-[#011D42]/12 bg-[#F3EFE8] py-14 md:py-20">
        <div className="mx-auto max-w-[1240px] px-6 md:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="font-serif text-[28px] sm:text-[38px] font-semibold text-[#011D42]">
                The impact on your bottom line
              </h2>
              <p className="mt-2 text-[15px] text-[#132B5E]">
                Measured commercial outcomes across active campaigns.
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => nudgeImpacts(-1)}
                aria-label="Previous impact card"
                className="idm-press inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white hover:bg-[#011D42] text-[#011D42] hover:text-[#FECE03] ring-1 ring-[#011D42]/12 transition-[background-color,color,transform] duration-150"
              >
                <ChevronLeft className="h-4.5 w-4.5" strokeWidth={2} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => nudgeImpacts(1)}
                aria-label="Next impact card"
                className="idm-press inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#011D42] hover:bg-[#102D5E] text-[#FECE03] transition-[background-color,transform] duration-150"
              >
                <ChevronRight className="h-4.5 w-4.5" strokeWidth={2} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div
            ref={impactRailRef}
            className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-2 scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {service.impacts.map((imp, idx) => (
              <article
                key={imp.title}
                className="idm-card snap-start shrink-0 w-[85%] sm:w-[46%] lg:w-[31%] p-6 flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block rounded-md bg-[#FFF5BE] px-2.5 py-1 font-mono text-[12px] font-semibold text-[#011D42] tabular-nums">
                    Outcome 0{idx + 1}
                  </span>
                  <h3 className="mt-4 font-serif text-[21px] font-semibold text-[#011D42]">
                    {imp.title}
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-[1.55] text-[#132B5E]">
                    {imp.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive 6-Stage Delivery Pipeline */}
      <section className="mx-auto max-w-[1240px] px-6 md:px-10 py-14 md:py-20">
        <div className="mb-8">
          <h2 className="font-serif text-[28px] sm:text-[38px] font-semibold text-[#011D42]">
            How we deliver results
          </h2>
          <p className="mt-2 text-[15px] text-[#132B5E]">
            Inspect any stage of our execution workflow.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-3">
            {service.processSteps.map((step, idx) => {
              const selected = idx === activeStepIdx;
              return (
                <button
                  key={step.title}
                  type="button"
                  onClick={() => setActiveStepIdx(idx)}
                  className={`idm-press rounded-xl p-4 text-left transition-[background-color,box-shadow,transform] duration-200 ${
                    selected
                      ? 'bg-[#011D42] text-white shadow-md'
                      : 'bg-white text-[#011D42] shadow-[var(--shadow-surface)] hover:bg-[#FFFBEB]'
                  }`}
                >
                  <div
                    className={`font-mono text-[12px] font-semibold tabular-nums ${
                      selected ? 'text-[#FECE03]' : 'text-[#2C4473]'
                    }`}
                  >
                    Step 0{idx + 1}
                  </div>
                  <div
                    className={`mt-1.5 font-serif text-[17px] font-semibold leading-snug ${
                      selected ? 'text-white' : 'text-[#011D42]'
                    }`}
                  >
                    {step.title}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-5 rounded-xl bg-white text-[#011D42] ring-1 ring-[#011D42]/14 shadow-[var(--shadow-surface-hover)] p-7">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeStepIdx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.24, ease: [0.32, 0.72, 0, 1] }}
              >
                <span className="inline-block rounded-sm bg-[#FFF5BE] px-2.5 py-0.5 font-mono text-[12px] font-semibold text-[#011D42]">
                  Active Stage
                </span>
                <h3 className="mt-3 font-serif text-[26px] font-semibold text-[#011D42]">
                  {service.processSteps[activeStepIdx]?.title}
                </h3>
                <p className="mt-3 text-[15px] leading-[1.65] text-[#132B5E]">
                  {service.processSteps[activeStepIdx]?.description}
                </p>
              </motion.div>
            </AnimatePresence>
            <div className="mt-6 pt-5 border-t border-[#011D42]/12 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() =>
                  setActiveStepIdx((p) => (p + 1) % service.processSteps.length)
                }
                className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#011D42] hover:text-[#102D5E] underline decoration-[#FECE03] decoration-2 underline-offset-4"
              >
                <span>Next stage</span>
                <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onOpenConsultation(`${service.shortName} — Audit`)}
                className="rounded-md bg-[#011D42] text-[#FECE03] px-4 py-2 text-[13px] font-semibold hover:bg-[#102D5E] transition-colors"
              >
                Get Started
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Related Services Explorer + Back to Hub */}
      <section className="w-full border-t border-[#011D42]/12 bg-white py-14">
        <div className="mx-auto max-w-[1240px] px-6 md:px-10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <h2 className="font-serif text-[24px] sm:text-[28px] font-semibold text-[#011D42]">
              Explore more specialized services
            </h2>
            <button
              type="button"
              onClick={onNavigateServicesHub}
              className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#011D42] hover:text-[#102D5E]"
            >
              <Layers className="h-4 w-4" strokeWidth={1.85} aria-hidden="true" />
              <span>View all services</span>
            </button>
          </div>

          <div className="flex gap-4 overflow-x-auto pb-3 snap-x [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {relatedServices.map((rel) => (
              <button
                key={rel.slug}
                type="button"
                onClick={() => {
                  setActiveStepIdx(0);
                  onSelectService(rel.slug);
                }}
                className="idm-card snap-start shrink-0 w-[260px] p-5 bg-[#FAF8F5] text-left hover:bg-[#FFFBEB]"
              >
                <div className="font-mono text-[12px] text-[#2C4473]">{rel.categoryGroup}</div>
                <div className="mt-1.5 font-serif text-[19px] font-semibold text-[#011D42]">
                  {rel.shortName}
                </div>
                <div className="mt-3 inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#011D42]">
                  <span>View page</span>
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
