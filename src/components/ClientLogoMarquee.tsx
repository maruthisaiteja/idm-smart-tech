import { useState } from 'react';
import { REAL_CLIENTS, type RealClientItem } from '../data/idmContent';

function ClientLogoBadge({ client }: { client: RealClientItem }) {
  const [imgFailed, setImgFailed] = useState(false);
  const showLogo = Boolean(client.logoSrc) && !imgFailed;
  const isDarkBadge = client.logoBg === 'dark';

  if (showLogo && client.logoKind === 'wordmark') {
    return (
      <div
        title={`${client.name} — ${client.sector}`}
        className={`inline-flex h-11 shrink-0 items-center justify-center gap-2.5 rounded-full px-4.5 ring-1 transition-[background-color,box-shadow] duration-200 ${
          isDarkBadge
            ? 'bg-[#011D42] ring-[#011D42] hover:bg-[#102D5E]'
            : 'bg-[#FAF8F5] ring-[#011D42]/10 hover:bg-white hover:ring-[#011D42]/24'
        }`}
      >
        <img
          src={client.logoSrc}
          alt={client.name}
          onError={() => setImgFailed(true)}
          className="h-6 max-w-[108px] w-auto object-contain"
          loading="lazy"
        />
      </div>
    );
  }

  return (
    <div
      title={`${client.name} — ${client.sector}`}
      className="inline-flex h-11 shrink-0 items-center gap-2.5 rounded-full bg-[#FAF8F5] pl-2 pr-4 ring-1 ring-[#011D42]/10 transition-[background-color,box-shadow] duration-200 hover:bg-white hover:ring-[#011D42]/24"
    >
      {showLogo ? (
        <span
          className={`inline-flex h-7 w-7 shrink-0 items-center justify-center overflow-hidden rounded-full p-0.5 ring-1 ${
            isDarkBadge
              ? 'bg-[#011D42] ring-[#011D42]'
              : 'bg-white ring-[#011D42]/10'
          }`}
        >
          <img
            src={client.logoSrc}
            alt={client.name}
            onError={() => setImgFailed(true)}
            className="h-full w-full object-contain"
            loading="lazy"
          />
        </span>
      ) : (
        <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#FFF5BE] font-mono text-[10.5px] font-bold text-[#011D42]">
          {client.monogram}
        </span>
      )}
      <span className="whitespace-nowrap font-serif text-[13.5px] font-semibold tracking-[-0.01em] text-[#011D42]">
        {client.name}
      </span>
    </div>
  );
}

/**
 * Compact single-row horizontal client logo marquee powered by real IDM Smart Tech clients.
 * Automatically pauses on hover and stays single-row horizontally scrollable under reduced motion.
 */
export function ClientLogoMarquee() {
  const trackClients = [...REAL_CLIENTS, ...REAL_CLIENTS];

  return (
    <section
      aria-label="Our real clients across India"
      className="w-full border-y border-[#011D42]/10 bg-white/95 py-3.5 overflow-hidden"
    >
      <div className="flex items-center gap-4">
        <div className="hidden md:flex shrink-0 items-center gap-2 border-r border-[#011D42]/10 pl-8 pr-5">
          <span className="h-2 w-2 rounded-full bg-[#FECE03] ring-1 ring-[#011D42]" />
          <span className="whitespace-nowrap font-mono text-[11.5px] font-semibold text-[#2C4473]">
            Client roster
          </span>
        </div>

        <div className="idm-marquee-wrap idm-marquee-mask min-w-0 flex-1 overflow-hidden">
          <div className="idm-marquee-track flex-nowrap items-center gap-3 px-4">
            {trackClients.map((client, idx) => (
              <ClientLogoBadge key={`${client.id}-${idx}`} client={client} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
