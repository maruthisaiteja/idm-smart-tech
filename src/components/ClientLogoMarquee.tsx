import { useState } from 'react';
import { REAL_CLIENTS, type RealClientItem } from '../data/idmContent';

function ClientLogoBadge({ client }: { client: RealClientItem }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (!client.logoSrc || imgFailed) {
    return null;
  }

  const isDarkBadge = client.logoBg === 'dark';

  if (client.logoKind === 'wordmark') {
    return (
      <div
        title={`${client.name} — ${client.sector}`}
        className={`inline-flex h-12 shrink-0 items-center justify-center rounded-full px-5 ring-1 transition-[background-color,box-shadow] duration-200 ${
          isDarkBadge
            ? 'bg-[#011D42] ring-[#011D42] hover:bg-[#102D5E]'
            : 'bg-[#FAF8F5] ring-[#011D42]/10 hover:bg-white hover:ring-[#011D42]/24'
        }`}
      >
        <img
          src={client.logoSrc}
          alt={client.name}
          onError={() => setImgFailed(true)}
          className="h-6 max-w-[116px] w-auto object-contain"
          loading="lazy"
        />
      </div>
    );
  }

  return (
    <div
      title={`${client.name} — ${client.sector}`}
      className="inline-flex h-12 shrink-0 items-center gap-2.5 rounded-full bg-[#FAF8F5] pl-2.5 pr-4.5 ring-1 ring-[#011D42]/10 transition-[background-color,box-shadow] duration-200 hover:bg-white hover:ring-[#011D42]/24"
    >
      <span
        className={`inline-flex h-7.5 w-7.5 shrink-0 items-center justify-center overflow-hidden rounded-full p-0.5 ring-1 ${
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
      <span className="whitespace-nowrap font-serif text-[13.5px] font-semibold tracking-[-0.01em] text-[#011D42]">
        {client.name}
      </span>
    </div>
  );
}

/**
 * Edge-to-edge horizontal client logo marquee showing ONLY verified clients with real logos.
 */
export function ClientLogoMarquee() {
  const logoClients = REAL_CLIENTS.filter((client) => Boolean(client.logoSrc));
  const trackClients = [...logoClients, ...logoClients];

  return (
    <section
      aria-label="Our real clients across India"
      className="w-full border-y border-[#011D42]/10 bg-white/95 py-3.5 overflow-hidden"
    >
      <div className="idm-marquee-wrap idm-marquee-mask w-full overflow-hidden">
        <div className="idm-marquee-track flex-nowrap items-center gap-3.5 px-4">
          {trackClients.map((client, idx) => (
            <ClientLogoBadge key={`${client.id}-${idx}`} client={client} />
          ))}
        </div>
      </div>
    </section>
  );
}
