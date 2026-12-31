import { useRef } from 'react';
import { ArrowRight, Building2, Cpu, GraduationCap, Stethoscope } from 'lucide-react';
import { gsap, useGSAP } from '../lib/gsapSetup';
import { SpotlightCard } from './MotionPrimitives';

interface IndustriesWeServeProps {
  onOpenConsultation: (topic: string) => void;
}

const VERTICALS = [
  {
    name: 'Healthcare & Clinics',
    outcome: '+287% Maps & Patient Calls',
    detail: 'Top-3 Google Maps visibility, high-trust booking funnels, and WhatsApp patient intake.',
    icon: Stethoscope,
    topic: 'Healthcare Patient Growth Engine',
  },
  {
    name: 'Real Estate & Builders',
    outcome: '5.2x ROAS on Site Visits',
    detail: 'Hyper-targeted Google + Meta lead funnels for gated plots, villas, and commercial launches.',
    icon: Building2,
    topic: 'Real Estate Lead Generation Funnel',
  },
  {
    name: 'Education & Institutes',
    outcome: '3× Qualified Admissions',
    detail: 'Counselor-ready WhatsApp leads, local search authority, and high-converting admission pages.',
    icon: GraduationCap,
    topic: 'Education & Institute Admission Funnel',
  },
  {
    name: 'IT, SaaS & Enterprises',
    outcome: '40% Faster Workflows',
    detail: 'Custom CRM/ERP builds, AI workflow automation, Flutter mobile apps, and B2B pipeline SEO.',
    icon: Cpu,
    topic: 'IT, SaaS & AI Systems Consultation',
  },
];

export function IndustriesWeServe({ onOpenConsultation }: IndustriesWeServeProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia('(min-width: 1024px)').matches) {
        gsap.fromTo(
          '[data-industry-image]',
          { yPercent: -5 },
          {
            yPercent: 5,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.6,
            },
          }
        );
      }

      gsap.from('[data-industry-card]', {
        y: 22,
        opacity: 0,
        duration: 0.52,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '[data-industry-grid]',
          start: 'top 88%',
          once: true,
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="industries"
      aria-label="Industries We Scale"
      className="w-full bg-[#F3EFE8] text-[#011D42] border-b border-[#011D42]/12 py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-10 border-b border-[#011D42]/14">
          <div className="lg:col-span-7">
            <span className="font-mono text-[12px] font-semibold text-[#2C4473] tracking-wide">
              Sector Focus
            </span>
            <h2 className="mt-2 font-serif text-[36px] sm:text-[48px] font-semibold leading-[1.06] tracking-[-0.025em] text-[#011D42] max-w-2xl">
              Vertical playbooks built for India &amp; global growth
            </h2>
            <p className="mt-4 text-[16px] leading-[1.65] text-[#132B5E] max-w-xl">
              Tailored acquisition and tech workflows for high-growth sectors.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl bg-white shadow-[var(--shadow-surface-hover)] ring-1 ring-[#011D42]/10">
              <img
                data-industry-image
                src="./strategy-architecture.jpg"
                alt="IDM Smart Tech agency leaders and clients discussing multi-industry growth"
                className="w-full h-[240px] sm:h-[270px] object-cover object-top scale-105"
                loading="lazy"
              />
            </div>
          </div>
        </div>

        {/* 4 Sculpted White Vertical Playbook Cards */}
        <div
          data-industry-grid
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-10"
        >
          {VERTICALS.map((v) => {
            const Icon = v.icon;

            return (
              <div
                key={v.name}
                data-industry-card
                className="flex"
              >
                <SpotlightCard
                  tone="light"
                  className="idm-card group w-full flex flex-col justify-between rounded-2xl bg-white p-7 sm:p-8 transition-[box-shadow,transform] duration-250 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-0.5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-md bg-[#FFF5BE] text-[#011D42] ring-1 ring-[#011D42]/10 transition-colors group-hover:bg-[#011D42] group-hover:text-[#FECE03]">
                        <Icon className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
                      </span>
                    </div>

                    <div className="mt-7 inline-block rounded-sm bg-[#FFF5BE]/80 px-2.5 py-0.5 font-mono text-[12.5px] font-semibold text-[#011D42] tabular-nums">
                      {v.outcome}
                    </div>

                    <h3 className="mt-3 font-serif text-[23px] font-semibold leading-tight text-[#011D42]">
                      {v.name}
                    </h3>

                    <p className="mt-3 text-[14.5px] leading-[1.6] text-[#132B5E]">
                      {v.detail}
                    </p>
                  </div>

                  <div className="mt-8 pt-4 border-t border-[#011D42]/12">
                    <button
                      type="button"
                      onClick={() => onOpenConsultation(v.topic)}
                      className="w-full flex items-center justify-between text-[13.5px] font-semibold text-[#011D42] group-hover:text-[#102D5E] transition-colors"
                    >
                      <span>Request vertical playbook</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </SpotlightCard>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
