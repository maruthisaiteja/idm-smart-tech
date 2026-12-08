import { useState, useEffect, useRef, type FormEvent } from 'react';
import {
  X,
  MessageCircle,
  Send,
  Sparkles,
  CheckCircle2,
  PhoneCall,
  ArrowRight,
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
  const orbRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (!orbRef.current) return;
    const tween = gsap.to(orbRef.current, {
      y: -5,
      duration: 2.4,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    });
    return () => {
      tween.kill();
    };
  }, []);

  useEffect(() => {
    if (isOpen && panelRef.current) {
      gsap.fromTo(
        panelRef.current,
        { opacity: 0, y: 14, scale: 0.96 },
        { opacity: 1, y: 0, scale: 1, duration: 0.3, ease: 'power3.out' }
      );
    }
  }, [isOpen]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Math.round(-y * 14),
      ry: Math.round(x * 16),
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
          className="w-[332px] sm:w-[368px] rounded-xl bg-white shadow-2xl overflow-hidden ring-1 ring-[#011D42]/18"
        >
          {/* Deep Navy Header */}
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
                <div className="flex items-center gap-1.5">
                  <span className="font-serif text-[16.5px] font-bold text-white">
                    Bantaram Sanvika
                  </span>
                  <span className="inline-flex h-2 w-2 rounded-full bg-[#FECE03]" />
                </div>
                <p className="font-sans text-[12px] text-[#FECE03] font-bold">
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
              <X className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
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
                <h4 className="font-serif text-[20px] font-bold text-[#011D42]">
                  Message Sent to Sanvika
                </h4>
                <p className="text-[14px] leading-relaxed text-[#132B5E] font-medium">
                  Thanks, <span className="font-bold text-[#011D42]">{name}</span>. Our team responds within 4 hours regarding <span className="font-bold text-[#011D42]">{selectedGoal}</span>.
                </p>

                <div className="pt-2 flex flex-col gap-2">
                  <a
                    href={buildWhatsAppLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="idm-press w-full inline-flex items-center justify-center gap-2 rounded-md bg-[#FECE03] hover:bg-[#011D42] text-[#011D42] hover:text-[#FECE03] pl-3.5 pr-4 py-3 text-[13px] font-bold transition-[background-color,color,transform] duration-150"
                  >
                    <MessageCircle className="h-4 w-4" strokeWidth={2.1} aria-hidden="true" />
                    <span>Continue on WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setIsOpen(false);
                    }}
                    className="text-[12.5px] font-sans text-[#132B5E] hover:text-[#011D42] underline py-1 font-bold"
                  >
                    Close Window
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleQuickSubmit} className="space-y-4">
                <div className="rounded-lg bg-white p-3.5 text-[13.5px] leading-[1.55] text-[#011D42] font-semibold shadow-xs">
                  Pick your focus below for a straight roadmap and exact INR pricing.
                </div>

                {/* Goal Chips */}
                <div>
                  <span className="block font-sans text-[12px] uppercase tracking-wider text-[#011D42] font-bold mb-2">
                    Growth Priority
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    {QUICK_GOALS.map((goal) => {
                      const active = selectedGoal === goal.label;
                      return (
                        <button
                          key={goal.id}
                          type="button"
                          onClick={() => setSelectedGoal(goal.label)}
                          className={`idm-press rounded-md px-3 py-2 text-left text-[12.5px] font-bold transition-[background-color,color,transform] duration-150 ${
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
                    className="w-full rounded-lg border border-[#011D42]/20 bg-white px-3.5 py-2.5 text-[13.5px] text-[#011D42] font-semibold placeholder:text-[#132B5E]/55 focus:border-[#011D42] focus:outline-none"
                  />
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="WhatsApp / Phone (+91 98765 43210)"
                    className="w-full rounded-lg border border-[#011D42]/20 bg-white px-3.5 py-2.5 text-[13.5px] text-[#011D42] font-semibold placeholder:text-[#132B5E]/55 focus:border-[#011D42] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="submit"
                    className="idm-press inline-flex items-center justify-center gap-1.5 rounded-md bg-[#011D42] hover:bg-[#102D5E] text-[#FECE03] pl-3.5 pr-4 py-3 text-[13px] font-bold transition-[background-color,transform] duration-150"
                  >
                    <Send className="h-3.5 w-3.5" strokeWidth={2.1} aria-hidden="true" />
                    <span>Get Plan</span>
                  </button>

                  <a
                    href={buildWhatsAppLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="idm-press inline-flex items-center justify-center gap-1.5 rounded-md bg-[#FECE03] hover:bg-[#011D42] text-[#011D42] hover:text-[#FECE03] pl-3.5 pr-4 py-3 text-[13px] font-bold transition-[background-color,color,transform] duration-150"
                  >
                    <MessageCircle className="h-3.5 w-3.5" strokeWidth={2.1} aria-hidden="true" />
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
                    className="w-full inline-flex items-center justify-center gap-1.5 text-[12.5px] font-bold text-[#132B5E] hover:text-[#011D42] py-1"
                  >
                    <PhoneCall className="h-3.5 w-3.5" strokeWidth={2.1} aria-hidden="true" />
                    <span>Prefer detailed project brief?</span>
                  </button>
                )}
              </form>
            )}
          </div>
        </div>
      )}

      {/* Floating Toggle Stack (Option 1 + Bantaram Sanvika 3D Orb) */}
      <div
        className="flex items-center gap-3"
        style={{ perspective: '900px' }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        {!isOpen && !pillDismissed && (
          <div
            className="hidden sm:flex items-center rounded-xl bg-white p-1.5 shadow-xl ring-1 ring-[#011D42]/18 transition-transform duration-200 ease-out"
            style={{
              transform: isHovered ? 'translateY(-2px)' : 'translateY(0)',
            }}
          >
            <button
              type="button"
              onClick={() => setIsOpen(true)}
              className="idm-press flex items-center gap-3 text-left rounded-lg pl-3 pr-2.5 py-2 hover:bg-[#FFFBEB] transition-colors duration-150"
            >
              <span className="relative flex h-2.5 w-2.5 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FECE03] opacity-95" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#011D42]" />
              </span>

              <div>
                <div className="font-sans text-[12.5px] font-extrabold text-[#011D42] leading-none">
                  Want 3x More Leads?
                </div>
                <div className="mt-1 inline-flex items-center gap-1 text-[12.5px] font-bold text-[#132B5E]">
                  <span>Enquire With Founder</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#011D42]" strokeWidth={2.2} aria-hidden="true" />
                </div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setPillDismissed(true)}
              aria-label="Hide greeting bubble"
              className="ml-1 inline-flex h-8 w-8 items-center justify-center rounded-md text-[#132B5E] hover:bg-[#FAF8F5] hover:text-[#011D42] transition-colors"
            >
              <X className="h-3.5 w-3.5" strokeWidth={2.1} aria-hidden="true" />
            </button>
          </div>
        )}

        {/* Sanvika 3D Perspective Avatar Orb */}
        <button
          ref={orbRef}
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-label={isOpen ? 'Close Sanvika Founder Widget' : 'Enquire with Bantaram Sanvika'}
          style={{
            transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale(${
              isHovered || isOpen ? 1.07 : 1
            })`,
            transformStyle: 'preserve-3d',
            transition: 'transform 0.25s cubic-bezier(0.22, 1, 0.36, 1)',
          }}
          className="relative group h-[58px] w-[58px] sm:h-[74px] sm:w-[74px] rounded-full bg-[#011D42] ring-3 ring-[#FECE03] shadow-[0_14px_34px_rgba(1,29,66,0.38)] flex items-center justify-center cursor-pointer"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -inset-1.5 rounded-full bg-gradient-to-tr from-[#FECE03]/40 via-[#011D42]/20 to-[#FECE03]/40 blur-md opacity-80 group-hover:opacity-100 transition-opacity duration-300"
          />

          <div className="relative h-full w-full rounded-full overflow-hidden bg-[#FAF8F5] p-[2px]">
            <img
              src="./sanvika-avatar.png"
              alt="Bantaram Sanvika — Co-Founder, IDM Smart Tech"
              className="h-full w-full rounded-full object-cover object-top"
            />
          </div>

          <span className="absolute -bottom-1 -right-1 h-7 w-7 rounded-full bg-[#FECE03] text-[#011D42] flex items-center justify-center shadow-md ring-2 ring-[#011D42]">
            {isOpen ? (
              <X className="h-3.5 w-3.5" strokeWidth={2.3} aria-hidden="true" />
            ) : (
              <Sparkles className="h-3.5 w-3.5" strokeWidth={2.2} aria-hidden="true" />
            )}
          </span>
        </button>
      </div>
    </div>
  );
}
