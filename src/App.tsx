import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { useLenis } from 'lenis/react';
import {
  ArrowRight,
  Menu,
  X,
  MessageCircle,
  MapPin,
  Phone,
  Mail,
  CheckCircle2,
} from 'lucide-react';
import { gsap, ScrollTrigger, useGSAP } from './lib/gsapSetup';
import {
  buildHashUrl,
  resolveRouteFromLocation,
  type AppRoute,
} from './lib/router';
import {
  APPROACH_STEPS,
  HERO_STATS,
  SITE_INFO,
} from './data/idmContent';
import { ConsultationModal } from './components/ConsultationModal';
import { LegalModal, type LegalTab } from './components/LegalModal';
import { FounderAvatarWidget } from './components/FounderAvatarWidget';
import { QuickGmbServices } from './components/QuickGmbServices';
import { FaqAccordion } from './components/FaqAccordion';
import { BrandLogo } from './components/BrandLogo';
import {
  CornerButton,
  MagneticWrap,
  SpotlightNav,
  TextRoll,
  TiltCard,
} from './components/MotionPrimitives';
import { ClientLogoMarquee } from './components/ClientLogoMarquee';
import { ServicesMegaMenu } from './components/ServicesMegaMenu';
import { HeroMetricBaseline } from './components/HeroTelemetryShowcase';
import { HeroSideGraph } from './components/HeroGrowthCanvas';
import {
  ServicesCarousel,
  TestimonialShutterCarousel,
} from './components/Carousels';
import { ServicesHubPage } from './components/ServicesHubPage';
import { ServiceDetailPage } from './components/ServiceDetailPage';
import { AuditCaptureBar } from './components/AuditCaptureBar';
import { IndustriesWeServe } from './components/IndustriesWeServe';

const NAV_ITEMS = [
  { label: 'Services', href: '#/services' },
  { label: 'GBP Solutions', href: '#gmb-services' },
  { label: 'Industries', href: '#industries' },
  { label: 'Process', href: '#approach' },
  { label: 'FAQ', href: '#faq' },
];

export function App() {
  const [route, setRoute] = useState<AppRoute>(() => resolveRouteFromLocation());
  const [consultationOpen, setConsultationOpen] = useState(false);
  const [consultationTopic, setConsultationTopic] = useState('');
  const [legalTab, setLegalTab] = useState<LegalTab>(null);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);

  const rootRef = useRef<HTMLDivElement>(null);
  const pendingSectionRef = useRef<string | null>(null);
  const megaMenuTimerRef = useRef<number | null>(null);
  const lenis = useLenis();

  const openMegaMenu = () => {
    if (megaMenuTimerRef.current) {
      window.clearTimeout(megaMenuTimerRef.current);
      megaMenuTimerRef.current = null;
    }
    setMegaMenuOpen(true);
  };

  const scheduleCloseMegaMenu = () => {
    if (megaMenuTimerRef.current) {
      window.clearTimeout(megaMenuTimerRef.current);
    }
    megaMenuTimerRef.current = window.setTimeout(() => {
      setMegaMenuOpen(false);
    }, 140);
  };

  // OriginKit-inspired floating navigation morph on scroll
  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Keep hybrid hash/path routes synchronized on browser navigation
  useEffect(() => {
    const syncRoute = () => {
      setRoute(resolveRouteFromLocation());
    };
    window.addEventListener('hashchange', syncRoute);
    window.addEventListener('popstate', syncRoute);
    return () => {
      window.removeEventListener('hashchange', syncRoute);
      window.removeEventListener('popstate', syncRoute);
    };
  }, []);

  // Update document title and restore clean scroll / ScrollTrigger offsets per view
  useEffect(() => {
    if (route.type === 'services-hub') {
      document.title = 'All Services — Full-Stack Growth & AI | IDM Smart Tech';
    } else if (route.type === 'service-detail') {
      document.title = `${route.service.shortName} | IDM Smart Tech`;
    } else {
      document.title = 'IDM Smart Tech | Marketing & Technology Agency for Measurable Growth';
    }

    if (route.type !== 'home') {
      if (lenis) {
        lenis.scrollTo(0, { immediate: true });
      } else {
        window.scrollTo(0, 0);
      }
      return;
    }

    if (pendingSectionRef.current) {
      const targetId = pendingSectionRef.current;
      pendingSectionRef.current = null;
      requestAnimationFrame(() => {
        ScrollTrigger.refresh();
        const el = document.getElementById(targetId);
        if (el) {
          if (lenis) {
            lenis.scrollTo(el, { offset: -76 });
          } else {
            el.scrollIntoView({ behavior: 'smooth' });
          }
        }
      });
    } else {
      requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });
    }
  }, [route, lenis]);

  // Pause Lenis smooth scrolling whenever a modal or mobile drawer is open
  useEffect(() => {
    if (!lenis) return;
    const isLocked = Boolean(consultationOpen || legalTab || mobileNavOpen);
    if (isLocked) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [lenis, consultationOpen, legalTab, mobileNavOpen]);

  useGSAP(
    () => {
      // 1. Top reading progress spine synchronized cleanly with Lenis scroll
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

      if (route.type !== 'home') {
        return;
      }

      // 2. Hero Masked Line Choreography
      gsap.from('[data-hero-line]', {
        yPercent: 105,
        duration: 0.78,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform',
      });

      // 3. Hero Sun Yellow Highlight Sweep
      gsap.from('[data-hero-highlight]', {
        clipPath: 'inset(0 100% 0 0)',
        duration: 0.65,
        delay: 0.24,
        ease: 'power3.out',
        clearProps: 'clipPath',
      });

      // 4. Hero Subcopy & CTAs
      gsap.from('[data-hero-fade]', {
        y: 18,
        opacity: 0,
        duration: 0.6,
        stagger: 0.09,
        delay: 0.14,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      // 5. Approach Scroll-Scrubbed Golden SVG Connector Spine
      const spine = document.querySelector<SVGPathElement>('[data-approach-svg-line]');
      if (spine) {
        const len = spine.getTotalLength();
        gsap.set(spine, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(spine, {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: '[data-approach-grid]',
            start: 'top 86%',
            end: 'bottom 68%',
            scrub: 0.4,
          },
        });
      }

      gsap.from('[data-approach-card]', {
        y: 22,
        opacity: 0,
        duration: 0.52,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '[data-approach-grid]',
          start: 'top 88%',
          once: true,
        },
      });
    },
    { scope: rootRef, dependencies: [route.type], revertOnUpdate: true }
  );

  const openConsultation = (topic = '') => {
    setConsultationTopic(topic);
    setConsultationOpen(true);
  };

  const navigateToPath = (path: string) => {
    pendingSectionRef.current = null;
    setMobileNavOpen(false);
    const nextHash = buildHashUrl(path);
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    } else {
      setRoute(resolveRouteFromLocation());
    }
    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
  };

  const navigateToHomeSection = (sectionHref: string) => {
    const targetId = sectionHref.replace(/^#/, '');
    setMobileNavOpen(false);
    if (route.type !== 'home') {
      pendingSectionRef.current = targetId;
      window.location.hash = buildHashUrl('/');
      return;
    }
    const targetEl = document.getElementById(targetId);
    if (targetEl) {
      if (lenis) {
        lenis.scrollTo(targetEl, { offset: -76 });
      } else {
        targetEl.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const handleNavItemClick = (
    item: { label: string; href: string },
    e: MouseEvent<HTMLAnchorElement>
  ) => {
    e.preventDefault();
    if (item.href.startsWith('#/')) {
      navigateToPath(item.href.slice(1));
      return;
    }
    navigateToHomeSection(item.href);
  };

  const activeNavHref =
    route.type === 'services-hub' || route.type === 'service-detail' ? '#/services' : undefined;

  return (
    <div ref={rootRef} className="relative min-h-screen bg-[#FAF8F5] text-[#011D42]">
      {/* OriginKit Scrolled Floating Navigation Rail + VengeanceUI Spotlight + Skiper-UI TextRoll */}
      <header
        className={`sticky top-0 z-40 w-full transition-[padding] duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] ${
          isScrolled ? 'px-3 sm:px-6 pt-2.5' : 'px-0 pt-0'
        }`}
      >
        <div
          className={`relative mx-auto overflow-hidden transition-[max-width,border-radius,background-color,box-shadow] duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] ${
            isScrolled
              ? 'max-w-[1180px] rounded-2xl bg-white/95 backdrop-blur-md shadow-[var(--shadow-surface-hover)] ring-1 ring-[#011D42]/12'
              : 'max-w-full bg-white/94 backdrop-blur-md border-b border-[#011D42]/8'
          }`}
        >
          <div
            data-scroll-progress
            aria-hidden="true"
            className="absolute bottom-0 left-0 h-[2px] w-full origin-left scale-x-0 bg-[#FECE03] pointer-events-none z-10"
          />

          <div
            className={`mx-auto max-w-[1240px] px-5 md:px-8 flex items-center justify-between gap-4 transition-[height] duration-300 ${
              isScrolled ? 'h-[66px]' : 'h-[76px]'
            }`}
          >
          <a
            href="#/"
            onClick={(e) => {
              e.preventDefault();
              navigateToPath('/');
            }}
            className="focus-visible:outline-none"
          >
            <BrandLogo variant="light" size="sm" showWordmark showTagline />
          </a>

          {/* Interactive Spotlight Capsule with TextRoll items + Hover Services MegaMenu */}
          <SpotlightNav
            items={NAV_ITEMS}
            activeHref={activeNavHref}
            onItemClick={(item, e) => {
              setMegaMenuOpen(false);
              handleNavItemClick(item, e);
            }}
            onItemHover={(item) => {
              if (item?.label === 'Services') {
                openMegaMenu();
              } else {
                scheduleCloseMegaMenu();
              }
            }}
          />

          {/* Header Actions */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href={SITE_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Message IDM Smart Tech on WhatsApp"
              className="group idm-press inline-flex items-center gap-2 rounded-md bg-white hover:bg-[#FFFBEB] text-[#011D42] ring-1 ring-[#011D42]/12 pl-3.5 pr-4 py-2.5 text-[13.5px] font-semibold transition-[background-color,transform] duration-150"
            >
              <MessageCircle className="h-4 w-4 text-[#011D42]" strokeWidth={1.85} aria-hidden="true" />
              <TextRoll label="WhatsApp" />
            </a>

            <CornerButton
              variant="navy"
              onClick={() => openConsultation('Free Growth & Audit Session')}
              className="py-2.5 text-[13.5px]"
            >
              Book Free Audit
            </CornerButton>
          </div>

          {/* Mobile Menu Toggle (44x44px minimum target) */}
          <button
            type="button"
            onClick={() => setMobileNavOpen((prev) => !prev)}
            aria-label={mobileNavOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileNavOpen}
            className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-lg bg-white ring-1 ring-[#011D42]/12 text-[#011D42]"
          >
            {mobileNavOpen ? (
              <X className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileNavOpen && (
          <div
            data-lenis-prevent
            className="lg:hidden border-t border-[#011D42]/10 bg-white px-6 py-5 shadow-lg space-y-4"
          >
            <nav className="flex flex-col gap-3 text-[15px] font-semibold text-[#011D42]">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNavItemClick(item, e)}
                  className="py-1.5"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="grid grid-cols-2 gap-2.5 pt-2">
              <a
                href={SITE_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="idm-press inline-flex items-center justify-center gap-2 rounded-md bg-[#F3EFE8] text-[#011D42] py-3 text-[13.5px] font-semibold"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={1.85} aria-hidden="true" />
                <span>WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={() => {
                  setMobileNavOpen(false);
                  openConsultation('Free Growth & Audit Session');
                }}
                className="idm-press inline-flex items-center justify-center gap-1.5 rounded-md bg-[#011D42] text-[#FECE03] py-3 text-[13.5px] font-semibold"
              >
                <span>Free Audit</span>
                <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
        </div>

        {/* Hover-Activated 21st.dev Services Mega Menu */}
        <ServicesMegaMenu
          isOpen={megaMenuOpen}
          onMouseEnter={openMegaMenu}
          onMouseLeave={scheduleCloseMegaMenu}
          onSelectService={(slug) => {
            setMegaMenuOpen(false);
            navigateToPath(`/services/${slug}`);
          }}
          onOpenServicesHub={() => {
            setMegaMenuOpen(false);
            navigateToPath('/services');
          }}
          onOpenSpeedFixes={() => {
            setMegaMenuOpen(false);
            navigateToHomeSection('#gmb-services');
          }}
        />
      </header>

      <main id="top" className="relative z-10">
        {route.type === 'services-hub' ? (
          <ServicesHubPage
            onBackHome={() => navigateToPath('/')}
            onSelectService={(slug) => navigateToPath(`/services/${slug}`)}
            onOpenConsultation={openConsultation}
          />
        ) : route.type === 'service-detail' ? (
          <ServiceDetailPage
            key={route.service.slug}
            service={route.service}
            onBackHome={() => navigateToPath('/')}
            onNavigateServicesHub={() => navigateToPath('/services')}
            onSelectService={(slug) => navigateToPath(`/services/${slug}`)}
            onOpenConsultation={openConsultation}
          />
        ) : (
          <>
            {/* 1. HERO — Dominant Marketing-Only Typography (8 cols) + Sleek Side Graph (4 cols) */}
            <section
              data-hero-section
              className="idm-hero-glow relative w-full min-h-[calc(100vh-150px)] flex items-center bg-[#FAF8F5] overflow-x-clip"
            >
              {/* Subtle Architectural Drafting Dot Grid Backdrop */}
              <div
                aria-hidden="true"
                className="idm-hero-grid pointer-events-none absolute inset-0"
              />

              {/* Crisp Corner Registration Crosshairs */}
              <span
                aria-hidden="true"
                className="pointer-events-none hidden lg:block absolute top-8 left-10 font-mono text-[16px] leading-none text-[#011D42]/30 select-none"
              >
                +
              </span>
              <span
                aria-hidden="true"
                className="pointer-events-none hidden lg:block absolute top-8 right-10 font-mono text-[16px] leading-none text-[#011D42]/30 select-none"
              >
                +
              </span>
              <span
                aria-hidden="true"
                className="pointer-events-none hidden lg:block absolute bottom-8 left-10 font-mono text-[16px] leading-none text-[#011D42]/30 select-none"
              >
                +
              </span>
              <span
                aria-hidden="true"
                className="pointer-events-none hidden lg:block absolute bottom-8 right-10 font-mono text-[16px] leading-none text-[#011D42]/30 select-none"
              >
                +
              </span>

              <div className="relative z-10 mx-auto w-full max-w-[1320px] px-6 md:px-10 py-12 lg:py-16">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
                  {/* Left 8 Cols: Dominant Marketing-Only Editorial Statement */}
                  <div className="lg:col-span-8 text-center lg:text-left">
                    <h1 className="font-serif text-[38px] sm:text-[56px] lg:text-[64px] xl:text-[74px] font-extrabold leading-[1.08] sm:leading-[1.03] tracking-[-0.04em] text-[#011D42]">
                      <span className="block sm:overflow-hidden pb-0.5">
                        <span data-hero-line className="block">
                          Digital marketing
                        </span>
                      </span>
                      <span className="block sm:overflow-hidden pt-1 pb-2">
                        <span data-hero-line className="block">
                          built for{' '}
                          <span
                            data-hero-highlight
                            className="font-editorial inline-block whitespace-nowrap bg-[#FECE03] text-[#011D42] italic font-normal text-[1.12em] px-3 sm:px-4.5 py-0.5 leading-[0.95] rounded-2xl"
                          >
                            measurable
                          </span>{' '}
                          growth
                        </span>
                      </span>
                    </h1>

                    <p
                      data-hero-fade
                      className="mx-auto lg:mx-0 mt-5 max-w-[560px] text-[17px] sm:text-[19.5px] leading-[1.52] text-[#132B5E] font-normal"
                    >
                      Google Maps authority, high-ROAS paid media, and SEO engineered for real revenue.
                    </p>

                    <div
                      data-hero-fade
                      className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-3.5"
                    >
                      <MagneticWrap>
                        <CornerButton
                          variant="navy"
                          onClick={() => openConsultation('Free 20-Min Strategy & Audit')}
                          className="py-3.5 px-6.5 text-[15px]"
                        >
                          Book Free Growth Audit
                        </CornerButton>
                      </MagneticWrap>

                      <a
                        href={SITE_INFO.whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group idm-press inline-flex items-center gap-2 rounded-md border border-[#011D42]/18 bg-white hover:bg-[#FFFBEB] text-[#011D42] pl-5 pr-5.5 py-3.5 text-[15px] font-semibold transition-[background-color,border-color,transform] duration-150"
                      >
                        <MessageCircle className="h-4.5 w-4.5 text-[#011D42]" strokeWidth={1.85} aria-hidden="true" />
                        <TextRoll label="Chat on WhatsApp" />
                      </a>
                    </div>
                  </div>

                  {/* Right 4 Cols: Sleek Supporting Growth Graph */}
                  <div data-hero-fade className="lg:col-span-4">
                    <TiltCard className="w-full">
                      <HeroSideGraph />
                    </TiltCard>
                  </div>
                </div>
              </div>
            </section>

            {/* CONTINUOUS REAL CLIENT LOGOS HORIZONTAL MARQUEE */}
            <ClientLogoMarquee />

            {/* 2. FREE 24-HOUR AUDIT BAR */}
            <AuditCaptureBar variant="banner" />

            {/* 3. QUICK GBP SOLUTIONS */}
            <QuickGmbServices onOpenConsultation={openConsultation} />

            {/* 4. SERVICES CAROUSEL */}
            <ServicesCarousel
              onNavigateService={(slug) => navigateToPath(`/services/${slug}`)}
              onOpenServicesHub={() => navigateToPath('/services')}
            />

            {/* 5. INDUSTRIES WE SERVE */}
            <IndustriesWeServe onOpenConsultation={openConsultation} />

            {/* 6. TESTIMONIALS & BASELINE METRICS */}
            <section
              aria-label="Client testimonials and agency benchmarks"
              className="w-full bg-white border-b border-[#011D42]/12 py-20 lg:py-28"
            >
              <TestimonialShutterCarousel />
              <div className="mx-auto max-w-[1240px] px-6 md:px-10 mt-10">
                <HeroMetricBaseline stats={HERO_STATS} />
              </div>
            </section>

            {/* 7. 3-STEP EXECUTION PROCESS */}
            <section
              id="approach"
              aria-label="Our 3-Step Execution Methodology"
              className="w-full bg-[#FAF8F5] border-b border-[#011D42]/12 py-20 lg:py-28"
            >
              <div className="mx-auto max-w-[1240px] px-6 md:px-10">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
                  <div>
                    <h2 className="font-serif text-[32px] sm:text-[42px] font-semibold leading-[1.12] tracking-[-0.02em] text-[#011D42]">
                      From audit to compounding growth
                    </h2>
                    <p className="mt-2.5 text-[15px] text-[#132B5E] font-medium max-w-md">
                      Three focused stages from diagnosis to measurable scale.
                    </p>
                  </div>
                </div>

                <div data-approach-grid className="relative">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 1200 12"
                    preserveAspectRatio="none"
                    className="hidden md:block w-full h-3 mb-4 overflow-visible"
                  >
                    <line
                      x1="0"
                      y1="6"
                      x2="1200"
                      y2="6"
                      stroke="rgba(1, 29, 66, 0.16)"
                      strokeWidth="2"
                      strokeDasharray="4 7"
                      strokeLinecap="round"
                    />
                    <path
                      data-approach-svg-line
                      d="M 0 6 L 1200 6"
                      fill="none"
                      stroke="#FECE03"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  </svg>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    {APPROACH_STEPS.map((step, index) => (
                      <article
                        key={step.title}
                        data-approach-card
                        className="idm-card bg-white p-6 sm:p-7 flex flex-col justify-between"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-mono text-[12.5px] font-semibold text-[#011D42] tabular-nums">
                              Step {index + 1}
                            </span>
                            <span className="font-mono text-[12px] font-medium text-[#2C4473]">
                              {step.timing}
                            </span>
                          </div>

                          <h3 className="mt-4 font-serif text-[22px] font-semibold text-[#011D42]">
                            {step.title}
                          </h3>

                          <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#132B5E]">
                            {step.description}
                          </p>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* 8. FAQ ACCORDION */}
            <FaqAccordion />
          </>
        )}
      </main>

      {/* LIGHT WARM LINEN FOOTER */}
      <footer
        id="contact"
        className="relative z-10 w-full bg-[#F3EFE8] text-[#011D42] border-t-4 border-t-[#FECE03]"
      >
        <div className="mx-auto max-w-[1240px] px-6 md:px-10 pt-14 pb-28 sm:py-16 sm:pb-24">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#011D42]/12">
            {/* Brand Column */}
            <div className="md:col-span-4 space-y-4">
              <BrandLogo variant="light" size="md" showWordmark showTagline />
              <p className="max-w-sm text-[15px] leading-[1.65] text-[#132B5E]">
                Performance marketing, Google Maps authority, conversion software, and AI workflows engineered for measurable revenue.
              </p>

              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href={SITE_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="idm-press inline-flex items-center gap-2 rounded-md bg-[#011D42] hover:bg-[#102D5E] text-[#FECE03] pl-3.5 pr-4 py-2.5 text-[13.5px] font-semibold transition-[background-color,transform] duration-150"
                >
                  <MessageCircle className="h-4 w-4" strokeWidth={1.85} aria-hidden="true" />
                  <span>WhatsApp us</span>
                </a>
                <button
                  type="button"
                  onClick={() => openConsultation('Footer Consultation Request')}
                  className="idm-press inline-flex items-center gap-1.5 rounded-md bg-white hover:bg-[#FFFBEB] text-[#011D42] ring-1 ring-[#011D42]/15 pl-4 pr-3.5 py-2.5 text-[13.5px] font-semibold transition-[background-color,transform] duration-150"
                >
                  <span>Schedule audit</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.85} aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Direct Navigation */}
            <div className="md:col-span-2 space-y-3">
              <h3 className="font-sans text-[13px] text-[#011D42] font-bold">
                Quick links
              </h3>
              <ul className="space-y-2.5 text-[14.5px] text-[#132B5E]">
                <li>
                  <a
                    href="#gmb-services"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateToHomeSection('#gmb-services');
                    }}
                    className="hover:text-[#011D42] transition-colors"
                  >
                    GBP Solutions
                  </a>
                </li>
                <li>
                  <a
                    href="#all-services"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateToHomeSection('#all-services');
                    }}
                    className="hover:text-[#011D42] transition-colors"
                  >
                    Full-Stack Services
                  </a>
                </li>
                <li>
                  <a
                    href="#industries"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateToHomeSection('#industries');
                    }}
                    className="hover:text-[#011D42] transition-colors"
                  >
                    Industries
                  </a>
                </li>
                <li>
                  <a
                    href="#approach"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateToHomeSection('#approach');
                    }}
                    className="hover:text-[#011D42] transition-colors"
                  >
                    Our Process
                  </a>
                </li>
                <li>
                  <a
                    href="#faq"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateToHomeSection('#faq');
                    }}
                    className="hover:text-[#011D42] transition-colors"
                  >
                    Common Questions
                  </a>
                </li>
              </ul>
            </div>

            {/* Dedicated Service Pages */}
            <div className="md:col-span-3 space-y-3">
              <h3 className="font-sans text-[13px] text-[#011D42] font-bold">
                Specialized services
              </h3>
              <ul className="space-y-2.5 text-[14.5px] text-[#132B5E]">
                <li>
                  <a
                    href="#/services"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateToPath('/services');
                    }}
                    className="hover:text-[#011D42] transition-colors font-semibold text-[#011D42] underline decoration-[#FECE03] decoration-2 underline-offset-4"
                  >
                    All Services →
                  </a>
                </li>
                <li>
                  <a
                    href="#/services/local-seo"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateToPath('/services/local-seo');
                    }}
                    className="hover:text-[#011D42] transition-colors"
                  >
                    Local SEO &amp; Maps
                  </a>
                </li>
                <li>
                  <a
                    href="#/services/ai-seo"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateToPath('/services/ai-seo');
                    }}
                    className="hover:text-[#011D42] transition-colors"
                  >
                    AI SEO &amp; LLMO Search
                  </a>
                </li>
                <li>
                  <a
                    href="#/services/google-ads"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateToPath('/services/google-ads');
                    }}
                    className="hover:text-[#011D42] transition-colors"
                  >
                    Google &amp; Meta Ads
                  </a>
                </li>
                <li>
                  <a
                    href="#/services/lead-generation"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateToPath('/services/lead-generation');
                    }}
                    className="hover:text-[#011D42] transition-colors"
                  >
                    Lead Generation Systems
                  </a>
                </li>
                <li>
                  <a
                    href="#/services/web-development"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateToPath('/services/web-development');
                    }}
                    className="hover:text-[#011D42] transition-colors"
                  >
                    Web, Apps &amp; AI Automation
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact Details */}
            <div className="md:col-span-3 space-y-3">
              <h3 className="font-sans text-[13px] text-[#011D42] font-bold">
                Hyderabad headquarters
              </h3>
              <ul className="space-y-3 text-[14.5px] text-[#132B5E]">
                <li className="flex items-start gap-2.5">
                  <MapPin className="h-4 w-4 text-[#011D42] shrink-0 mt-1" strokeWidth={1.85} aria-hidden="true" />
                  <a
                    href={SITE_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#011D42] transition-colors leading-[1.55]"
                  >
                    {SITE_INFO.addressFull}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 text-[#011D42] shrink-0" strokeWidth={1.85} aria-hidden="true" />
                  <a href={SITE_INFO.phoneHref} className="hover:text-[#011D42] transition-colors tabular-nums">
                    {SITE_INFO.phoneDisplay}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 text-[#011D42] shrink-0" strokeWidth={1.85} aria-hidden="true" />
                  <a href={`mailto:${SITE_INFO.email}`} className="hover:text-[#011D42] transition-colors">
                    {SITE_INFO.email}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-7 pr-16 sm:pr-72 lg:pr-80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[13.5px] text-[#132B5E]">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-[#011D42]" strokeWidth={1.85} aria-hidden="true" />
              <span>© {new Date().getFullYear()} {SITE_INFO.brand}. All rights reserved.</span>
            </div>

            <div className="flex items-center gap-5 font-medium">
              <button
                type="button"
                onClick={() => setLegalTab('privacy')}
                className="hover:text-[#011D42] transition-colors"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => setLegalTab('terms')}
                className="hover:text-[#011D42] transition-colors"
              >
                Terms of Engagement
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Bantaram Sanvika Widget */}
      <FounderAvatarWidget onOpenConsultation={openConsultation} />

      {/* Lazy Dialogs */}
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
