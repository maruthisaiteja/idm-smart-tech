import { useRef, useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2, ChevronDown, MessageCircle } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { gsap, useGSAP } from '../lib/gsapSetup';

interface AuditCaptureBarProps {
  variant?: 'banner' | 'card';
}

const SERVICE_CHOICES = [
  'Local SEO & Google Maps',
  'GMB Verification / Reinstatement',
  'Google & Meta Performance Ads',
  'Web / Mobile App Development',
  'Custom CRM / ERP & AI Automation',
  'Full-Stack Growth Retainer',
];

/**
 * 24-Hour Free Growth Audit & 90-Day Roadmap Capture
 * Inspired by high-converting agency inline audit bars, crafted cleanly in IDM's Navy / Yellow / Milky White palette.
 */
export function AuditCaptureBar({ variant = 'banner' }: AuditCaptureBarProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(SERVICE_CHOICES[0]);
  const [submitted, setSubmitted] = useState(false);
  const bannerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (variant !== 'banner' || !bannerRef.current) return;
      gsap.from('[data-audit-banner]', {
        y: 18,
        opacity: 0,
        duration: 0.52,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: bannerRef.current,
          start: 'top 90%',
          once: true,
        },
      });
    },
    { scope: bannerRef, dependencies: [variant] }
  );

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  const whatsappDispatchHref = `https://wa.me/918519837818?text=${encodeURIComponent(
    `Hi IDM Smart Tech, I requested a 24-Hour Free Growth Audit.\nName: ${name || 'Not shared'}\nPhone: ${phone || 'Not shared'}\nFocus: ${service}`
  )}`;

  if (variant === 'card') {
    return (
      <div className="idm-card p-6 sm:p-7 ring-1 ring-[#011D42]/12 space-y-4">
        <div>
          <h3 className="font-serif text-[21px] font-semibold text-[#011D42]">
            Request your free 24-hour audit
          </h3>
          <p className="mt-1.5 text-[14px] leading-[1.55] text-[#132B5E]">
            Get a tailored 90-day growth plan and exact INR scope — zero obligation.
          </p>
        </div>

        <AnimatePresence mode="wait" initial={false}>
        {submitted ? (
          <motion.div
            key="card-submitted"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.22, ease: [0.32, 0.72, 0, 1] }}
            className="rounded-xl bg-[#FAF8F5] p-4 ring-1 ring-[#011D42]/12 space-y-3"
          >
            <div className="flex items-start gap-2.5 text-[#011D42]">
              <CheckCircle2 className="h-5 w-5 text-[#011D42] shrink-0 mt-0.5" strokeWidth={2} />
              <div>
                <div className="text-[14.5px] font-semibold">Audit slot reserved for {name}</div>
                <p className="text-[13px] text-[#132B5E] mt-0.5">
                  Send directly on WhatsApp for priority same-day review on {service}.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <a
                href={whatsappDispatchHref}
                target="_blank"
                rel="noopener noreferrer"
                className="idm-press inline-flex items-center gap-2 rounded-md bg-[#011D42] text-[#FECE03] px-3.5 py-2 text-[13px] font-semibold"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={1.85} />
                <span>Send on WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="text-[13px] font-medium text-[#2C4473] hover:text-[#011D42] px-2 py-2"
              >
                Edit details
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.form
            key="card-form"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.22, ease: [0.32, 0.72, 0, 1] }}
            onSubmit={handleSubmit}
            className="space-y-3"
          >
            <div>
              <label htmlFor="faq-audit-name" className="sr-only">
                Full Name
              </label>
              <input
                id="faq-audit-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your full name"
                className="w-full rounded-lg bg-[#FAF8F5] px-3.5 py-2.5 text-[14px] text-[#011D42] placeholder:text-[#2C4473]/75 ring-1 ring-[#011D42]/14 focus:ring-2 focus:ring-[#011D42] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="faq-audit-phone" className="sr-only">
                Phone or WhatsApp Number
              </label>
              <input
                id="faq-audit-phone"
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="WhatsApp / Phone (+91...)"
                className="w-full rounded-lg bg-[#FAF8F5] px-3.5 py-2.5 text-[14px] text-[#011D42] placeholder:text-[#2C4473]/75 ring-1 ring-[#011D42]/14 focus:ring-2 focus:ring-[#011D42] focus:outline-none"
              />
            </div>

            <div className="relative">
              <label htmlFor="faq-audit-service" className="sr-only">
                Service Needed
              </label>
              <select
                id="faq-audit-service"
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="w-full appearance-none rounded-lg bg-[#FAF8F5] pl-3.5 pr-9 py-2.5 text-[14px] font-medium text-[#011D42] ring-1 ring-[#011D42]/14 focus:ring-2 focus:ring-[#011D42] focus:outline-none"
              >
                {SERVICE_CHOICES.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#011D42]"
                strokeWidth={2}
                aria-hidden="true"
              />
            </div>

            <button
              type="submit"
              className="idm-press w-full inline-flex items-center justify-center gap-2 rounded-md bg-[#011D42] hover:bg-[#102D5E] text-[#FECE03] py-3 px-4 text-[14px] font-semibold transition-[background-color,transform] duration-150"
            >
              <span>Get my free 24-hr audit</span>
              <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            </button>
          </motion.form>
        )}
        </AnimatePresence>
      </div>
    );
  }

  return (
    <section
      ref={bannerRef}
      aria-label="Free 24-Hour Growth Audit"
      className="w-full bg-[#FAF8F5] py-12 lg:py-16 border-b border-[#011D42]/10"
    >
      <div className="mx-auto max-w-[1240px] px-6 md:px-10">
        <div
          data-audit-banner
          className="rounded-2xl bg-[#FFFBEB] text-[#011D42] p-6 sm:p-8 shadow-[var(--shadow-surface)] border border-[#011D42]/14"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-md">
              <h2 className="font-serif text-[24px] sm:text-[28px] font-semibold leading-[1.2] text-[#011D42]">
                Free 24-hour growth audit
              </h2>
              <p className="mt-1.5 text-[14px] text-[#132B5E]">
                Share your number for a tailored 90-day roadmap — zero obligation.
              </p>
            </div>

          <AnimatePresence mode="wait" initial={false}>
          {submitted ? (
            <motion.div
              key="banner-submitted"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.22, ease: [0.32, 0.72, 0, 1] }}
              className="flex-1 rounded-xl bg-white p-4 sm:p-5 ring-1 ring-[#011D42]/14 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-[#011D42] shrink-0 mt-0.5" strokeWidth={2} />
                <div>
                  <div className="text-[15px] font-semibold text-[#011D42]">
                    Audit request ready for {name}
                  </div>
                  <p className="text-[13.5px] text-[#132B5E] mt-0.5">
                    Tap WhatsApp to fast-track your {service} audit directly with Co-Founder Bantaram Sanvika.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2.5 shrink-0">
                <a
                  href={whatsappDispatchHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="idm-press inline-flex items-center gap-2 rounded-md bg-[#011D42] hover:bg-[#102D5E] text-[#FECE03] px-4 py-2.5 text-[13.5px] font-semibold transition-[background-color,transform] duration-150"
                >
                  <MessageCircle className="h-4 w-4" strokeWidth={1.85} />
                  <span>Send via WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="text-[13px] font-medium text-[#2C4473] hover:text-[#011D42] px-2 py-2"
                >
                  Reset
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.form
              key="banner-form"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.22, ease: [0.32, 0.72, 0, 1] }}
              onSubmit={handleSubmit}
              className="flex-1 rounded-xl bg-white p-2 ring-1 ring-[#011D42]/12 shadow-xs grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-12 gap-2 items-center"
            >
              <div className="xl:col-span-3">
                <label htmlFor="banner-audit-name" className="sr-only">
                  Your Name
                </label>
                <input
                  id="banner-audit-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full rounded-lg bg-[#FAF8F5] px-3.5 py-2.5 text-[14px] text-[#011D42] placeholder:text-[#2C4473]/75 ring-1 ring-[#011D42]/12 focus:bg-white focus:ring-2 focus:ring-[#011D42] focus:outline-none transition-[background-color,color] duration-150"
                />
              </div>

              <div className="xl:col-span-3">
                <label htmlFor="banner-audit-phone" className="sr-only">
                  WhatsApp or Phone Number
                </label>
                <input
                  id="banner-audit-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98480..."
                  className="w-full rounded-lg bg-[#FAF8F5] px-3.5 py-2.5 text-[14px] text-[#011D42] placeholder:text-[#2C4473]/75 ring-1 ring-[#011D42]/12 focus:bg-white focus:ring-2 focus:ring-[#011D42] focus:outline-none transition-[background-color,color] duration-150"
                />
              </div>

              <div className="relative xl:col-span-3">
                <label htmlFor="banner-audit-service" className="sr-only">
                  Primary Service
                </label>
                <select
                  id="banner-audit-service"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full appearance-none rounded-lg bg-[#FAF8F5] pl-3.5 pr-9 py-2.5 text-[14px] font-medium text-[#011D42] ring-1 ring-[#011D42]/12 focus:bg-white focus:ring-2 focus:ring-[#011D42] focus:outline-none transition-[background-color,color] duration-150"
                >
                  {SERVICE_CHOICES.map((opt) => (
                    <option key={opt} value={opt} className="text-[#011D42] bg-white">
                      {opt}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#011D42]"
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </div>

              <div className="xl:col-span-3">
                <button
                  type="submit"
                  className="idm-press w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#011D42] hover:bg-[#102D5E] text-[#FECE03] py-2.5 px-4 text-[14px] font-semibold transition-[background-color,transform] duration-150"
                >
                  <span>Get 24-hr plan</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                </button>
              </div>
            </motion.form>
          )}
          </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
