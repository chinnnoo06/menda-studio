// Datos de ejemplo de la pantalla "Conexiones", con la misma forma que
// GET /companies/:companyId/sources

import type { TSourcesResponse } from '@/types/analytics';
import type { TExample } from './examples';

/** WhatsApp de Menda para soporte. Número de ejemplo: cámbialo por el real. */
export const MENDA_WHATSAPP = 'https://wa.me/5213351390441?text=Hola%20Menda,%20necesito%20soporte%20en%20DILAE.';

export const getConnections = (example: TExample | null = null): TSourcesResponse => ({
  sources: [
    {
      source: 'ga4',
      status: example === 'sin-conectar' ? 'off' : 'ok',
      lastUpdated: example === 'sin-conectar' ? null : '2026-12-15T09:40:00-06:00',
    },
    {
      source: 'gsc',
      status: example === 'error' ? 'error' : 'ok',
      lastUpdated: example === 'error' ? '2026-12-12T06:15:00-06:00' : '2026-12-15T06:15:00-06:00',
    },
    // DILAE todavía no tiene PostHog.
    { source: 'posthog', status: 'off', lastUpdated: null },
  ],
});
