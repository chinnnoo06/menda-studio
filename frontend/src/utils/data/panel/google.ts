// Datos de ejemplo de la pantalla "En Google", con la misma forma que
// GET /companies/:companyId/analytics/search?period=
// El negocio de ejemplo vende material de laboratorio clínico; los números de clics coinciden con el Resumen.

import type { TGoogleResponse } from '@/types/analytics';
import type { TPeriod } from '@/utils/period';
import { around, distribute, timeLabels } from './series';
import { exampleSourceStatus, type TExample } from './examples';

/** [clics, clics antes, impresiones, impresiones antes, posición, posición antes] */
const TOTALS: Record<TPeriod, [number, number | null, number, number | null, number, number | null]> = {
  hoy: [14, null, 520, null, 15.1, null],
  mes: [198, 214, 6180, 6390, 14.6, 14.1],
  '7dias': [96, 102, 3010, 2950, 14.4, 13.9],
  '30dias': [412, 368, 12870, 12100, 14.2, 15.8],
  '6meses': [2310, 1985, 70400, 64800, 14.9, 16.3],
  '12meses': [4120, 3260, 131200, 112500, 15.6, 18.4],
  todo: [7010, null, 238600, null, 17.2, null],
};

/** [búsqueda, parte de los clics, clics por cada 100 impresiones, posición, cambio de posición contra el periodo anterior] */
const QUERIES: [string, number, number, number, number][] = [
  ['dilae', 0.21, 38, 1.2, 0],
  ['material de laboratorio guadalajara', 0.14, 6.1, 4.3, 1.8],
  ['proveedor de reactivos clínicos', 0.09, 3.4, 7.8, 2.6],
  ['centrífuga de laboratorio precio', 0.08, 2.9, 9.1, -1.4],
  ['pipetas automáticas', 0.07, 2.2, 11.6, 3.1],
  ['puntas para micropipeta', 0.06, 2.6, 8.4, -0.7],
  ['tubos de ensayo de vidrio', 0.05, 1.8, 13.2, 1.1],
  ['microscopio para laboratorio clínico', 0.04, 1.2, 18.5, -2.3],
  ['guantes de nitrilo mayoreo', 0.035, 0.9, 21.4, 4.2],
  ['gradillas para tubos', 0.025, 1.5, 16.7, -0.9],
];

/** [ruta, título, parte de los clics, posición] */
const PAGES: [string, string, number, number][] = [
  ['/', 'Inicio', 0.31, 6.2],
  ['/productos/centrifugas', 'Centrífugas', 0.17, 9.4],
  ['/productos/pipetas', 'Pipetas y micropipetas', 0.14, 10.8],
  ['/blog/como-elegir-una-centrifuga', 'Cómo elegir una centrífuga', 0.11, 12.1],
  ['/productos/reactivos', 'Reactivos clínicos', 0.09, 8.7],
  ['/contacto', 'Contacto', 0.05, 5.3],
];

export const getGoogle = (period: TPeriod, example: TExample | null = null): TGoogleResponse => {
  const gsc = exampleSourceStatus(example);
  const empty = example === 'sin-datos';
  const [c, cBefore, im, imBefore, pos, posBefore] = TOTALS[period];
  const clicks = empty ? 0 : c;
  const impressions = empty ? 0 : im;
  const labels = timeLabels(period);
  const n = labels.length;
  const clickSeries = distribute(clicks, n, 11);
  const impressionSeries = distribute(impressions, n, 23, 0.25);
  const positionSeries = around(pos, n, 37, 1.4);
  const compare = cBefore !== null;
  const ctr = impressions ? clicks / impressions : 0;

  return {
    period,
    partial: gsc === 'error',
    sources: { ga4: 'ok', gsc, posthog: 'off' },
    totals: {
      clicks: { value: clicks, previous: compare ? (empty ? 0 : cBefore) : null },
      impressions: { value: impressions, previous: compare ? (empty ? 0 : imBefore) : null },
      ctr: { value: ctr, previous: compare && imBefore && cBefore !== null ? (empty ? 0 : cBefore / imBefore) : null },
      position: { value: empty ? 0 : pos, previous: compare ? (empty ? 0 : posBefore) : null },
    },
    series: labels.map((label, i) => ({
      label,
      clicks: clickSeries[i],
      impressions: impressionSeries[i],
      ctr: impressionSeries[i] ? clickSeries[i] / impressionSeries[i] : 0,
      position: empty ? 0 : Math.round(positionSeries[i] * 10) / 10,
    })),
    queries: empty
      ? []
      : QUERIES.map(([query, share, per100, p, change]) => {
          const queryClicks = Math.max(1, Math.round(clicks * share));
          return {
            query,
            clicks: queryClicks,
            impressions: Math.round((queryClicks * 100) / per100),
            position: p,
            previousPosition: compare ? Math.round((p + change) * 10) / 10 : null,
          };
        }),
    pages: empty
      ? []
      : PAGES.map(([path, title, share, p]) => {
          const pageClicks = Math.max(1, Math.round(clicks * share));
          return { path, title, clicks: pageClicks, impressions: Math.round(pageClicks * 28), position: p };
        }),
  };
};
