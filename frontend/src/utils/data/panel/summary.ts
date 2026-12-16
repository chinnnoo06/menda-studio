// Datos de ejemplo de la pantalla Resumen, con la misma forma que
// GET /companies/:companyId/analytics/summary?period= y GET .../analytics/realtime.

import type { TRealtimeResponse, TSeriesPoint, TSummaryResponse } from '@/types/analytics';
import type { TPeriod } from '@/utils/period';
import type { TExample } from './examples';

type TBase = {
  contacts: [number, number | null];
  series: TSeriesPoint[];
  clicks: [number, number | null];
  visits: [number, number | null];
  engagement: [number, number | null];
};

const series = (labels: string[], values: number[]): TSeriesPoint[] => labels.map((label, i) => ({ label, value: values[i] }));

// Hoy es martes 15 de diciembre de 2026.
const BY_PERIOD: Record<TPeriod, TBase> = {
  hoy: {
    contacts: [1, null],
    series: series(['0 a 6 h', '6 a 9 h', '9 a 12 h', '12 a 15 h', '15 a 18 h'], [0, 0, 1, 0, 0]),
    clicks: [14, null],
    visits: [46, null],
    engagement: [0.55, null],
  },
  mes: {
    contacts: [9, 11],
    series: series(['1 dic', '8 dic', '15 dic'], [4, 4, 1]),
    clicks: [198, 214],
    visits: [641, 668],
    engagement: [0.57, 0.59],
  },
  '7dias': {
    contacts: [5, 4],
    series: series(['Mié', 'Jue', 'Vie', 'Sáb', 'Dom', 'Lun', 'Mar'], [1, 0, 1, 0, 0, 2, 1]),
    clicks: [96, 102],
    visits: [301, 280],
    engagement: [0.6, 0.57],
  },
  '30dias': {
    contacts: [18, 13],
    series: series(['16 nov', '23 nov', '30 nov', '7 dic', '14 dic'], [3, 4, 5, 4, 2]),
    clicks: [412, 368],
    visits: [1284, 1190],
    engagement: [0.58, 0.61],
  },
  '6meses': {
    contacts: [97, 81],
    series: series(['Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'], [12, 14, 17, 16, 20, 18]),
    clicks: [2310, 1985],
    visits: [7420, 6830],
    engagement: [0.57, 0.55],
  },
  '12meses': {
    contacts: [166, 121],
    series: series(['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'], [9, 10, 11, 13, 14, 12, 12, 14, 17, 16, 20, 18]),
    clicks: [4120, 3260],
    visits: [13950, 11870],
    engagement: [0.56, 0.52],
  },
  todo: {
    contacts: [278, null],
    series: series(['2024', '2025', '2026'], [38, 74, 166]),
    clicks: [7010, null],
    visits: [24800, null],
    engagement: [0.54, null],
  },
};

export const getSummary = (period: TPeriod, example: TExample | null = null): TSummaryResponse => {
  const b = BY_PERIOD[period];
  const empty = example === 'sin-datos';
  const figure = ([value, previous]: [number, number | null]) => (empty ? { value: 0, previous: previous === null ? null : 0 } : { value, previous });
  return {
    period,
    partial: example === 'error',
    sources: {
      ga4: example === 'error' ? 'error' : 'ok',
      gsc: example === 'sin-conectar' ? 'off' : 'ok',
      posthog: 'off',
    },
    contacts: { ...figure(b.contacts), series: b.series.map((p) => ({ ...p, value: empty ? 0 : p.value })) },
    search: { clicks: figure(b.clicks) },
    visits: { sessions: figure(b.visits) },
    engagement: { rate: figure(b.engagement) },
  };
};

export const getRealtime = (example: TExample | null = null): TRealtimeResponse => ({ activeUsers: example === 'sin-datos' ? 0 : 3 });
