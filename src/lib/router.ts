import { SERVICE_LANDING_PAGES, type ServiceLandingPage } from '../data/servicesData';

export type AppRoute =
  | { type: 'home' }
  | { type: 'services-hub' }
  | { type: 'service-detail'; service: ServiceLandingPage };

/**
 * Resolves route seamlessly from URL hash (e.g. `#/services/local-seo`) or pathname (`/services/local-seo`),
 * ensuring safe deep-linking and browser refresh under both localhost and Zoho Catalyst `/app/` subpaths.
 */
export function resolveRouteFromLocation(): AppRoute {
  if (typeof window === 'undefined') return { type: 'home' };

  const rawHash = window.location.hash || '';
  const rawPath = window.location.pathname || '';

  // Priority 1: explicit hash route (#/services or #/services/slug)
  let routeCandidate = '';
  if (rawHash.startsWith('#/')) {
    routeCandidate = rawHash.slice(1);
  } else if (rawPath.includes('/services')) {
    const idx = rawPath.indexOf('/services');
    routeCandidate = rawPath.slice(idx);
  }

  const normalized = routeCandidate.replace(/\/+$/, '') || '/';

  if (normalized === '/services') {
    return { type: 'services-hub' };
  }

  if (normalized.startsWith('/services/')) {
    const slug = normalized.replace('/services/', '').trim();
    const found = SERVICE_LANDING_PAGES.find((s) => s.slug === slug);
    if (found) {
      return { type: 'service-detail', service: found };
    }
    return { type: 'services-hub' };
  }

  return { type: 'home' };
}

export function buildHashUrl(routePath: string): string {
  const clean = routePath.startsWith('/') ? routePath : `/${routePath}`;
  return `#${clean}`;
}
