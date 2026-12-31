import { ArrowRight, Bot, Globe, Layers, Megaphone, Search } from 'lucide-react';
import { SERVICE_LANDING_PAGES, type ServiceCategoryGroup } from '../data/servicesData';

interface ServicesMegaMenuProps {
  isOpen: boolean;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
  onSelectService: (slug: string) => void;
  onOpenServicesHub: () => void;
  onOpenSpeedFixes: () => void;
}

const GROUPS: {
  group: Exclude<ServiceCategoryGroup, 'All'>;
  icon: typeof Search;
}[] = [
  { group: 'Search & Growth', icon: Search },
  { group: 'Paid Media & Leads', icon: Megaphone },
  { group: 'Content & Social', icon: Globe },
  { group: 'Web, Apps & AI', icon: Bot },
];

/**
 * 21st.dev Hover-Activated Services Mega Menu
 * Displays all 4 discipline groups and 13 dedicated service landing pages smoothly when hovering Services.
 */
export function ServicesMegaMenu({
  isOpen,
  onMouseEnter,
  onMouseLeave,
  onSelectService,
  onOpenServicesHub,
  onOpenSpeedFixes,
}: ServicesMegaMenuProps) {
  if (!isOpen) return null;

  return (
    <div
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      role="region"
      aria-label="All IDM Smart Tech Services Menu"
      className="hidden lg:block absolute left-0 right-0 top-full pt-2 z-50"
    >
      <div className="mx-auto max-w-[1220px] rounded-2xl bg-white p-6 shadow-[0_24px_60px_-12px_rgba(1,29,66,0.22)] ring-1 ring-[#011D42]/12">
        <div className="grid grid-cols-12 gap-6">
          {/* Left 9 Columns: 4 Service Disciplines covering all 13 Landing Pages */}
          <div className="col-span-9 grid grid-cols-4 gap-5">
            {GROUPS.map(({ group, icon: Icon }) => {
              const items = SERVICE_LANDING_PAGES.filter((s) => s.categoryGroup === group);
              return (
                <div key={group} className="space-y-2.5">
                  <div className="flex items-center gap-2 pb-2 border-b border-[#011D42]/10">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-[#FFF5BE] text-[#011D42]">
                      <Icon className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                    </span>
                    <span className="text-[13px] font-bold text-[#011D42]">{group}</span>
                  </div>

                  <ul className="space-y-1">
                    {items.map((srv) => (
                      <li key={srv.slug}>
                        <button
                          type="button"
                          onClick={() => onSelectService(srv.slug)}
                          className="group w-full text-left rounded-lg px-2.5 py-2 hover:bg-[#FAF8F5] transition-colors flex items-center justify-between gap-2"
                        >
                          <div className="text-[13.5px] font-semibold text-[#011D42] group-hover:text-[#011D42]">
                            {srv.shortName}
                          </div>
                          <ArrowRight
                            className="h-3.5 w-3.5 text-[#011D42]/40 group-hover:text-[#011D42] group-hover:translate-x-0.5 transition-transform shrink-0"
                            strokeWidth={2}
                            aria-hidden="true"
                          />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          {/* Right 3 Columns: Visual Spotlight Card + Quick Hub Links */}
          <div className="col-span-3 rounded-xl bg-[#FAF8F5] text-[#011D42] ring-1 ring-[#011D42]/12 p-4 flex flex-col justify-between">
            <div>
              <div className="overflow-hidden rounded-lg bg-white mb-3.5 outline outline-1 -outline-offset-1 outline-[#011D42]/10">
                <img
                  src="./local-maps-radar.jpg"
                  alt="Google Maps & Local SEO Grid"
                  className="h-28 w-full object-cover"
                />
              </div>
              <div className="text-[12px] font-semibold text-[#2C4473]">
                Google Business Profile
              </div>
              <div className="mt-1 font-serif text-[18px] font-semibold leading-snug text-[#011D42]">
                Verification, Recovery &amp; Local Optimization
              </div>
            </div>

            <div className="mt-4 space-y-2">
              <button
                type="button"
                onClick={onOpenServicesHub}
                className="idm-press w-full inline-flex items-center justify-center gap-2 rounded-md bg-[#011D42] hover:bg-[#102D5E] text-[#FECE03] py-2.5 px-3 text-[13px] font-semibold transition-colors"
              >
                <Layers className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                <span>Explore All Services</span>
              </button>
              <button
                type="button"
                onClick={onOpenSpeedFixes}
                className="w-full text-center text-[12.5px] font-semibold text-[#132B5E] hover:text-[#011D42] py-1"
              >
                Explore GBP Solutions →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
