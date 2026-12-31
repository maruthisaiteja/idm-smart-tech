import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
  type MouseEvent as ReactMouseEvent,
} from 'react';
import { ArrowRight } from 'lucide-react';
import { ScrollTrigger } from '../lib/gsapSetup';

/**
 * Skiper-UI (skiper58) TextRoll Navigation Link:
 * Dual-layer character/label vertical wipe with calibrated deceleration curve.
 */
interface TextRollProps {
  label: string;
  className?: string;
}

export function TextRoll({ label, className = '' }: TextRollProps) {
  return (
    <span className={`relative inline-block overflow-hidden align-middle leading-[1.2] ${className}`}>
      <span className="block transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:-translate-y-full">
        {label}
      </span>
      <span
        aria-hidden="true"
        className="absolute inset-0 block translate-y-full text-[#011D42] transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-y-0"
      >
        {label}
      </span>
    </span>
  );
}

/**
 * VengeanceUI CornerButton:
 * Precision CAD registration brackets & active corner anchor ticks paired with IDM Midnight Navy + Sun Yellow.
 */
interface CornerButtonProps {
  children: ReactNode;
  onClick?: () => void;
  href?: string;
  target?: string;
  rel?: string;
  variant?: 'navy' | 'gold';
  className?: string;
  type?: 'button' | 'submit';
  showArrow?: boolean;
}

export function CornerButton({
  children,
  onClick,
  href,
  target,
  rel,
  variant = 'navy',
  className = '',
  type = 'button',
  showArrow = true,
}: CornerButtonProps) {
  const isNavy = variant === 'navy';

  const baseClass = `idm-press group relative inline-flex items-center justify-center gap-2 rounded-md pl-5 ${
    showArrow ? 'pr-4' : 'pr-5'
  } py-3 text-[14px] font-semibold tracking-tight transition-[background-color,color,transform,box-shadow] duration-200 ease-[cubic-bezier(0.32,0.72,0,1)] ${
    isNavy
      ? 'bg-[#011D42] text-[#FECE03] hover:bg-[#102D5E] shadow-xs'
      : 'bg-[#FECE03] text-[#011D42] hover:bg-[#011D42] hover:text-[#FECE03] shadow-xs'
  } ${className}`;

  const brackets = (
    <>
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -top-1 -left-1 h-2 w-2 border-t-2 border-l-2 transition-transform duration-250 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-1 group-hover:translate-y-1 ${
          isNavy ? 'border-[#FECE03]' : 'border-[#011D42] group-hover:border-[#FECE03]'
        }`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -top-1 -right-1 h-2 w-2 border-t-2 border-r-2 transition-transform duration-250 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:-translate-x-1 group-hover:translate-y-1 ${
          isNavy ? 'border-[#FECE03]' : 'border-[#011D42] group-hover:border-[#FECE03]'
        }`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -bottom-1 -left-1 h-2 w-2 border-b-2 border-l-2 transition-transform duration-250 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-1 group-hover:-translate-y-1 ${
          isNavy ? 'border-[#FECE03]' : 'border-[#011D42] group-hover:border-[#FECE03]'
        }`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -bottom-1 -right-1 h-2 w-2 border-b-2 border-r-2 transition-transform duration-250 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:-translate-x-1 group-hover:-translate-y-1 ${
          isNavy ? 'border-[#FECE03]' : 'border-[#011D42] group-hover:border-[#FECE03]'
        }`}
      />
    </>
  );

  const innerContent = (
    <>
      {brackets}
      <span>{children}</span>
      {showArrow && (
        <ArrowRight
          className="h-4 w-4 transition-transform duration-200 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5"
          strokeWidth={2}
          aria-hidden="true"
        />
      )}
    </>
  );

  if (href) {
    return (
      <a href={href} target={target} rel={rel} className={baseClass}>
        {innerContent}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={baseClass}>
      {innerContent}
    </button>
  );
}

/**
 * VengeanceUI SpotlightNav:
 * Imperative CSS variable pointer tracking across navigation capsule + sliding radial tick.
 */
interface NavItem {
  label: string;
  href: string;
}

interface SpotlightNavProps {
  items: NavItem[];
  activeHref?: string;
  onItemClick?: (item: NavItem, e: ReactMouseEvent<HTMLAnchorElement>) => void;
  onItemHover?: (item: NavItem | null) => void;
}

export function SpotlightNav({
  items,
  activeHref: controlledActiveHref,
  onItemClick,
  onItemHover,
}: SpotlightNavProps) {
  const navRef = useRef<HTMLElement>(null);
  const [internalActiveHref, setInternalActiveHref] = useState(items[0]?.href ?? '#gmb-services');
  const activeHref = controlledActiveHref ?? internalActiveHref;

  const handleMouseMove = (e: ReactMouseEvent<HTMLElement>) => {
    if (!navRef.current) return;
    const rect = navRef.current.getBoundingClientRect();
    navRef.current.style.setProperty('--spotlight-x', `${e.clientX - rect.left}px`);
    navRef.current.style.setProperty('--spotlight-o', '1');
  };

  const handleMouseLeave = () => {
    if (!navRef.current) return;
    navRef.current.style.setProperty('--spotlight-o', '0');
  };

  return (
    <nav
      ref={navRef}
      aria-label="Main navigation"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => {
        handleMouseLeave();
        onItemHover?.(null);
      }}
      className="relative hidden lg:flex items-center gap-1 rounded-lg bg-[#F3EFE8]/80 px-2 py-1 ring-1 ring-[#011D42]/10"
      style={{
        // Imperative radial ambient light following cursor cleanly with zero re-renders
        backgroundImage:
          'radial-gradient(90px circle at var(--spotlight-x, 50%) 50%, rgba(254, 206, 3, 0.24), transparent 70%)',
      }}
    >
      {items.map((item) => {
        const isActive = activeHref === item.href;
        return (
          <a
            key={item.href}
            href={item.href}
            onMouseEnter={() => onItemHover?.(item)}
            onFocus={() => onItemHover?.(item)}
            onClick={(e) => {
              setInternalActiveHref(item.href);
              onItemClick?.(item, e);
            }}
            className={`group relative rounded-md px-3.5 py-1.5 text-[14px] font-semibold transition-colors duration-200 ${
              isActive
                ? 'bg-white text-[#011D42] shadow-xs'
                : 'text-[#132B5E] hover:text-[#011D42]'
            }`}
          >
            <TextRoll label={item.label} />
            {isActive && (
              <span
                aria-hidden="true"
                className="absolute bottom-0.5 left-1/2 h-[2px] w-4 -translate-x-1/2 rounded-full bg-[#FECE03]"
              />
            )}
          </a>
        );
      })}
    </nav>
  );
}

/**
 * VengeanceUI HighlightGrid:
 * Shared floating highlight rectangle driven via getBoundingClientRect() behind hovered children.
 */
interface HighlightGridProps {
  children: ReactNode;
  className?: string;
}

export function HighlightGrid({ children, className = '' }: HighlightGridProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [rectStyle, setRectStyle] = useState<{
    left: number;
    top: number;
    width: number;
    height: number;
    visible: boolean;
  }>({ left: 0, top: 0, width: 0, height: 0, visible: false });

  const handleMouseOver = (e: ReactMouseEvent<HTMLDivElement>) => {
    const container = containerRef.current;
    if (!container) return;
    const item = (e.target as HTMLElement).closest<HTMLElement>('[data-highlight-item]');
    if (!item || !container.contains(item)) return;

    const cRect = container.getBoundingClientRect();
    const iRect = item.getBoundingClientRect();
    setRectStyle({
      left: iRect.left - cRect.left,
      top: iRect.top - cRect.top,
      width: iRect.width,
      height: iRect.height,
      visible: true,
    });
  };

  return (
    <div
      ref={containerRef}
      onMouseOver={handleMouseOver}
      onMouseLeave={() => setRectStyle((prev) => ({ ...prev, visible: false }))}
      className={`relative ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-1.5 rounded-2xl bg-[#FFF5BE]/65 transition-[transform,width,height,opacity] duration-250 ease-[cubic-bezier(0.32,0.72,0,1)] z-0"
        style={{
          transform: `translate3d(${rectStyle.left}px, ${rectStyle.top}px, 0)`,
          width: rectStyle.width ? `${rectStyle.width + 12}px` : 0,
          height: rectStyle.height ? `${rectStyle.height + 12}px` : 0,
          opacity: rectStyle.visible ? 1 : 0,
        }}
      />
      {children}
    </div>
  );
}

/**
 * OriginKit RollingCounter (.rct-*):
 * Vertical digit-strip tabular odometer revealed smoothly once scrolled into viewport.
 */
interface RollingCounterProps {
  value: string;
  className?: string;
}

export function RollingCounter({ value, className = '' }: RollingCounterProps) {
  const wrapRef = useRef<HTMLSpanElement>(null);
  const [rolled, setRolled] = useState(false);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;

    const st = ScrollTrigger.create({
      trigger: el,
      start: 'top 95%',
      once: true,
      onEnter: () => setRolled(true),
    });

    // Immediate check if already above fold on page load
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight * 0.96) {
      setRolled(true);
    }

    return () => st.kill();
  }, []);

  const match = value.match(/^([0-9]+)(.*)$/);
  if (!match) {
    return (
      <span ref={wrapRef} className={`tabular-nums ${className}`}>
        {value}
      </span>
    );
  }

  const [, digits, suffix] = match;

  return (
    <span
      ref={wrapRef}
      aria-label={value}
      className={`inline-flex items-baseline tabular-nums ${className}`}
    >
      {digits.split('').map((digitChar, i) => {
        const d = parseInt(digitChar, 10);
        return (
          <span
            key={i}
            aria-hidden="true"
            className="idm-rct-mask relative inline-block h-[1.12em] w-[0.62em] overflow-hidden align-bottom"
          >
            <span
              className="flex flex-col leading-[1.12em] transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]"
              style={{
                transform: rolled ? `translateY(-${d * 10}%)` : 'translateY(0%)',
                transitionDelay: `${i * 55}ms`,
              }}
            >
              {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
                <span key={n} className="block h-[1.12em] text-center">
                  {n}
                </span>
              ))}
            </span>
          </span>
        );
      })}
      {suffix && <span aria-hidden="true">{suffix}</span>}
    </span>
  );
}

/**
 * SpotlightCard:
 * Zero-rerender imperative CSS variable spotlight sheen following pointer coordinates.
 */
interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  tone?: 'light' | 'dark';
}

export function SpotlightCard({
  children,
  className = '',
  tone = 'light',
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: ReactMouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--spot-x', `${e.clientX - rect.left}px`);
    el.style.setProperty('--spot-y', `${e.clientY - rect.top}px`);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className={`${tone === 'dark' ? 'idm-spotlight-dark' : 'idm-spotlight-card'} ${className}`}
    >
      {children}
    </div>
  );
}

/**
 * 21st.dev CrosshairFrame:
 * Crisp `+` architectural registration marks at all 4 corners of a hero or section frame.
 */
interface CrosshairFrameProps {
  children: ReactNode;
  className?: string;
  markerClassName?: string;
}

export function CrosshairFrame({
  children,
  className = '',
  markerClassName = 'text-[#011D42]/45',
}: CrosshairFrameProps) {
  const cornerPositions = [
    '-top-2.5 -left-2.5',
    '-top-2.5 -right-2.5',
    '-bottom-2.5 -left-2.5',
    '-bottom-2.5 -right-2.5',
  ];

  return (
    <div className={`relative ${className}`}>
      {cornerPositions.map((pos) => (
        <span
          key={pos}
          aria-hidden="true"
          className={`pointer-events-none select-none absolute ${pos} z-20 inline-flex h-5 w-5 items-center justify-center font-mono text-[15px] font-semibold leading-none ${markerClassName}`}
        >
          +
        </span>
      ))}
      {children}
    </div>
  );
}

/**
 * 21st.dev RevealCard:
 * Interactive card combining SpotlightCard radial sheen + smooth reveal drawer on hover/focus.
 */
interface RevealCardProps {
  children: ReactNode;
  revealContent?: ReactNode;
  className?: string;
}

export function RevealCard({ children, revealContent, className = '' }: RevealCardProps) {
  return (
    <SpotlightCard
      className={`group idm-card relative overflow-hidden rounded-xl ring-1 ring-[#011D42]/10 transition-[transform,box-shadow] duration-250 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-1 ${className}`}
    >
      {children}
      {revealContent && (
        <div className="mt-4 pt-3 border-t border-[#011D42]/10 opacity-90 group-hover:opacity-100 transition-opacity duration-200">
          {revealContent}
        </div>
      )}
    </SpotlightCard>
  );
}

/**
 * TiltCard:
 * Imperative subtle 3D tilt (max +/-3.5deg) with zero React re-renders.
 * Respects prefers-reduced-motion and skips coarse/touch pointers.
 */
interface TiltCardProps {
  children: ReactNode;
  className?: string;
}

export function TiltCard({ children, className = '' }: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMove = (e: ReactMouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(900px) rotateX(${(-py * 7).toFixed(2)}deg) rotateY(${(px * 7).toFixed(2)}deg)`;
  };

  const handleLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg)';
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] ${className}`}
    >
      {children}
    </div>
  );
}

/**
 * MagneticWrap:
 * Subtle imperative pointer attraction (+/-4px) for primary CTA buttons.
 */
interface MagneticWrapProps {
  children: ReactNode;
  className?: string;
}

export function MagneticWrap({ children, className = '' }: MagneticWrapProps) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMove = (e: ReactMouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const rect = el.getBoundingClientRect();
    const dx = Math.max(-4, Math.min(4, ((e.clientX - rect.left) / rect.width - 0.5) * 8));
    const dy = Math.max(-4, Math.min(4, ((e.clientY - rect.top) / rect.height - 0.5) * 8));
    el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
  };

  const handleLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = 'translate3d(0px, 0px, 0px)';
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`inline-block transition-transform duration-200 ease-[cubic-bezier(0.32,0.72,0,1)] ${className}`}
    >
      {children}
    </div>
  );
}
