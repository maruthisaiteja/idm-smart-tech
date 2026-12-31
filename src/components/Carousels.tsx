import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Layers,
  Pause,
  Play,
  Quote,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  CLIENT_TESTIMONIALS,
  getServiceEditorialImage,
  SERVICE_LANDING_PAGES,
  TEAM_COLLECTIVE,
  type ServiceCategoryGroup,
} from '../data/servicesData';
import { gsap, useGSAP } from '../lib/gsapSetup';
import { HighlightGrid, SpotlightCard, TiltCard } from './MotionPrimitives';

const SERVICE_FILTER_GROUPS: ServiceCategoryGroup[] = [
  'All',
  'Search & Growth',
  'Paid Media & Leads',
  'Content & Social',
  'Web, Apps & AI',
];

interface ServicesCarouselProps {
  onNavigateService: (slug: string) => void;
  onOpenServicesHub: () => void;
}

/**
 * Interactive Horizontal Snap Carousel + Category Filter for All 13 IDM Service Landing Pages
 */
export function ServicesCarousel({
  onNavigateService,
  onOpenServicesHub,
}: ServicesCarouselProps) {
  const [activeGroup, setActiveGroup] = useState<ServiceCategoryGroup>('All');
  const [activeIndex, setActiveIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from('[data-srv-header]', {
        y: 18,
        opacity: 0,
        duration: 0.52,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 88%',
          once: true,
        },
      });

      gsap.from('[data-srv-card]', {
        y: 22,
        opacity: 0,
        duration: 0.5,
        stagger: 0.06,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: trackRef.current,
          start: 'top 90%',
          once: true,
        },
      });
    },
    { scope: sectionRef }
  );

  const visibleServices =
    activeGroup === 'All'
      ? SERVICE_LANDING_PAGES
      : SERVICE_LANDING_PAGES.filter((s) => s.categoryGroup === activeGroup);

  useEffect(() => {
    setActiveIndex(0);
    if (trackRef.current) {
      trackRef.current.scrollTo({ left: 0, behavior: 'smooth' });
    }
  }, [activeGroup]);

  const scrollBySlide = (direction: -1 | 1) => {
    const nextIdx = Math.max(0, Math.min(visibleServices.length - 1, activeIndex + direction));
    setActiveIndex(nextIdx);
    const el = trackRef.current;
    if (!el) return;
    const step = el.clientWidth > 768 ? el.clientWidth * 0.65 : el.clientWidth * 0.88;
    el.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  const handleTrackScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    const cardWidth = el.firstElementChild?.getBoundingClientRect().width || 340;
    const idx = Math.round(el.scrollLeft / (cardWidth + 20));
    setActiveIndex(Math.max(0, Math.min(visibleServices.length - 1, idx)));
  };

  return (
    <section
      ref={sectionRef}
      id="all-services"
      aria-label="Full-Stack Marketing and Technology Services Carousel"
      className="w-full border-b border-[#011D42]/12 bg-[#FAF8F5] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-6 md:px-10">
        {/* Header & View Hub CTA */}
        <div
          data-srv-header
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#011D42]/12 mb-8"
        >
          <div>
            <span className="font-mono text-[12px] font-semibold text-[#2C4473] tracking-wide">
              Practice Index
            </span>
            <h2 className="mt-2 font-serif text-[36px] sm:text-[48px] font-semibold leading-[1.06] tracking-[-0.025em] text-[#011D42]">
              Full-stack growth &amp; engineering services
            </h2>
            <p className="mt-3 text-[15.5px] text-[#132B5E] max-w-2xl">
              Click any service to open its dedicated page.
            </p>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onOpenServicesHub}
              className="idm-press inline-flex items-center gap-2 rounded-md bg-[#011D42] hover:bg-[#102D5E] text-[#FECE03] pl-4 pr-3.5 py-2.5 text-[13px] font-semibold transition-[background-color,transform] duration-150"
            >
              <Layers className="h-4 w-4" strokeWidth={1.85} aria-hidden="true" />
              <span>View all services</span>
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Category Filter Tabs + Carousel Stepper Buttons */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div
            role="tablist"
            aria-label="Filter services by discipline"
            className="flex flex-wrap gap-1.5 rounded-lg bg-[#F3EFE8] p-1 ring-1 ring-[#011D42]/10"
          >
            {SERVICE_FILTER_GROUPS.map((grp) => {
              const isSelected = grp === activeGroup;
              return (
                <button
                  key={grp}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setActiveGroup(grp)}
                  className={`idm-press relative whitespace-nowrap rounded-md px-3 py-1.5 text-[12.5px] font-semibold transition-transform duration-150 ${
                    isSelected ? 'text-[#FECE03]' : 'text-[#132B5E] hover:text-[#011D42]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="services-filter-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-md bg-[#011D42] shadow-xs"
                    />
                  )}
                  <span className="relative z-10">{grp}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2.5 self-end sm:self-auto">
            <div
              aria-hidden="true"
              className="hidden sm:block h-1.5 w-24 rounded-full bg-[#011D42]/12 overflow-hidden mr-1"
            >
              <div
                className="h-full rounded-full bg-[#011D42] transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] origin-left"
                style={{
                  transform: `scaleX(${Math.min(1, (activeIndex + 1) / Math.max(1, visibleServices.length))})`,
                }}
              />
            </div>
            <button
              type="button"
              onClick={() => scrollBySlide(-1)}
              aria-label="Previous services slide"
              className="idm-press inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#FAF8F5] hover:bg-[#011D42] text-[#011D42] hover:text-[#FECE03] ring-1 ring-[#011D42]/14 transition-[background-color,color,transform] duration-150"
            >
              <ChevronLeft className="h-4.5 w-4.5" strokeWidth={2} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollBySlide(1)}
              aria-label="Next services slide"
              className="idm-press inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#011D42] hover:bg-[#102D5E] text-[#FECE03] transition-[background-color,transform] duration-150"
            >
              <ChevronRight className="h-4.5 w-4.5" strokeWidth={2} aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Snap-Scroll Horizontal Track */}
        <HighlightGrid>
          <div
            ref={trackRef}
            onScroll={handleTrackScroll}
            className="relative z-10 flex gap-5 overflow-x-auto snap-x snap-mandatory pb-4 scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {visibleServices.map((srv) => (
              <div
                key={srv.slug}
                data-srv-card
                data-highlight-item
                className="snap-start shrink-0 w-[86%] sm:w-[46%] lg:w-[31.5%] flex"
              >
                <TiltCard className="w-full flex">
                <SpotlightCard className="w-full flex rounded-2xl">
                <article
                  onClick={() => onNavigateService(srv.slug)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onNavigateService(srv.slug);
                    }
                  }}
                  aria-label={`Open ${srv.shortName} landing page`}
                  className="idm-card relative group flex flex-col justify-between w-full rounded-2xl bg-white cursor-pointer overflow-hidden transition-[background-color,box-shadow,transform] duration-250 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-1"
                >
                  <div>
                    <div className="relative overflow-hidden border-b border-[#011D42]/8 bg-[#EFECE5]">
                      <img
                        src={getServiceEditorialImage(srv)}
                        alt={srv.shortName}
                        className="w-full aspect-[16/10] object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-[1.06]"
                        loading="lazy"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#011D42]/28 to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-90"
                      />
                      <span className="absolute top-3 left-3 rounded-full bg-[#FECE03]/95 backdrop-blur-xs px-3 py-1 font-sans text-[11.5px] font-bold text-[#011D42] shadow-xs ring-1 ring-[#011D42]/10">
                        {srv.categoryGroup}
                      </span>
                    </div>
                    <div className="p-6">
                      <h3 className="font-serif text-[22px] font-semibold leading-[1.22] text-[#011D42]">
                        {srv.shortName}
                      </h3>

                      <p className="mt-2.5 text-[14.5px] leading-[1.58] text-[#132B5E] line-clamp-2">
                        {srv.heroLead}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {srv.capabilities.slice(0, 2).map((cap) => (
                          <span
                            key={cap.title}
                            className="rounded-md bg-[#FAF8F5] px-2.5 py-1 text-[11.5px] font-semibold text-[#132B5E] ring-1 ring-[#011D42]/10"
                          >
                            {cap.title}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mx-6 mb-5 pt-3 border-t border-[#011D42]/10 flex items-center justify-between text-[13px] font-semibold text-[#011D42]">
                    <span>Explore service</span>
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#F3EFE8] text-[#011D42] transition-[background-color,color,transform] duration-200 group-hover:bg-[#011D42] group-hover:text-[#FECE03] group-hover:translate-x-0.5">
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                    </span>
                  </div>

                  {/* Animated Sun Yellow Bottom Sweep Line */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-[#FECE03] transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-x-100"
                  />
                </article>
                </SpotlightCard>
                </TiltCard>
              </div>
            ))}
          </div>
        </HighlightGrid>

        {/* Pagination Dots */}
        <div className="mt-2 flex items-center justify-center gap-1.5">
          {visibleServices.map((srv, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={srv.slug}
                type="button"
                aria-label={`Jump to ${srv.shortName}`}
                onClick={() => {
                  setActiveIndex(idx);
                  const el = trackRef.current;
                  const child = el?.children[idx] as HTMLElement | undefined;
                  if (el && child) {
                    el.scrollTo({ left: child.offsetLeft, behavior: 'smooth' });
                  }
                }}
                className={`h-2 rounded-full transition-[width,background-color] duration-250 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                  active ? 'w-7 bg-[#011D42]' : 'w-2 bg-[#011D42]/22 hover:bg-[#011D42]/45'
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}

/**
 * Skiper-UI (skiper54 ClipPath Shutter) Client Testimonials Carousel
 */
export function TestimonialShutterCarousel() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isPausedByHover, setIsPausedByHover] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const count = CLIENT_TESTIMONIALS.length;
  const active = CLIENT_TESTIMONIALS[activeIdx];
  const progressRunning = isAutoPlaying && !isPausedByHover;

  useGSAP(
    () => {
      gsap.from('[data-review-stage]', {
        y: 24,
        opacity: 0,
        duration: 0.58,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 88%',
          once: true,
        },
      });
    },
    { scope: sectionRef }
  );

  useEffect(() => {
    if (!progressRunning) return;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % count);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [progressRunning, count]);

  return (
    <div
      ref={sectionRef as React.RefObject<HTMLDivElement>}
      id="testimonials"
      aria-label="Client Testimonials Carousel"
      className="mx-auto max-w-[1240px] px-6 md:px-10"
    >
      <SpotlightCard
        tone="light"
        className="rounded-2xl bg-white text-[#011D42] p-6 sm:p-10 shadow-[var(--shadow-surface-hover)] ring-1 ring-[#011D42]/12"
      >
        <div
          data-review-stage
          onMouseEnter={() => setIsPausedByHover(true)}
          onMouseLeave={() => setIsPausedByHover(false)}
        >
          <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#011D42]/12">
            <div>
              <h2 className="font-serif text-[26px] sm:text-[32px] font-semibold text-[#011D42]">
                Kind words from teams we&apos;ve helped grow
              </h2>
              <p className="mt-1 font-mono text-[12.5px] text-[#2C4473]">
                Verified client outcomes
              </p>
            </div>

            <div className="flex items-center gap-2 self-start sm:self-auto">
              <button
                type="button"
                onClick={() => setIsAutoPlaying((p) => !p)}
                aria-label={isAutoPlaying ? 'Pause testimonial rotation' : 'Play testimonial rotation'}
                className="idm-press inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#F3EFE8] hover:bg-[#011D42] text-[#011D42] hover:text-[#FECE03] transition-[background-color,color,transform] duration-150"
              >
                {isAutoPlaying ? (
                  <Pause className="h-4 w-4" strokeWidth={1.85} aria-hidden="true" />
                ) : (
                  <Play className="h-4 w-4 ml-0.5" strokeWidth={1.85} aria-hidden="true" />
                )}
              </button>

              <button
                type="button"
                onClick={() => setActiveIdx((prev) => (prev - 1 + count) % count)}
                aria-label="Previous testimonial"
                className="idm-press inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#F3EFE8] hover:bg-[#011D42] text-[#011D42] hover:text-[#FECE03] transition-[background-color,color,transform] duration-150"
              >
                <ArrowLeft className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => setActiveIdx((prev) => (prev + 1) % count)}
                aria-label="Next testimonial"
                className="idm-press inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#011D42] hover:bg-[#102D5E] text-[#FECE03] transition-[background-color,transform] duration-150"
              >
                <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              </button>
            </div>

            {/* Auto-Advance Progress Line */}
            <div aria-hidden="true" className="absolute left-0 right-0 -bottom-px h-[2px] overflow-hidden bg-[#011D42]/8">
              {progressRunning && (
                <div
                  key={`${activeIdx}-${progressRunning}`}
                  className="idm-progress-bar h-full w-full bg-[#011D42]"
                />
              )}
            </div>
          </div>

          {/* Active Shutter Stage */}
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 12, filter: 'blur(3px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: [0.32, 0.72, 0, 1] }}
              className="mt-7 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              <div className="lg:col-span-8 space-y-5">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#FFF5BE] text-[#011D42]">
                  <Quote className="h-5 w-5" strokeWidth={1.85} aria-hidden="true" />
                </span>
                <blockquote className="font-editorial italic text-[26px] sm:text-[34px] leading-[1.28] text-[#011D42] font-normal">
                  &ldquo;{active.quote}&rdquo;
                </blockquote>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <span className="font-sans text-[15px] font-bold text-[#011D42]">
                    {active.author}
                  </span>
                  <span className="text-[#011D42]/30">·</span>
                  <span className="font-sans text-[14px] text-[#2C4473] font-medium">
                    {active.role}, {active.company}
                  </span>
                </div>
              </div>

              <div className="lg:col-span-4 rounded-xl bg-[#FFFBEB] p-6 ring-1 ring-[#011D42]/12 flex flex-col justify-center">
                <span className="font-mono text-[12px] text-[#2C4473] font-semibold">Verified outcome</span>
                <div className="mt-3 font-serif text-[36px] sm:text-[40px] font-semibold text-[#011D42] leading-none tabular-nums">
                  {active.metric}
                </div>
                <p className="mt-2.5 text-[13.5px] text-[#132B5E]">
                  Delivered for {active.company}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Interactive Client Comment Cards Grid */}
          <div className="mt-7 pt-6 border-t border-[#011D42]/12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {CLIENT_TESTIMONIALS.map((t, idx) => {
              const isSelected = idx === activeIdx;
              const initials = t.author
                .split(' ')
                .map((part) => part[0])
                .join('')
                .slice(0, 2)
                .toUpperCase();
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  aria-pressed={isSelected}
                  className={`relative text-left rounded-xl p-4 transition-colors duration-200 ${
                    isSelected
                      ? 'bg-white text-[#011D42] shadow-sm'
                      : 'bg-[#FAF8F5] text-[#011D42] ring-1 ring-[#011D42]/8 hover:bg-[#FFFBEB]'
                  }`}
                >
                  {isSelected && (
                    <motion.div
                      layoutId="active-review-ring"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 rounded-xl ring-2 ring-[#011D42]"
                    />
                  )}
                  <div className="relative z-10 flex items-start gap-2.5 mb-2.5">
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#011D42] text-[#FECE03] font-mono text-[11px] font-bold">
                      {initials}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="text-[13px] font-semibold text-[#011D42] leading-snug">
                        {t.company}
                      </div>
                      <span className="mt-1 inline-block rounded-sm bg-[#FFF5BE] px-2 py-0.5 font-mono text-[10.5px] font-semibold text-[#011D42] tabular-nums">
                        {t.metric}
                      </span>
                    </div>
                  </div>
                  <p className="relative z-10 text-[12.5px] leading-[1.45] text-[#2C4473] line-clamp-2">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </SpotlightCard>
    </div>
  );
}

/**
 * Horizontal Snap Carousel for Verified Operator Collective
 */
export function TeamSnapCarousel() {
  const railRef = useRef<HTMLDivElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.from('[data-team-card]', {
        y: 18,
        opacity: 0,
        duration: 0.45,
        stagger: 0.06,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: railRef.current,
          start: 'top 90%',
          once: true,
        },
      });
    },
    { scope: wrapRef }
  );

  const nudge = (dir: -1 | 1) => {
    const el = railRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 320, behavior: 'smooth' });
  };

  return (
    <div ref={wrapRef} className="mt-10">
      <div className="flex items-center justify-between gap-4 mb-5">
        <div>
          <h3 className="font-serif text-[24px] sm:text-[28px] font-semibold text-[#011D42]">
            Specialist Growth &amp; SEO Collective
          </h3>
          <p className="mt-1 text-[14px] text-[#132B5E] font-medium">
            Senior marketers, Google Maps specialists, content strategists, and editors shipping under one roof.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => nudge(-1)}
            aria-label="Scroll team carousel left"
            className="idm-press inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white hover:bg-[#011D42] text-[#011D42] hover:text-[#FECE03] ring-1 ring-[#011D42]/12 transition-[background-color,color,transform] duration-150"
          >
            <ChevronLeft className="h-4.5 w-4.5" strokeWidth={2} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => nudge(1)}
            aria-label="Scroll team carousel right"
            className="idm-press inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#011D42] hover:bg-[#102D5E] text-[#FECE03] transition-[background-color,transform] duration-150"
          >
            <ChevronRight className="h-4.5 w-4.5" strokeWidth={2} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div
        ref={railRef}
        className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-3 scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {TEAM_COLLECTIVE.map((member) => (
          <SpotlightCard
            key={member.name}
            className="snap-start shrink-0 w-[272px] sm:w-[295px] flex rounded-xl"
          >
            <article
              data-team-card
              className="idm-card w-full p-5 flex flex-col justify-between bg-white/95"
            >
            <div>
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#011D42] text-[#FECE03] font-serif text-[16px] font-semibold ring-2 ring-[#FECE03]">
                  {member.initials}
                </div>
                <div>
                  <h4 className="font-serif text-[18px] font-semibold text-[#011D42]">
                    {member.name}
                  </h4>
                  <p className="font-sans text-[12.5px] font-medium text-[#2C4473]">
                    {member.role}
                  </p>
                </div>
              </div>

              <p className="mt-3.5 text-[13.5px] leading-[1.55] text-[#132B5E]">
                {member.bio}
              </p>
            </div>
            </article>
          </SpotlightCard>
        ))}
      </div>
    </div>
  );
}
