import type { TSource } from '@/types/analytics';

/** Nombre en pantalla de cada fuente de datos. */
export const SOURCE_NAME: Record<TSource, string> = {
  ga4: 'Google Analytics',
  gsc: 'Google Search Console',
  posthog: 'PostHog',
};
