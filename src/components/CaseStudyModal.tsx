import { useEffect, useRef } from 'react';
import { X, ArrowRight, MessageCircle } from 'lucide-react';
import type { ProjectItem } from '../data/idmContent';
import { GeometricEmblem } from './GeometricEmblem';
import { gsap } from '../lib/gsapSetup';

interface CaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onRequestConsultation: (projectName: string) => void;
}

export function CaseStudyModal({
  project,
  onClose,
  onRequestConsultation,
}: CaseStudyModalProps) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      window.addEventListener('keydown', onKeyDown);
      if (panelRef.current) {
        gsap.fromTo(
          panelRef.current,
          { opacity: 0, y: 16, scale: 0.98 },
          { opacity: 1, y: 0, scale: 1, duration: 0.3, ease: 'power3.out' }
        );
      }
    }
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#011D42]/65 backdrop-blur-sm p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
    >
      <div
        ref={panelRef}
        data-lenis-prevent
        className="relative w-full max-w-2xl rounded-xl bg-white p-6 sm:p-9 shadow-2xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#011D42]/12 pb-5">
          <div className="flex items-center gap-3.5">
            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#011D42] text-[#FECE03]">
              <GeometricEmblem emblem={project.emblem} className="h-5 w-5" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2 text-[12.5px] font-sans text-[#132B5E] font-bold">
                <span>{project.industry}</span>
                <span>·</span>
                <span className="rounded-md bg-[#FFF5BE] text-[#011D42] px-2.5 py-0.5 font-extrabold">
                  {project.category}
                </span>
              </div>
              <h3
                id="case-study-title"
                className="font-serif text-[26px] sm:text-[30px] leading-tight text-[#011D42] font-bold mt-1"
              >
                {project.name}
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="idm-press inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#F3EFE8] hover:bg-[#011D42] text-[#011D42] hover:text-[#FECE03] transition-[background-color,color,transform] duration-150"
          >
            <X className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
          </button>
        </div>

        {/* Metrics */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3.5">
          {project.outcomes.map((item, idx) => (
            <div key={idx} className="rounded-lg bg-[#011D42] p-4 text-white">
              <div className="font-serif text-[26px] font-bold text-[#FECE03] leading-none tabular-nums">
                {item.value}
              </div>
              <div className="mt-2 font-sans text-[12px] uppercase tracking-wider text-[#FAF8F5] font-semibold">
                {item.label}
              </div>
            </div>
          ))}
        </div>

        <p className="mt-6 text-[15px] leading-[1.7] text-[#132B5E] font-medium">
          {project.summary}
        </p>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 rounded-lg bg-[#FAF8F5] px-4 py-3 text-[13px] font-sans text-[#011D42] border border-[#011D42]/10">
          <span className="text-[#132B5E] font-bold uppercase tracking-wider text-[12px]">
            Delivered Stack
          </span>
          <span className="font-bold">{project.stack}</span>
        </div>

        {project.testimonial && (
          <blockquote className="mt-5 rounded-lg bg-[#FFFBEB] p-5 ring-1 ring-[#FECE03]/80">
            <p className="font-serif italic text-[17.5px] leading-[1.55] text-[#011D42] font-semibold">
              &ldquo;{project.testimonial.quote}&rdquo;
            </p>
            <footer className="mt-3 text-[12.5px] font-sans uppercase tracking-wider text-[#132B5E] font-bold">
              {project.testimonial.author} · {project.testimonial.role}
            </footer>
          </blockquote>
        )}

        <div className="mt-7 flex flex-wrap items-center justify-end gap-3 pt-5 border-t border-[#011D42]/12">
          <a
            href={`https://wa.me/918519837818?text=${encodeURIComponent(
              `Hi IDM Smart Tech, I saw the ${project.name} case study and want similar results.`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="idm-press inline-flex items-center gap-2 rounded-md bg-[#FAF8F5] hover:bg-[#FFF5BE] text-[#011D42] pl-3.5 pr-4 py-3 text-[13.5px] font-bold ring-1 ring-[#011D42]/15 transition-[background-color,transform] duration-150"
          >
            <MessageCircle className="h-4 w-4" strokeWidth={2.1} aria-hidden="true" />
            <span>Discuss on WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => {
              const name = project.name;
              onClose();
              onRequestConsultation(name);
            }}
            className="idm-press inline-flex items-center gap-1.5 rounded-md bg-[#011D42] hover:bg-[#102D5E] text-[#FECE03] pl-4 pr-3.5 py-3 text-[13.5px] font-bold transition-[background-color,transform] duration-150"
          >
            <span>Book Similar Project</span>
            <ArrowRight className="h-4 w-4" strokeWidth={2.1} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
