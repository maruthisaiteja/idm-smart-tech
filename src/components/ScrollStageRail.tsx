import { useEffect, useState } from 'react';
import { useLenis } from 'lenis/react';

const STAGES = [
  { id: 'top', label: 'Top' },
  { id: 'gmb-services', label: 'GBP' },
  { id: 'all-services', label: 'Services' },
  { id: 'industries', label: 'Sectors' },
  { id: 'mission', label: 'Mission' },
  { id: 'work', label: 'Work' },
  { id: 'testimonials', label: 'Reviews' },
  { id: 'packages', label: 'Packages' },
  { id: 'faq', label: 'FAQ' },
] as const;

export function ScrollStageRail() {
  const [activeId, setActiveId] = useState<string>('top');
  const lenis = useLenis();

  useEffect(() => {
    const elements = STAGES.map((stage) => document.getElementById(stage.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (visible.length === 0) return;
        visible.sort(
          (a, b) => Math.abs(a.boundingClientRect.top) - Math.abs(b.boundingClientRect.top)
        );
        const topEntry = visible[0];
        if (topEntry?.target.id) {
          setActiveId(topEntry.target.id);
        }
      },
      {
        rootMargin: '-38% 0px -48% 0px',
        threshold: [0, 0.25, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));

    const handleTopCheck = () => {
      if (window.scrollY < 180) {
        setActiveId('top');
      }
    };
    window.addEventListener('scroll', handleTopCheck, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleTopCheck);
    };
  }, []);

  const handleJump = (id: string) => {
    setActiveId(id);
    if (id === 'top') {
      if (lenis) {
        lenis.scrollTo(0, { duration: 1.05 });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }
    const target = document.getElementById(id);
    if (!target) return;
    if (lenis) {
      lenis.scrollTo(target, { offset: -84, duration: 1.15 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <aside
      aria-label="Section progress navigation"
      className="fixed right-3.5 top-1/2 -translate-y-1/2 z-30 hidden xl:flex flex-col items-end"
    >
      <div className="relative flex flex-col items-center gap-1 rounded-full bg-white/88 backdrop-blur-md py-2.5 px-1.5 shadow-[var(--shadow-surface-hover)] ring-1 ring-[#011D42]/10">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-4 bottom-4 left-1/2 w-px -translate-x-1/2 bg-[#011D42]/12"
        />

        {STAGES.map((stage) => {
          const isActive = activeId === stage.id;
          return (
            <button
              key={stage.id}
              type="button"
              onClick={() => handleJump(stage.id)}
              aria-label={`Jump to ${stage.label}`}
              aria-current={isActive ? 'true' : undefined}
              className="group relative flex h-6 w-6 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-[#011D42]"
            >
              <span
                className={`pointer-events-none absolute right-8 whitespace-nowrap rounded-md bg-[#011D42] px-2.5 py-1 font-mono text-[11px] font-semibold text-[#FECE03] shadow-md opacity-0 translate-x-1 transition-[opacity,transform] duration-150 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0`}
              >
                {stage.label}
              </span>

              <span
                className={`relative z-10 block rounded-full transition-[width,height,background-color,transform] duration-200 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                  isActive
                    ? 'h-3 w-3 bg-[#FECE03] ring-2 ring-[#011D42]'
                    : 'h-1.5 w-1.5 bg-[#011D42]/30 group-hover:h-2.5 group-hover:w-2.5 group-hover:bg-[#011D42]'
                }`}
              />
            </button>
          );
        })}
      </div>
    </aside>
  );
}
