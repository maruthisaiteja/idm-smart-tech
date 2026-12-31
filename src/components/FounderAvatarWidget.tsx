import { useState, useEffect, useRef, type FormEvent } from 'react';
import {
  X,
  MessageCircle,
  Send,
  CheckCircle2,
  PhoneCall,
  ArrowRight,
  MessageSquare,
} from 'lucide-react';
import { gsap } from '../lib/gsapSetup';

interface FounderAvatarWidgetProps {
  onOpenConsultation?: (topic?: string) => void;
}

const QUICK_GOALS = [
  { id: '3x-leads', label: '3x More Leads' },
  { id: 'gmb-fix', label: 'Fix GMB / Maps' },
  { id: 'seo-ads', label: 'SEO & Paid Ads' },
  { id: 'web-app', label: 'Web / App / AI' },
];

export function FounderAvatarWidget({ onOpenConsultation }: FounderAvatarWidgetProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [pillDismissed, setPillDismissed] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedGoal, setSelectedGoal] = useState('3x More Leads');
  const [submitted, setSubmitted] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const containerRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (isOpen && panelRef.current) {
      gsap.fromTo(
        panelRef.current,
        { opacity: 0, y: 12, scale: 0.97 },
        { opacity: 1, y: 0, scale: 1, duration: 0.28, ease: 'power3.out' }
      );
    }
  }, [isOpen]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Math.round(-y * 10),
      ry: Math.round(x * 12),
    });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTilt({ rx: 0, ry: 0 });
  };

  const handleQuickSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  const buildWhatsAppLink = () => {
    const text = encodeURIComponent(
      `Hi Bantaram Sanvika, I'm ${name.trim() || 'interested in scaling my business'} (${
        phone.trim() || 'Requesting callback'
      }). Goal: ${selectedGoal}. Let's discuss how IDM Smart Tech can help.`
    );
    return `https://wa.me/918519837818?text=${text}`;
  };

  return (
    <div
      ref={containerRef}
      className="fixed bottom-3 right-3 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end gap-3"
    >
      {/* Interactive Direct Enquiry Drawer */}
      {isOpen && (
        <div
          ref={panelRef}
          role="dialog"
          aria-label="Enquire directly with Co-Founder Bantaram Sanvika"
          className="w-[332px] sm:w-[368px] rounded-xl bg-white shadow-2xl overflow-hidden ring-1 ring-[#011D42]/15"
        >
          {/* Header */}
          <div className="bg-[#011D42] px-5 py-4 flex items-center justify-between text-white border-b-2 border-[#FECE03]">
            <div className="flex items-center gap-3">
              <div className="relative h-12 w-12 rounded-full overflow-hidden ring-2 ring-[#FECE03] bg-[#FAF8F5] shrink-0">
                <img
                  src="./sanvika-avatar.png"
                  alt="Bantaram Sanvika — Co-Founder & Operations Lead"
                  className="h-full w-full object-cover object-top"
                />
                <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full bg-[#FECE03] ring-2 ring-[#011D42]" />
              </div>

              <div>
                <div className="font-serif text-[16.5px] font-semibold text-white">
                  Bantaram Sanvika
                </div>
                <p className="font-sans text-[12px] text-[#FECE03] font-medium">
                  Co-Founder &amp; Ops Lead
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close founder enquiry drawer"
              className="idm-press inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white/12 text-white hover:bg-[#FECE03] hover:text-[#011D42] transition-[background-color,color,transform] duration-150"
            >
              <X className="h-4 w-4" strokeWidth={1.85} aria-hidden="true" />
            </button>
          </div>

          <div
            data-lenis-prevent
            className="p-5 bg-[#FAF8F5] max-h-[65vh] overflow-y-auto"
          >
            {submitted ? (
              <div className="py-5 text-center space-y-3">
                <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#011D42] text-[#FECE03]">
                  <CheckCircle2 className="h-6 w-6" strokeWidth={2} aria-hidden="true" />
                </div>
                <h4 className="font-serif text-[20px] font-semibold text-[#011D42]">
                  Message sent to Sanvika
                </h4>
                <p className="text-[14px] leading-relaxed text-[#132B5E] font-medium">
                  Thanks, <span className="font-semibold text-[#011D42]">{name}</span>. Our team responds within 4 hours regarding <span className="font-semibold text-[#011D42]">{selectedGoal}</span>.
                </p>

                <div className="pt-2 flex flex-col gap-2">
                  <a
                    href={buildWhatsAppLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="idm-press w-full inline-flex items-center justify-center gap-2 rounded-md bg-[#FECE03] hover:bg-[#011D42] text-[#011D42] hover:text-[#FECE03] pl-3.5 pr-4 py-3 text-[13px] font-semibold transition-[background-color,color,transform] duration-150"
                  >
                    <MessageCircle className="h-4 w-4" strokeWidth={1.85} aria-hidden="true" />
                    <span>Continue on WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setIsOpen(false);
                    }}
                    className="text-[12.5px] font-sans text-[#132B5E] hover:text-[#011D42] underline py-1 font-medium"
                  >
                    Close window
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleQuickSubmit} className="space-y-4">
                <div className="rounded-lg bg-white p-3.5 text-[13.5px] leading-[1.55] text-[#011D42] font-medium shadow-xs">
                  Pick your focus below for a straight roadmap and exact INR pricing.
                </div>

                {/* Goal Chips */}
                <div>
                  <span className="block font-sans text-[12px] text-[#011D42] font-semibold mb-2">
                    Growth priority
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    {QUICK_GOALS.map((goal) => {
                      const active = selectedGoal === goal.label;
                      return (
                        <button
                          key={goal.id}
                          type="button"
                          onClick={() => setSelectedGoal(goal.label)}
                          className={`idm-press rounded-md px-3 py-2 text-left text-[12.5px] font-semibold transition-[background-color,color,transform] duration-150 ${
                            active
                              ? 'bg-[#011D42] text-[#FECE03]'
                              : 'bg-white text-[#011D42] hover:bg-[#FFFBEB] shadow-xs'
                          }`}
                        >
                          {goal.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Fast 2-Field Input */}
                <div className="space-y-2.5">
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name (e.g. Rajesh / Ananya)"
                    className="w-full rounded-lg border border-[#011D42]/20 bg-white px-3.5 py-2.5 text-[13.5px] text-[#011D42] font-medium placeholder:text-[#2C4473]/70 focus:border-[#011D42] focus:outline-none"
                  />
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="WhatsApp / Phone (+91 98765 43210)"
                    className="w-full rounded-lg border border-[#011D42]/20 bg-white px-3.5 py-2.5 text-[13.5px] text-[#011D42] font-medium placeholder:text-[#2C4473]/70 focus:border-[#011D42] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="submit"
                    className="idm-press inline-flex items-center justify-center gap-1.5 rounded-md bg-[#011D42] hover:bg-[#102D5E] text-[#FECE03] pl-3.5 pr-4 py-3 text-[13px] font-semibold transition-[background-color,transform] duration-150"
                  >
                    <Send className="h-3.5 w-3.5" strokeWidth={1.85} aria-hidden="true" />
                    <span>Get plan</span>
                  </button>

                  <a
                    href={buildWhatsAppLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="idm-press inline-flex items-center justify-center gap-1.5 rounded-md bg-[#FECE03] hover:bg-[#011D42] text-[#011D42] hover:text-[#FECE03] pl-3.5 pr-4 py-3 text-[13px] font-semibold transition-[background-color,color,transform] duration-150"
                  >
                    <MessageCircle className="h-3.5 w-3.5" strokeWidth={1.85} aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                </div>

                {onOpenConsultation && (
                  <button
                    type="button"
                    onClick={() => {
                      setIsOpen(false);
                      onOpenConsultation(selectedGoal);
                    }}
                    className="w-full inline-flex items-center justify-center gap-1.5 text-[12.5px] font-semibold text-[#132B5E] hover:text-[#011D42] py-1"
                  >
                    <PhoneCall className="h-3.5 w-3.5" strokeWidth={1.85} aria-hidden="true" />
                    <span>Prefer detailed project brief</span>
                  </button>
                )}
              </form>
            )}
          </div>
        </div>
      )}

      {/* Floating Toggle Stack (Option 1 + Calm Solid Sanvika Avatar) */}
      <div
        className="flex items-center gap-3"
        style={{ perspective: '900px' }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        {!isOpen && !pillDismissed && isHovered && (
          <div
            className="hidden sm:flex items-center rounded-xl bg-white p-1.5 shadow-lg ring-1 ring-[#011D42]/12 transition-transform duration-200 ease-[cubic-bezier(0.32,0.72,0,1)]"
            style={{
              transform: isHovered ? 'translateY(-2px)' : 'translateY(0)',
            }}
          >
            <button
              type="button"
              onClick={() => setIsOpen(true)}
              className="idm-press flex items-center gap-3 text-left rounded-lg pl-3 pr-2.5 py-2 hover:bg-[#FFFBEB] transition-colors duration-150"
            >
              <span className="inline-flex h-2 w-2 rounded-full bg-[#FECE03] ring-1 ring-[#011D42] shrink-0" />

              <div>
                <div className="font-sans text-[12.5px] font-semibold text-[#011D42] leading-none">
                  Want 3x More Leads?
                </div>
                <div className="mt-1 inline-flex items-center gap-1 text-[12.5px] font-medium text-[#132B5E]">
                  <span>Enquire With Founder</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#011D42]" strokeWidth={2} aria-hidden="true" />
                </div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setPillDismissed(true)}
              aria-label="Hide greeting bubble"
              className="ml-1 inline-flex h-8 w-8 items-center justify-center rounded-md text-[#132B5E] hover:bg-[#FAF8F5] hover:text-[#011D42] transition-colors"
            >
              <X className="h-3.5 w-3.5" strokeWidth={1.85} aria-hidden="true" />
            </button>
          </div>
        )}

        {/* Calm Perspective Sanvika Avatar Orb (Zero pulsing glows or AI sparkles) */}
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-label={isOpen ? 'Close Sanvika Founder Widget' : 'Enquire with Bantaram Sanvika'}
          style={{
            transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale(${
              isHovered || isOpen ? 1.04 : 1
            })`,
            transformStyle: 'preserve-3d',
            transition: 'transform 0.25s cubic-bezier(0.32, 0.72, 0, 1)',
          }}
          className="relative group h-[58px] w-[58px] sm:h-[72px] sm:w-[72px] rounded-full bg-[#011D42] ring-2 ring-[#FECE03] shadow-[0_10px_28px_rgba(1,29,66,0.28)] flex items-center justify-center cursor-pointer"
        >
          <div className="relative h-full w-full rounded-full overflow-hidden bg-[#FAF8F5] p-[2px]">
            <img
              src="./sanvika-avatar.png"
              alt="Bantaram Sanvika — Co-Founder, IDM Smart Tech"
              className="h-full w-full rounded-full object-cover object-top"
            />
          </div>

          <span className="absolute -bottom-0.5 -right-0.5 h-6.5 w-6.5 rounded-full bg-[#FECE03] text-[#011D42] flex items-center justify-center shadow-sm ring-2 ring-[#011D42]">
            {isOpen ? (
              <X className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
            ) : (
              <MessageSquare className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
            )}
          </span>
        </button>
      </div>
    </div>
  );
}
