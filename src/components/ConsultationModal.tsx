import { useState, useEffect, useRef, type FormEvent } from 'react';
import { X, CheckCircle2, MessageCircle, ArrowRight } from 'lucide-react';
import { SITE_INFO } from '../data/idmContent';
import { BrandLogo } from './BrandLogo';
import { gsap } from '../lib/gsapSetup';

interface ConsultationModalProps {
  isOpen: boolean;
  initialTopic?: string;
  onClose: () => void;
}

export function ConsultationModal({
  isOpen,
  initialTopic,
  onClose,
}: ConsultationModalProps) {
  const [fullName, setFullName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen && initialTopic) {
      setMessage(`Interested in exploring growth solutions similar to: ${initialTopic}`);
    } else if (isOpen && !initialTopic) {
      setMessage('');
    }
    setError('');
    setSubmitted(false);
  }, [isOpen, initialTopic]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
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
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || (!email.trim() && !phone.trim())) {
      setError('Please enter your name plus an email or phone number so our team can reach you.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const whatsappDirect = `https://wa.me/918519837818?text=${encodeURIComponent(
    `Hi IDM Smart Tech, my name is ${fullName || 'Prospective Client'}${
      company ? ` from ${company}` : ''
    }. ${message || 'I would like to schedule a consultation.'}`
  )}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#011D42]/65 backdrop-blur-sm p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="consultation-modal-title"
    >
      <div
        ref={panelRef}
        data-lenis-prevent
        className="relative w-full max-w-xl rounded-xl bg-white p-6 sm:p-9 shadow-2xl max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#011D42]/12 pb-5">
          <div className="flex items-start gap-3.5">
            <BrandLogo variant="light" size="sm" className="mt-0.5 hidden sm:inline-flex" />
            <div>
              <h3
                id="consultation-modal-title"
                className="font-serif text-[26px] sm:text-[30px] leading-tight text-[#011D42] font-bold"
              >
                Start a project with IDM
              </h3>
              <p className="mt-1 text-[14px] text-[#132B5E] font-semibold">
                Senior strategy review · {SITE_INFO.responseSla}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="idm-press inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#F3EFE8] hover:bg-[#011D42] text-[#011D42] hover:text-[#FECE03] transition-[background-color,color,transform] duration-150"
          >
            <X className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
          </button>
        </div>

        {submitted ? (
          <div className="py-10 text-center space-y-4">
            <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-xl bg-[#011D42] text-[#FECE03]">
              <CheckCircle2 className="h-7 w-7" strokeWidth={2} aria-hidden="true" />
            </div>
            <h4 className="font-serif text-[26px] text-[#011D42] font-bold">
              Brief received cleanly
            </h4>
            <p className="mx-auto max-w-md text-[15px] leading-relaxed text-[#132B5E] font-medium">
              Thank you, <span className="font-bold text-[#011D42]">{fullName}</span>.{' '}
              {SITE_INFO.coFounderName} or a senior strategist will reply within 4 business hours.
            </p>
            <div className="pt-4 flex flex-wrap justify-center gap-3">
              <a
                href={whatsappDirect}
                target="_blank"
                rel="noopener noreferrer"
                className="idm-press inline-flex items-center gap-2 rounded-md bg-[#FECE03] hover:bg-[#011D42] text-[#011D42] hover:text-[#FECE03] pl-3.5 pr-4 py-3 text-[13.5px] font-bold transition-[background-color,color,transform] duration-150"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={2.1} aria-hidden="true" />
                <span>Send Instantly via WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={onClose}
                className="idm-press rounded-md bg-[#F3EFE8] hover:bg-[#E7E0D4] text-[#011D42] px-5 py-3 text-[13.5px] font-bold transition-[background-color,transform] duration-150"
              >
                Back to Site
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
            {error && (
              <div
                role="alert"
                className="rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-[13.5px] text-red-900 font-semibold"
              >
                {error}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="idm-name"
                  className="block text-[12px] font-sans uppercase tracking-wider text-[#011D42] font-bold mb-1.5"
                >
                  Full Name *
                </label>
                <input
                  id="idm-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Your name"
                  className="w-full rounded-lg border border-[#011D42]/20 bg-[#FAF8F5] px-3.5 py-2.5 text-[14px] text-[#011D42] font-semibold placeholder:text-[#132B5E]/55 focus:border-[#011D42] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="idm-company"
                  className="block text-[12px] font-sans uppercase tracking-wider text-[#011D42] font-bold mb-1.5"
                >
                  Company
                </label>
                <input
                  id="idm-company"
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Brand or organization"
                  className="w-full rounded-lg border border-[#011D42]/20 bg-[#FAF8F5] px-3.5 py-2.5 text-[14px] text-[#011D42] font-semibold placeholder:text-[#132B5E]/55 focus:border-[#011D42] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="idm-email"
                  className="block text-[12px] font-sans uppercase tracking-wider text-[#011D42] font-bold mb-1.5"
                >
                  Work Email *
                </label>
                <input
                  id="idm-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full rounded-lg border border-[#011D42]/20 bg-[#FAF8F5] px-3.5 py-2.5 text-[14px] text-[#011D42] font-semibold placeholder:text-[#132B5E]/55 focus:border-[#011D42] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="idm-phone"
                  className="block text-[12px] font-sans uppercase tracking-wider text-[#011D42] font-bold mb-1.5"
                >
                  WhatsApp / Phone
                </label>
                <input
                  id="idm-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="w-full rounded-lg border border-[#011D42]/20 bg-[#FAF8F5] px-3.5 py-2.5 text-[14px] text-[#011D42] font-semibold placeholder:text-[#132B5E]/55 focus:border-[#011D42] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="idm-project"
                className="block text-[12px] font-sans uppercase tracking-wider text-[#011D42] font-bold mb-1.5"
              >
                Growth Goal or Scope
              </label>
              <textarea
                id="idm-project"
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="GMB fix, Local SEO, Google/Meta Ads, Website, App, or AI workflow..."
                className="w-full rounded-lg border border-[#011D42]/20 bg-[#FAF8F5] px-3.5 py-2.5 text-[14px] text-[#011D42] font-semibold placeholder:text-[#132B5E]/55 focus:border-[#011D42] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="pt-4 border-t border-[#011D42]/12 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <a
                href={whatsappDirect}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[13.5px] font-bold text-[#132B5E] hover:text-[#011D42]"
              >
                <MessageCircle className="h-4 w-4 text-[#011D42]" strokeWidth={2.1} aria-hidden="true" />
                <span>Prefer direct WhatsApp? {SITE_INFO.phoneDisplay}</span>
              </a>

              <button
                type="submit"
                className="idm-press inline-flex items-center justify-center gap-1.5 rounded-md bg-[#011D42] hover:bg-[#102D5E] text-[#FECE03] pl-5 pr-4 py-3 text-[13.5px] font-bold transition-[background-color,transform] duration-150"
              >
                <span>Submit Enquiry</span>
                <ArrowRight className="h-4 w-4" strokeWidth={2.1} aria-hidden="true" />
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
