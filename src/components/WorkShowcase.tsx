import { useRef, useState } from 'react';
import { ArrowUpRight, Quote } from 'lucide-react';
import { motion } from 'motion/react';
import { gsap, useGSAP } from '../lib/gsapSetup';
import { GeometricEmblem } from './GeometricEmblem';
import { type ProjectItem, type WorkFilterGroup } from '../data/idmContent';

interface WorkShowcaseProps {
  projects: ProjectItem[];
  onSelectProject: (project: ProjectItem) => void;
}

const WORK_FILTERS: { id: WorkFilterGroup; label: string }[] = [
  { id: 'all', label: 'All Work' },
  { id: 'local', label: 'Local SEO & GMB' },
  { id: 'paid', label: 'Paid Media' },
  { id: 'build', label: 'Web, Apps & ERP' },
];

export function WorkShowcase({ projects, onSelectProject }: WorkShowcaseProps) {
  const [workFilter, setWorkFilter] = useState<WorkFilterGroup>('all');
  const [expandedBladeId, setExpandedBladeId] = useState<string>(projects[0]?.id ?? '');
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from('[data-work-header]', {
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

      gsap.from('[data-work-stage]', {
        y: 24,
        opacity: 0,
        duration: 0.58,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '[data-work-stage]',
          start: 'top 90%',
          once: true,
        },
      });
    },
    { scope: sectionRef }
  );

  const filtered =
    workFilter === 'all'
      ? projects
      : projects.filter((p) => p.filterGroup === workFilter);

  // Featured interactive expanding blades show up to 5 focal projects
  const desktopBlades = filtered.slice(0, 5);
  const effectiveActiveId = desktopBlades.some((b) => b.id === expandedBladeId)
    ? expandedBladeId
    : desktopBlades[0]?.id ?? '';

  return (
    <section
      ref={sectionRef}
      id="work"
      aria-label="Selected Client Case Studies"
      className="w-full border-b border-[#011D42]/12 bg-white py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1240px] px-6 md:px-10">
        {/* Clean Editorial Header + Gliding Tabs */}
        <div
          data-work-header
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10"
        >
          <div>
            <h2 className="font-serif text-[32px] sm:text-[42px] font-semibold leading-[1.12] tracking-[-0.02em] text-[#011D42]">
              Selected client results
            </h2>
            <p className="mt-2.5 text-[15px] text-[#132B5E] font-medium max-w-xl">
              Hover or click any project to inspect client outcomes.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by service category"
            className="flex flex-wrap gap-1 rounded-lg bg-[#F3EFE8] p-1 self-start lg:self-auto ring-1 ring-[#011D42]/10"
          >
            {WORK_FILTERS.map((tab) => {
              const active = workFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setWorkFilter(tab.id)}
                  className={`idm-press relative rounded-md px-3.5 py-2 text-[13px] font-semibold transition-transform duration-150 ${
                    active ? 'text-[#FECE03]' : 'text-[#132B5E] hover:text-[#011D42]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="work-filter-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-md bg-[#011D42] shadow-xs"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* DESKTOP: HoverExpand Vertical Capability Blades */}
        <div data-work-stage className="hidden lg:flex gap-2.5 h-[400px] w-full">
          {desktopBlades.map((project, idx) => {
            const isExpanded = project.id === effectiveActiveId;
            return (
              <div
                key={project.id}
                onMouseEnter={() => setExpandedBladeId(project.id)}
                onFocus={() => setExpandedBladeId(project.id)}
                onClick={() => onSelectProject(project)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectProject(project);
                  }
                }}
                aria-label={`Inspect ${project.name} case study`}
                className={`group relative overflow-hidden rounded-xl cursor-pointer transition-[flex-grow,background-color,color] duration-350 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                  isExpanded
                    ? 'flex-[3.2] bg-white text-[#011D42] ring-2 ring-[#011D42] shadow-[var(--shadow-surface-hover)]'
                    : 'flex-[0.8] bg-[#FAF8F5] text-[#011D42] ring-1 ring-[#011D42]/12 hover:bg-[#FFFBEB]'
                }`}
              >
                {isExpanded ? (
                  <motion.div
                    key={`expanded-${project.id}`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.28, ease: [0.32, 0.72, 0, 1] }}
                    className="h-full p-7 flex flex-col justify-between"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3.5">
                        <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-[#FECE03] text-[#011D42] shrink-0">
                          <GeometricEmblem emblem={project.emblem} className="h-5 w-5" />
                        </span>
                        <div>
                          <div className="font-mono text-[12px] text-[#2C4473]">
                            0{idx + 1} · {project.category}
                          </div>
                          <h3 className="font-serif text-[26px] font-semibold leading-tight text-[#011D42]">
                            {project.name}
                          </h3>
                        </div>
                      </div>

                      <span className="rounded-md bg-[#011D42] text-[#FECE03] px-3 py-1 font-mono text-[13px] font-bold tabular-nums shrink-0">
                        {project.metricBadge}
                      </span>
                    </div>

                    <div className="space-y-4">
                      <p className="text-[16px] leading-[1.55] text-[#132B5E] font-medium max-w-xl">
                        {project.shortImpact}
                      </p>

                      {project.testimonial && (
                        <div className="rounded-lg bg-[#FAF8F5] border border-[#011D42]/10 p-4 flex items-start gap-3">
                          <Quote
                            className="h-4 w-4 text-[#011D42] shrink-0 mt-1"
                            strokeWidth={2}
                            aria-hidden="true"
                          />
                          <div>
                            <p className="font-editorial italic text-[17px] text-[#011D42] leading-snug">
                              &ldquo;{project.testimonial.quote}&rdquo;
                            </p>
                            <div className="mt-1.5 font-sans text-[12px] text-[#2C4473] font-semibold">
                              {project.testimonial.author}, {project.testimonial.role}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="pt-4 border-t border-[#011D42]/12 flex items-center justify-between">
                      <span className="font-mono text-[12.5px] text-[#2C4473]">
                        {project.stack}
                      </span>

                      <span className="inline-flex items-center gap-1.5 text-[13.5px] font-bold text-[#011D42] underline decoration-[#FECE03] decoration-2 underline-offset-4">
                        <span>Open full breakdown</span>
                        <ArrowUpRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                      </span>
                    </div>
                  </motion.div>
                ) : (
                  <div className="h-full p-4 flex flex-col items-center justify-between">
                    <span className="font-mono text-[12.5px] font-semibold text-[#2C4473]">
                      0{idx + 1}
                    </span>

                    <div className="flex-1 flex items-center justify-center">
                      <span
                        className="font-serif text-[18px] font-semibold tracking-tight text-[#011D42] whitespace-nowrap"
                        style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
                      >
                        {project.name}
                      </span>
                    </div>

                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white text-[#011D42] ring-1 ring-[#011D42]/12">
                      <GeometricEmblem emblem={project.emblem} className="h-4 w-4" />
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* MOBILE/TABLET Cards (< lg) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:hidden">
          {filtered.map((project) => (
            <button
              key={project.id}
              type="button"
              onClick={() => onSelectProject(project)}
              className="idm-card bg-[#FAF8F5] p-5 text-left flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="text-[12.5px] font-semibold text-[#132B5E]">
                    {project.category}
                  </span>
                  <span className="rounded-md bg-[#011D42] text-[#FECE03] px-2.5 py-0.5 font-mono text-[12px] font-bold tabular-nums">
                    {project.metricBadge}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#FFF5BE] text-[#011D42] shrink-0">
                    <GeometricEmblem emblem={project.emblem} className="h-4 w-4" />
                  </span>
                  <h3 className="font-serif text-[20px] font-semibold text-[#011D42]">
                    {project.name}
                  </h3>
                </div>
                <p className="mt-3 text-[14px] leading-[1.55] text-[#132B5E]">
                  {project.shortImpact}
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-[#011D42]/10 flex items-center justify-between text-[13px] font-semibold text-[#011D42]">
                <span>Inspect case study</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
