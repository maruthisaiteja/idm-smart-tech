import { useEffect, useRef, useState } from 'react';
import { useLenis } from 'lenis/react';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Menu,
  X,
  MessageCircle,
  MapPin,
  Phone,
  Mail,
  Target,
  ShieldCheck,
  Layers,
  BarChart3,
  Star,
} from 'lucide-react';
import { gsap, ScrollTrigger, useGSAP } from './lib/gsapSetup';
import {
  APPROACH_STEPS,
  CLIENT_STRIP_ROW_1,
  CLIENT_STRIP_ROW_2,
  HERO_STATS,
  LEADERSHIP,
  MISSION_INTRO,
  MISSION_PILLARS,
  SELECTED_WORK,
  SITE_INFO,
  type ProjectItem,
  type WorkFilterGroup,
} from './data/idmContent';
import { GeometricEmblem } from './components/GeometricEmblem';
import { CaseStudyModal } from './components/CaseStudyModal';
import { ConsultationModal } from './components/ConsultationModal';
import { LegalModal, type LegalTab } from './components/LegalModal';
import { FounderAvatarWidget } from './components/FounderAvatarWidget';
import { QuickGmbServices } from './components/QuickGmbServices';
import { GrowthFinderBar } from './components/GrowthFinderBar';
import { AgencyComparison } from './components/AgencyComparison';
import { GrowthPackages } from './components/GrowthPackages';
import { FaqAccordion } from './components/FaqAccordion';
import { BrandLogo } from './components/BrandLogo';

const MISSION_ICONS = [Target, ShieldCheck, Layers, BarChart3];

const WORK_FILTERS: { id: WorkFilterGroup; label: string }[] = [
  { id: 'all', label: 'All Work' },
  { id: 'local', label: 'Local SEO & GMB' },
  { id: 'paid', label: 'Paid Media' },
  { id: 'build', label: 'Web, Apps & ERP' },
];

export function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [consultationOpen, setConsultationOpen] = useState(false);
  const [consultationTopic, setConsultationTopic] = useState('');
  const [legalTab, setLegalTab] = useState<LegalTab>(null);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [workFilter, setWorkFilter] = useState<WorkFilterGroup>('all');
  const [showAllWork, setShowAllWork] = useState(false);

  const rootRef = useRef<HTMLDivElement>(null);
  const lenis = useLenis();

  // Pause Lenis background scroll whenever a modal or mobile drawer is open
  useEffect(() => {
    if (!lenis) return;
    const isLocked = Boolean(selectedProject || consultationOpen || legalTab || mobileNavOpen);
    if (isLocked) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [lenis, selectedProject, consultationOpen, legalTab, mobileNavOpen]);

  useGSAP(
    () => {
      // 1. Top reading progress bar synchronized with page scroll
      gsap.to('[data-scroll-progress]', {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: document.documentElement,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.2,
        },
      });

      // 2. Hero staggered entrance
      gsap.from('[data-hero-reveal]', {
        y: 16,
        opacity: 0.85,
        duration: 0.5,
        stagger: 0.06,
        ease: 'expo.out',
        clearProps: 'transform,opacity',
      });

      // 3. Hero KPI counter rollups
      const statTargets = gsap.utils.toArray<HTMLElement>('[data-stat-value]');
      statTargets.forEach((el) => {
        const raw = el.dataset.target || el.textContent || '';
        const match = raw.match(/^([^0-9]*)([0-9]+)(.*)$/);
        if (!match) return;
        const [, prefix, numStr, suffix] = match;
        const endVal = parseInt(numStr, 10);
        const counter = { val: 0 };

        gsap.to(counter, {
          val: endVal,
          duration: 1.15,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 96%',
            once: true,
          },
          onUpdate: () => {
            el.textContent = `${prefix}${Math.round(counter.val)}${suffix}`;
          },
        });
      });

      // 4. Client strip reveal
      gsap.from('[data-client-item]', {
        y: 10,
        opacity: 0.85,
        duration: 0.35,
        stagger: 0.03,
        ease: 'expo.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '[data-client-strip]',
          start: 'top 97%',
          once: true,
        },
      });

      // 5. Mission pillars reveal
      gsap.from('[data-mission-pillar]', {
        y: 12,
        opacity: 0.85,
        duration: 0.38,
        stagger: 0.05,
        ease: 'expo.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '[data-mission-card]',
          start: 'top 97%',
          once: true,
        },
      });

      // 6. Approach progress track & step cards
      gsap.from('[data-approach-line]', {
        scaleX: 0,
        transformOrigin: 'left center',
        duration: 0.65,
        ease: 'expo.out',
        scrollTrigger: {
          trigger: '[data-approach-grid]',
          start: 'top 96%',
          once: true,
        },
      });

      gsap.from('[data-approach-card]', {
        y: 14,
        opacity: 0.85,
        duration: 0.38,
        stagger: 0.06,
        ease: 'expo.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '[data-approach-grid]',
          start: 'top 97%',
          once: true,
        },
      });

      // 7. Leadership entrance
      gsap.from('[data-leader-card]', {
        y: 14,
        opacity: 0.9,
        duration: 0.38,
        stagger: 0.06,
        ease: 'expo.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '[data-leader-grid]',
          start: 'top 97%',
          once: true,
        },
      });
    },
    { scope: rootRef }
  );

  const openConsultation = (topic = '') => {
    setConsultationTopic(topic);
    setConsultationOpen(true);
  };

  const filteredProjects =
    workFilter === 'all'
      ? showAllWork
        ? SELECTED_WORK
        : SELECTED_WORK.filter((p) => p.featured)
      : SELECTED_WORK.filter((p) => p.filterGroup === workFilter);

  const handleFilterChange = (group: WorkFilterGroup) => {
    setWorkFilter(group);
    requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
  };

  return (
    <div ref={rootRef} className="relative min-h-screen bg-[#FAF8F5] text-[#011D42]">
      {/* Top Sticky Navbar */}
      <header className="sticky top-0 z-40 w-full bg-white/96 backdrop-blur-md border-b border-[#011D42]/12 shadow-xs">
        <div
          data-scroll-progress
          aria-hidden="true"
          className="absolute bottom-0 left-0 h-[3px] w-full origin-left scale-x-0 bg-[#FECE03] pointer-events-none z-10"
        />

        <div className="mx-auto max-w-[1240px] px-6 md:px-10 h-[76px] flex items-center justify-between gap-4">
          <a href="#top" className="focus-visible:outline-none">
            <BrandLogo variant="light" size="sm" showWordmark showTagline />
          </a>

          {/* Primary Nav: Streamlined 4 Core Destinations with crisp legible contrast */}
          <nav
            aria-label="Main navigation"
            className="hidden lg:flex items-center gap-8 text-[14.5px] font-bold text-[#011D42]"
          >
            <a href="#gmb-services" className="hover:text-[#102D5E] transition-colors py-1">
              Services
            </a>
            <a href="#work" className="hover:text-[#102D5E] transition-colors py-1">
              Work
            </a>
            <a href="#packages" className="hover:text-[#102D5E] transition-colors py-1">
              Packages
            </a>
            <a href="#faq" className="hover:text-[#102D5E] transition-colors py-1">
              FAQ
            </a>
          </nav>

          {/* Header Actions: 1 Secondary WhatsApp + 1 Primary CTA */}
          <div className="hidden sm:flex items-center gap-2.5">
            <a
              href={SITE_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Message IDM Smart Tech on WhatsApp"
              className="idm-press inline-flex items-center gap-2 rounded-md bg-[#F3EFE8] hover:bg-[#FFF5BE] text-[#011D42] pl-3.5 pr-4 py-2.5 text-[13.5px] font-bold transition-[background-color,transform] duration-150"
            >
              <MessageCircle className="h-4 w-4 text-[#011D42]" strokeWidth={2.1} aria-hidden="true" />
              <span>WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={() => openConsultation('Free Growth & Audit Session')}
              className="idm-press inline-flex items-center gap-1.5 rounded-md bg-[#011D42] hover:bg-[#102D5E] text-[#FECE03] pl-4 pr-3.5 py-2.5 text-[13.5px] font-bold shadow-xs transition-[background-color,transform] duration-150"
            >
              <span>Book Free Audit</span>
              <ArrowRight className="h-4 w-4" strokeWidth={2.1} aria-hidden="true" />
            </button>
          </div>

          {/* Mobile Menu Toggle (min 44x44px hit target) */}
          <button
            type="button"
            onClick={() => setMobileNavOpen((prev) => !prev)}
            aria-label={mobileNavOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileNavOpen}
            className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-lg bg-[#F3EFE8] text-[#011D42]"
          >
            {mobileNavOpen ? (
              <X className="h-5 w-5" strokeWidth={2.2} aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={2.2} aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileNavOpen && (
          <div
            data-lenis-prevent
            className="lg:hidden border-t border-[#011D42]/12 bg-white px-6 py-5 shadow-lg space-y-4"
          >
            <nav className="flex flex-col gap-3 text-[15px] font-bold text-[#011D42]">
              <a href="#gmb-services" onClick={() => setMobileNavOpen(false)} className="py-1.5">
                GMB &amp; Quick Fixes
              </a>
              <a href="#work" onClick={() => setMobileNavOpen(false)} className="py-1.5">
                Case Studies
              </a>
              <a href="#packages" onClick={() => setMobileNavOpen(false)} className="py-1.5">
                INR Packages
              </a>
              <a href="#faq" onClick={() => setMobileNavOpen(false)} className="py-1.5">
                FAQ
              </a>
            </nav>

            <div className="grid grid-cols-2 gap-2.5 pt-2">
              <a
                href={SITE_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="idm-press inline-flex items-center justify-center gap-2 rounded-md bg-[#F3EFE8] text-[#011D42] py-3 text-[13.5px] font-bold"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={2.1} aria-hidden="true" />
                <span>WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={() => {
                  setMobileNavOpen(false);
                  openConsultation('Free Growth & Audit Session');
                }}
                className="idm-press inline-flex items-center justify-center gap-1.5 rounded-md bg-[#011D42] text-[#FECE03] py-3 text-[13.5px] font-bold"
              >
                <span>Free Audit</span>
                <ArrowRight className="h-4 w-4" strokeWidth={2.1} aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </header>

      <main id="top" className="relative z-10">
        {/* HERO SECTION — Warm Milky White Backdrop + Logo-Matched Authority Stage */}
        <section className="mx-auto max-w-[1240px] px-6 md:px-10 pt-10 md:pt-18 pb-12 md:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <h1
                data-hero-reveal
                className="font-serif text-[38px] sm:text-[52px] lg:text-[62px] font-bold leading-[1.24] sm:leading-[1.2] tracking-[-0.02em] text-[#011D42]"
              >
                Marketing and technology built for{' '}
                <span className="inline-block rounded-xl bg-[#011D42] px-3.5 py-0.5 leading-[1.08] italic font-bold text-[#FECE03] shadow-sm align-baseline">
                  measurable
                </span>{' '}
                growth
              </h1>

              <p
                data-hero-reveal
                className="mt-5 max-w-[540px] text-[16px] sm:text-[18px] leading-[1.6] text-[#132B5E] font-medium"
              >
                {SITE_INFO.heroLead}
              </p>

              {/* Hero CTAs */}
              <div
                data-hero-reveal
                className="mt-7 sm:mt-8 flex flex-wrap items-center gap-3.5"
              >
                <button
                  type="button"
                  onClick={() => openConsultation('Free 20-Min Strategy & Audit')}
                  className="idm-press inline-flex items-center gap-2 rounded-md bg-[#011D42] hover:bg-[#102D5E] text-[#FECE03] pl-5 pr-4 py-3.5 text-[14.5px] font-bold shadow-md transition-[background-color,transform] duration-150"
                >
                  <span>Book Free Growth Audit</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
                </button>

                <a
                  href={SITE_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="idm-press inline-flex items-center gap-2 rounded-md bg-white hover:bg-[#FFFBEB] text-[#011D42] shadow-[var(--shadow-surface)] pl-4 pr-4.5 py-3.5 text-[14.5px] font-bold transition-[background-color,box-shadow,transform] duration-150"
                >
                  <MessageCircle className="h-4 w-4 text-[#011D42]" strokeWidth={2.1} aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>

              {/* Clean Single-Line Proof Row */}
              <div
                data-hero-reveal
                className="mt-6 inline-flex flex-wrap items-center gap-2.5 text-[13.5px] font-bold text-[#011D42]"
              >
                <div className="inline-flex items-center gap-1 rounded-md bg-[#FFF5BE] px-2.5 py-1">
                  <Star className="h-4 w-4 fill-[#FECE03] text-[#011D42]" strokeWidth={2} aria-hidden="true" />
                  <span className="tabular-nums">{SITE_INFO.ratingScore}</span>
                </div>
                <span>{SITE_INFO.reviewCount}</span>
                <span aria-hidden="true" className="text-[#011D42]/30 hidden sm:inline">
                  ·
                </span>
                <span className="hidden sm:inline text-[#132B5E]">Month-to-Month INR Retainers</span>
              </div>
            </div>

            {/* Hero Right Column: Brand Mark & Growth Authority Panel (replaces deleted scroll canvas) */}
            <div data-hero-reveal className="lg:col-span-5">
              <div className="idm-card overflow-hidden p-6 sm:p-7">
                <div className="rounded-xl bg-[#FAF8F5] px-6 py-7 flex flex-col items-center text-center ring-1 ring-[#011D42]/10">
                  <img
                    src="./idm-logo.png"
                    alt="IDM Smart Tech Brand Emblem"
                    className="h-24 sm:h-28 w-auto object-contain"
                  />
                  <span className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1 text-[12px] font-sans font-bold text-[#011D42] shadow-xs ring-1 ring-[#011D42]/12">
                    <span className="h-2 w-2 rounded-full bg-[#FECE03] ring-1 ring-[#011D42]" />
                    <span>Hyderabad &amp; Global Delivery</span>
                  </span>
                </div>

                <div className="mt-5 space-y-2.5">
                  <div className="flex items-center justify-between rounded-lg bg-[#FAF8F5] px-4 py-3">
                    <span className="text-[14px] font-bold text-[#011D42]">GMB Speed Fixes</span>
                    <span className="rounded-md bg-[#FFF5BE] px-2.5 py-0.5 text-[12.5px] font-bold text-[#011D42] tabular-nums">
                      ₹2,999 · 24–48h
                    </span>
                  </div>
                  <div className="flex items-center justify-between rounded-lg bg-[#FAF8F5] px-4 py-3">
                    <span className="text-[14px] font-bold text-[#011D42]">Local Maps Top 3</span>
                    <span className="rounded-md bg-[#011D42] px-2.5 py-0.5 text-[12.5px] font-bold text-[#FECE03] tabular-nums">
                      92% Success Rate
                    </span>
                  </div>
                  <div className="flex items-center justify-between rounded-lg bg-[#FAF8F5] px-4 py-3">
                    <span className="text-[14px] font-bold text-[#011D42]">Full-Funnel Retainers</span>
                    <span className="rounded-md bg-[#FFF5BE] px-2.5 py-0.5 text-[12.5px] font-bold text-[#011D42] tabular-nums">
                      From ₹4,999/mo
                    </span>
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-2.5">
                  <a
                    href="#gmb-services"
                    className="idm-press inline-flex items-center justify-center gap-1.5 rounded-md bg-[#FECE03] hover:bg-[#011D42] text-[#011D42] hover:text-[#FECE03] py-2.5 text-[13px] font-bold transition-[background-color,color,transform] duration-150"
                  >
                    <span>Fix My GMB</span>
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={2.2} aria-hidden="true" />
                  </a>
                  <a
                    href="#packages"
                    className="idm-press inline-flex items-center justify-center gap-1.5 rounded-md bg-[#011D42] hover:bg-[#102D5E] text-white py-2.5 text-[13px] font-bold transition-[background-color,transform] duration-150"
                  >
                    <span>View INR Plans</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Unified Clean KPI Proof Bar */}
          <div
            data-hero-stats
            className="mt-10 sm:mt-12 md:mt-14 idm-card p-5 sm:px-8 sm:py-7 grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 lg:divide-x lg:divide-[#011D42]/12"
          >
            {HERO_STATS.map((stat, idx) => (
              <div
                key={stat.label}
                data-hero-stat
                className={idx > 0 ? 'lg:pl-8' : ''}
              >
                <div
                  data-stat-value
                  data-target={stat.value}
                  className="font-serif text-[30px] sm:text-[40px] font-bold leading-none text-[#011D42] tabular-nums"
                >
                  {stat.value}
                </div>
                <div className="mt-2 font-sans text-[12.5px] uppercase tracking-wider text-[#132B5E] font-bold">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CLIENT PARTNERS BAND — Midnight Navy Anchor matching Logo */}
        <section
          aria-label="Client partners"
          data-client-strip
          className="w-full border-y-2 border-[#FECE03] bg-[#011D42] text-white py-8 md:py-10"
        >
          <div className="mx-auto max-w-[1240px] px-6 md:px-10">
            <p className="text-center font-sans text-[12.5px] uppercase tracking-[0.14em] text-[#FECE03] font-bold mb-6">
              Trusted by High-Growth Brands Across India &amp; Worldwide
            </p>

            <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
              {[...CLIENT_STRIP_ROW_1, ...CLIENT_STRIP_ROW_2].map((client) => (
                <div
                  key={client.id}
                  data-client-item
                  className="inline-flex items-center gap-2.5 text-white hover:text-[#FECE03] transition-colors duration-150"
                >
                  <GeometricEmblem emblem={client.emblem} className="h-4 w-4 text-[#FECE03]" />
                  <span className="font-serif text-[17px] sm:text-[18px] font-bold tracking-tight">
                    {client.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* QUICK GMB SPEED FIXES — Strictly Placed Directly Beneath Client Partners */}
        <QuickGmbServices onOpenConsultation={openConsultation} />

        {/* INTERACTIVE 20-SECOND GROWTH & FIX FINDER */}
        <GrowthFinderBar onOpenConsultation={openConsultation} />

        {/* OUR MISSION & PILLARS */}
        <section
          id="mission"
          aria-label="Our Mission and Operating Principles"
          className="mx-auto max-w-[1240px] px-6 md:px-10 py-16 md:py-24"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <p className="font-sans text-[12.5px] uppercase tracking-[0.09em] text-[#102D5E] font-bold">
                Why IDM Exists
              </p>
              <h2 className="mt-2 font-serif text-[32px] sm:text-[42px] font-bold leading-[1.1] tracking-[-0.02em] text-[#011D42]">
                Strategy first. Ship fast. Real growth.
              </h2>
              <p className="mt-4 text-[15.5px] leading-[1.65] text-[#132B5E] font-medium">
                {MISSION_INTRO}
              </p>
            </div>

            <div data-mission-card className="lg:col-span-7 idm-card p-6 sm:p-8 divide-y divide-[#011D42]/12">
              {MISSION_PILLARS.map((pillar, idx) => {
                const Icon = MISSION_ICONS[idx % MISSION_ICONS.length];
                return (
                  <div
                    key={pillar.title}
                    data-mission-pillar
                    className={`flex items-start gap-4 ${
                      idx === 0 ? 'pb-5' : idx === MISSION_PILLARS.length - 1 ? 'pt-5' : 'py-5'
                    }`}
                  >
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#FFF5BE] text-[#011D42]">
                      <Icon className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-serif text-[20px] font-bold text-[#011D42]">
                        {pillar.title}
                      </h3>
                      <p className="mt-1 text-[14.5px] leading-[1.6] text-[#132B5E] font-medium">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* WHY AMBITIOUS BRANDS SWITCH TO IDM */}
        <AgencyComparison />

        {/* SELECTED WORK — Metric-First Case Studies with Category Filter Tabs */}
        <section
          id="work"
          aria-label="Selected Client Case Studies"
          className="w-full border-y border-[#011D42]/12 bg-[#FFFFFF] py-16 md:py-24"
        >
          <div className="mx-auto max-w-[1240px] px-6 md:px-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 md:mb-12">
              <div>
                <p className="font-sans text-[12.5px] uppercase tracking-[0.09em] text-[#102D5E] font-bold">
                  Verified Outcomes
                </p>
                <h2 className="mt-2 font-serif text-[32px] sm:text-[42px] font-bold leading-[1.12] tracking-[-0.02em] text-[#011D42]">
                  Selected Client Results
                </h2>
              </div>

              {/* Filter Tabs */}
              <div
                role="tablist"
                aria-label="Filter projects by service category"
                className="flex flex-wrap gap-1.5 rounded-lg bg-[#F3EFE8] p-1 self-start lg:self-auto ring-1 ring-[#011D42]/10"
              >
                {WORK_FILTERS.map((tab) => {
                  const active = workFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      role="tab"
                      type="button"
                      aria-selected={active}
                      onClick={() => handleFilterChange(tab.id)}
                      className={`idm-press rounded-md px-3.5 py-2 text-[13px] font-bold transition-[background-color,color,transform] duration-150 ${
                        active
                          ? 'bg-[#011D42] text-[#FECE03] shadow-xs'
                          : 'text-[#132B5E] hover:text-[#011D42]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3-Column Scannable Case Cards */}
            <div
              data-work-grid
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
            >
              {filteredProjects.map((project) => (
                <div key={project.id} data-work-card className="group flex">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="idm-card w-full p-6 text-left flex flex-col justify-between group-hover:-translate-y-1 bg-[#FAF8F5]"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-5">
                        <span className="rounded-md bg-white px-2.5 py-1 font-sans text-[12px] font-bold text-[#011D42] ring-1 ring-[#011D42]/12">
                          {project.category}
                        </span>
                        <span className="rounded-md bg-[#011D42] text-[#FECE03] px-2.5 py-1 font-sans text-[12px] font-extrabold tabular-nums">
                          {project.metricBadge}
                        </span>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#FFF5BE] text-[#011D42] shrink-0">
                          <GeometricEmblem emblem={project.emblem} className="h-5 w-5" />
                        </span>
                        <div>
                          <h3 className="font-serif text-[21px] font-bold leading-snug text-[#011D42]">
                            {project.name}
                          </h3>
                          <p className="text-[13px] font-semibold text-[#132B5E]">
                            {project.subtitle}
                          </p>
                        </div>
                      </div>

                      <p className="mt-4 text-[14.5px] leading-[1.55] text-[#132B5E] font-medium">
                        {project.shortImpact}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#011D42]/12 flex items-center justify-between text-[13.5px] font-bold text-[#011D42]">
                      <span>Inspect Case Study</span>
                      <ArrowUpRight
                        className="h-4 w-4 text-[#011D42] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        strokeWidth={2.2}
                        aria-hidden="true"
                      />
                    </div>
                  </button>
                </div>
              ))}
            </div>

            {workFilter === 'all' && SELECTED_WORK.length > 6 && (
              <div className="mt-8 text-center">
                <button
                  type="button"
                  onClick={() => {
                    setShowAllWork((prev) => !prev);
                    requestAnimationFrame(() => ScrollTrigger.refresh());
                  }}
                  className="idm-press inline-flex items-center gap-2 rounded-md bg-[#FAF8F5] hover:bg-[#011D42] text-[#011D42] hover:text-[#FECE03] px-5 py-3 text-[13.5px] font-bold shadow-[var(--shadow-surface)] transition-[background-color,color,transform] duration-150"
                >
                  <span>
                    {showAllWork
                      ? 'Show 6 flagship results'
                      : `View all ${SELECTED_WORK.length} client results`}
                  </span>
                  <ArrowRight className="h-4 w-4" strokeWidth={2.1} aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        </section>

        {/* INR GROWTH PACKAGES */}
        <GrowthPackages onOpenConsultation={openConsultation} />

        {/* 3-STEP EXECUTION APPROACH */}
        <section
          id="approach"
          aria-label="Our 3-Step Execution Methodology"
          className="mx-auto max-w-[1240px] px-6 md:px-10 py-16 md:py-24"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 md:mb-12">
            <div>
              <p className="font-sans text-[12.5px] uppercase tracking-[0.09em] text-[#102D5E] font-bold">
                Execution Cadence
              </p>
              <h2 className="mt-2 font-serif text-[32px] sm:text-[42px] font-bold leading-[1.12] tracking-[-0.02em] text-[#011D42]">
                From audit to compounding growth
              </h2>
            </div>

            <p className="text-[15px] text-[#132B5E] font-medium max-w-sm">
              Zero bloated onboarding. Every engagement follows a three-stage rollout.
            </p>
          </div>

          <div data-approach-line className="h-[3px] w-full rounded-full bg-[#FECE03] mb-8" />

          <div
            data-approach-grid
            className="grid grid-cols-1 md:grid-cols-3 gap-5"
          >
            {APPROACH_STEPS.map((step, index) => (
              <article
                key={step.title}
                data-approach-card
                className="idm-card p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center justify-center rounded-md bg-[#011D42] text-[#FECE03] px-2.5 py-1 font-sans text-[12px] font-bold tabular-nums">
                      Step {index + 1}
                    </span>
                    <span className="rounded-md bg-[#FFF5BE] text-[#011D42] px-2.5 py-1 font-sans text-[12px] font-bold">
                      {step.timing}
                    </span>
                  </div>

                  <h3 className="mt-4 font-serif text-[22px] font-bold text-[#011D42]">
                    {step.title}
                  </h3>

                  <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#132B5E] font-medium">
                    {step.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* FAQ ACCORDION */}
        <FaqAccordion />

        {/* DUAL LEADERSHIP & FOUNDER QUOTE */}
        <section
          data-leadership-section
          aria-label="Agency Leadership"
          className="mx-auto max-w-[1240px] px-6 md:px-10 pb-16 md:pb-24"
        >
          <div className="rounded-xl bg-[#011D42] text-white shadow-[var(--shadow-navy-elevated)] p-8 md:p-10 mb-8 text-center">
            <blockquote className="mx-auto max-w-3xl font-serif italic text-[22px] sm:text-[28px] leading-[1.35] text-white font-semibold">
              {SITE_INFO.founderQuote}
            </blockquote>
            <p className="mt-4 font-sans text-[12.5px] uppercase tracking-[0.12em] text-[#FECE03] font-bold">
              {SITE_INFO.founderName} &amp; {SITE_INFO.coFounderName} · Hyderabad
            </p>
          </div>

          <div data-leader-grid className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {LEADERSHIP.map((leader) => {
              const isSanvika = leader.name.toLowerCase().includes('sanvika');
              return (
                <article
                  key={leader.name}
                  data-leader-card
                  className="idm-card p-6 sm:p-7 flex flex-col sm:flex-row items-start sm:items-center gap-5"
                >
                  {isSanvika ? (
                    <div className="h-16 w-16 rounded-full overflow-hidden shrink-0 outline outline-1 -outline-offset-1 outline-black/10 ring-2 ring-[#FECE03]">
                      <img
                        src="./sanvika-avatar.png"
                        alt={leader.name}
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                  ) : (
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#011D42] text-[#FECE03] font-serif text-[20px] font-bold ring-2 ring-[#FECE03]">
                      RG
                    </div>
                  )}

                  <div>
                    <h3 className="font-serif text-[21px] font-bold text-[#011D42]">
                      {leader.name}
                    </h3>
                    <p className="font-sans text-[12.5px] font-bold uppercase tracking-wider text-[#102D5E] mt-0.5">
                      {leader.role}
                    </p>
                    <p className="mt-2.5 text-[14.5px] leading-[1.55] text-[#132B5E] font-medium">
                      {leader.bio}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </main>

      {/* DARK NAVY FOOTER */}
      <footer
        id="contact"
        className="relative z-10 w-full bg-[#051633] text-white border-t-4 border-t-[#FECE03]"
      >
        <div className="mx-auto max-w-[1240px] px-6 md:px-10 pt-14 pb-28 sm:py-16 sm:pb-24">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/15">
            {/* Brand Column */}
            <div className="md:col-span-5 space-y-4">
              <BrandLogo variant="dark-badge" size="md" showWordmark showTagline />
              <p className="max-w-sm text-[15px] leading-[1.65] text-[#F5F2EC] font-medium">
                Performance marketing, Google Maps authority, conversion software, and AI workflows engineered for measurable revenue.
              </p>

              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href={SITE_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="idm-press inline-flex items-center gap-2 rounded-md bg-[#FECE03] hover:bg-white text-[#011D42] pl-3.5 pr-4 py-2.5 text-[13.5px] font-bold transition-[background-color,transform] duration-150"
                >
                  <MessageCircle className="h-4 w-4" strokeWidth={2.1} aria-hidden="true" />
                  <span>WhatsApp Us</span>
                </a>
                <button
                  type="button"
                  onClick={() => openConsultation('Footer Consultation Request')}
                  className="idm-press inline-flex items-center gap-1.5 rounded-md bg-white/15 hover:bg-white/25 text-white pl-4 pr-3.5 py-2.5 text-[13.5px] font-bold transition-[background-color,transform] duration-150"
                >
                  <span>Schedule Audit</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={2.1} aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Direct Navigation */}
            <div className="md:col-span-3 space-y-3">
              <h3 className="font-sans text-[12.5px] uppercase tracking-[0.12em] text-[#FECE03] font-bold">
                Quick Links
              </h3>
              <ul className="space-y-2.5 text-[14.5px] text-[#F5F2EC] font-medium">
                <li>
                  <a href="#gmb-services" className="hover:text-[#FECE03] transition-colors">
                    GMB Speed Fixes
                  </a>
                </li>
                <li>
                  <a href="#comparison" className="hover:text-[#FECE03] transition-colors">
                    Why IDM Smart Tech
                  </a>
                </li>
                <li>
                  <a href="#work" className="hover:text-[#FECE03] transition-colors">
                    Client Case Studies
                  </a>
                </li>
                <li>
                  <a href="#packages" className="hover:text-[#FECE03] transition-colors">
                    INR Growth Packages
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-[#FECE03] transition-colors">
                    Common Questions
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact Details */}
            <div className="md:col-span-4 space-y-3">
              <h3 className="font-sans text-[12.5px] uppercase tracking-[0.12em] text-[#FECE03] font-bold">
                Hyderabad Headquarters
              </h3>
              <ul className="space-y-3 text-[14.5px] text-[#F5F2EC] font-medium">
                <li className="flex items-start gap-2.5">
                  <MapPin className="h-4 w-4 text-[#FECE03] shrink-0 mt-1" strokeWidth={2.1} aria-hidden="true" />
                  <a
                    href={SITE_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#FECE03] transition-colors leading-[1.55]"
                  >
                    {SITE_INFO.addressFull}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 text-[#FECE03] shrink-0" strokeWidth={2.1} aria-hidden="true" />
                  <a href={SITE_INFO.phoneHref} className="hover:text-[#FECE03] transition-colors tabular-nums">
                    {SITE_INFO.phoneDisplay}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 text-[#FECE03] shrink-0" strokeWidth={2.1} aria-hidden="true" />
                  <a href={`mailto:${SITE_INFO.email}`} className="hover:text-[#FECE03] transition-colors">
                    {SITE_INFO.email}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-7 pr-16 sm:pr-72 lg:pr-80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[13.5px] text-[#F5F2EC]">
            <div className="flex items-center gap-2 font-medium">
              <CheckCircle2 className="h-4 w-4 text-[#FECE03]" strokeWidth={2.1} aria-hidden="true" />
              <span>© {new Date().getFullYear()} {SITE_INFO.brand}. All rights reserved.</span>
            </div>

            <div className="flex items-center gap-5 font-semibold">
              <button
                type="button"
                onClick={() => setLegalTab('privacy')}
                className="hover:text-[#FECE03] transition-colors"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => setLegalTab('terms')}
                className="hover:text-[#FECE03] transition-colors"
              >
                Terms of Engagement
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Bantaram Sanvika 3D Avatar Widget */}
      <FounderAvatarWidget onOpenConsultation={openConsultation} />

      {/* Lazy Dialogs */}
      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onRequestConsultation={(name) => openConsultation(name)}
      />
      <ConsultationModal
        isOpen={consultationOpen}
        initialTopic={consultationTopic}
        onClose={() => setConsultationOpen(false)}
      />
      <LegalModal tab={legalTab} onClose={() => setLegalTab(null)} />
    </div>
  );
}

export default App;
