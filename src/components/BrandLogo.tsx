interface BrandLogoProps {
  /** 'light' places the logo on light milky surfaces; 'dark-badge' frames it in a crisp milky-white badge on dark navy surfaces */
  variant?: 'light' | 'dark-badge';
  size?: 'xs' | 'sm' | 'md' | 'lg';
  showWordmark?: boolean;
  showTagline?: boolean;
  className?: string;
}

const SIZE_MAP = {
  xs: 'h-7 w-7',
  sm: 'h-10 w-10',
  md: 'h-12 w-12',
  lg: 'h-14 w-14',
};

export function BrandLogo({
  variant = 'light',
  size = 'md',
  showWordmark = false,
  showTagline = false,
  className = '',
}: BrandLogoProps) {
  const isDarkSurface = variant === 'dark-badge';

  return (
    <span className={`inline-flex items-center gap-3 shrink-0 ${className}`}>
      <span
        className={`inline-flex items-center justify-center shrink-0 transition-transform duration-200 ease-out ${
          SIZE_MAP[size]
        } ${
          isDarkSurface
            ? 'rounded-lg bg-[#FAF8F5] p-1.5 shadow-sm ring-1 ring-[#FECE03]/80'
            : 'rounded-lg bg-[#FAF8F5] p-1 shadow-xs ring-1 ring-[#011D42]/12'
        }`}
      >
        <img
          src="./idm-logo.png"
          alt="IDM Smart Tech Logo"
          className="h-full w-full object-contain"
        />
      </span>

      {showWordmark && (
        <span className="flex flex-col leading-none">
          <span
            className={`font-serif text-[19px] sm:text-[21px] font-bold tracking-[-0.015em] ${
              isDarkSurface ? 'text-white' : 'text-[#011D42]'
            }`}
          >
            IDM{' '}
            <span className={isDarkSurface ? 'text-[#FECE03]' : 'text-[#102D5E]'}>
              Smart Tech
            </span>
          </span>
          {showTagline && (
            <span
              className={`mt-1 font-sans text-[12px] tracking-[0.08em] uppercase font-bold ${
                isDarkSurface ? 'text-[#FECE03]' : 'text-[#132B5E]'
              }`}
            >
              Growth &amp; Tech
            </span>
          )}
        </span>
      )}
    </span>
  );
}
