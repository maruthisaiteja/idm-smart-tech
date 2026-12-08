import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { SITE_INFO } from '../data/idmContent';
import { gsap } from '../lib/gsapSetup';

export type LegalTab = 'privacy' | 'terms' | null;

interface LegalModalProps {
  tab: LegalTab;
  onClose: () => void;
}

export function LegalModal({ tab, onClose }: LegalModalProps) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (tab) {
      window.addEventListener('keydown', onKeyDown);
      if (panelRef.current) {
        gsap.fromTo(
          panelRef.current,
          { opacity: 0, y: 16, scale: 0.98 },
          { opacity: 1, y: 0, scale: 1, duration: 0.28, ease: 'power3.out' }
        );
      }
    }
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [tab, onClose]);

  if (!tab) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#011D42]/65 backdrop-blur-sm p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
    >
      <div
        ref={panelRef}
        data-lenis-prevent
        className="relative w-full max-w-2xl rounded-xl bg-white p-6 sm:p-9 shadow-2xl max-h-[88vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#011D42]/12 pb-5">
          <div>
            <div className="font-sans text-[12px] tracking-[0.1em] uppercase text-[#132B5E] font-bold">
              {SITE_INFO.brand} · Hyderabad
            </div>
            <h3
              id="legal-modal-title"
              className="mt-1 font-serif text-[26px] sm:text-[30px] leading-tight text-[#011D42] font-bold"
            >
              {tab === 'privacy' ? 'Privacy Policy' : 'Terms of Engagement'}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close legal details"
            className="idm-press inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#F3EFE8] hover:bg-[#011D42] text-[#011D42] hover:text-[#FECE03] transition-[background-color,color,transform] duration-150"
          >
            <X className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
          </button>
        </div>

        {tab === 'privacy' ? (
          <div className="mt-6 space-y-4 text-[15px] leading-[1.7] text-[#132B5E] font-medium">
            <p>
              <strong className="text-[#011D42]">IDM Smart Tech</strong> respects client privacy and collects only contact details voluntarily submitted for consultations, SEO audits, or engineering retainers.
            </p>
            <p>
              Project briefs, credentials, analytics, and ad assets are confidential under mutual engagement agreements and never shared with third parties.
            </p>
            <p>
              <strong className="text-[#011D42]">Headquarters:</strong> {SITE_INFO.addressFull}. Contact{' '}
              <a
                href={`mailto:${SITE_INFO.email}`}
                className="font-bold text-[#011D42] underline decoration-[#FECE03] decoration-2 underline-offset-4"
              >
                {SITE_INFO.email}
              </a>{' '}
              for data updates or deletion requests.
            </p>
          </div>
        ) : (
          <div className="mt-6 space-y-4 text-[15px] leading-[1.7] text-[#132B5E] font-medium">
            <p>
              <strong className="text-[#011D42]">Scope &amp; Pricing:</strong> Digital marketing retainers, local SEO sprints, and custom builds follow fixed-milestone or month-to-month INR proposals with explicit deliverables.
            </p>
            <p>
              <strong className="text-[#011D42]">Asset Ownership:</strong> Clients retain full administrative ownership of ad accounts, Google Business Profiles, websites, custom codebases, and brand assets upon invoice completion.
            </p>
            <p>
              <strong className="text-[#011D42]">Support Hours:</strong> {SITE_INFO.businessHours}. Standard inquiries are answered within 4 business hours.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
