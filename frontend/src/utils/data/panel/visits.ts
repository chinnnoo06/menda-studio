// Datos de ejemplo de la pantalla "Visitas", con la misma forma que
// GET /companies/:companyId/analytics/visits?period=
// Visitas y tasa de interacción coinciden con el Resumen.

import type { TChannel, TVisitsResponse } from '@/types/analytics';
import type { TPeriod } from '@/utils/period';
import { distribute, timeLabels } from './series';
import { exampleSourceStatus, type TExample } from './examples';

/** [visitas, visitas antes, interacción, interacción antes, segundos, segundos antes] */
const TOTALS: Record<TPeriod, [number, number | null, number, number | null, number, number | null]> = {
  hoy: [46, null, 0.55, null, 64, null],
  mes: [641, 668, 0.57, 0.59, 71, 74],
  '7dias': [301, 280, 0.6, 0.57, 76, 69],
  '30dias': [1284, 1190, 0.58, 0.61, 72, 78],
  '6meses': [7420, 6830, 0.57, 0.55, 70, 66],
  '12meses': [13950, 11870, 0.56, 0.52, 69, 61],
  todo: [24800, null, 0.54, null, 66, null],
};

const CHANNELS: [TChannel, number][] = [
  ['google', 0.46],
  ['directo', 0.24],
  ['redes', 0.15],
  ['otros-sitios', 0.09],
  ['anuncios', 0.06],
];

const CITIES: [string, number][] = [
  ['Guadalajara', 0.38],
  ['Zapopan', 0.14],
  ['Ciudad de México', 0.11],
  ['Monterrey', 0.07],
  ['Tlaquepaque', 0.05],
  ['León', 0.04],
  ['Querétaro', 0.035],
  ['Puebla', 0.03],
  ['Morelia', 0.025],
  ['Aguascalientes', 0.02],
];

const PAGES: [string, string, number][] = [
  ['/', 'Inicio', 0.34],
  ['/productos/centrifugas', 'Centrífugas', 0.13],
  ['/productos/pipetas', 'Pipetas y micropipetas', 0.11],
  ['/productos', 'Todos los productos', 0.09],
  ['/blog/como-elegir-una-centrifuga', 'Cómo elegir una centrífuga', 0.07],
  ['/productos/reactivos', 'Reactivos clínicos', 0.06],
  ['/contacto', 'Contacto', 0.05],
  ['/nosotros', 'Nosotros', 0.03],
];

export const getVisits = (period: TPeriod, example: TExample | null = null): TVisitsResponse => {
  const ga4 = exampleSourceStatus(example);
  const empty = example === 'sin-datos';
  const [v, vBefore, rate, rateBefore, sec, secBefore] = TOTALS[period];
  const visits = empty ? 0 : v;
  const people = Math.round(visits * 0.72);
  const labels = timeLabels(period);
  const visitSeries = distribute(visits, labels.length, 5);
  const peopleSeries = distribute(people, labels.length, 5);
  const compare = vBefore !== null;
  const before = (x: number | null, emptyValue = 0) => (compare ? (empty ? emptyValue : x) : null);
  const share = (p: number) => Math.round(visits * p);
  const mobile = Math.round(visits * 0.71);

  return {
    period,
    partial: ga4 === 'error',
    sources: { ga4, gsc: 'ok', posthog: 'off' },
    totals: {
      sessions: { value: visits, previous: before(vBefore) },
      users: { value: people, previous: before(vBefore === null ? null : Math.round(vBefore * 0.7)) },
      engagementRate: { value: empty ? 0 : rate, previous: before(rateBefore) },
      engagementTime: { value: empty ? 0 : sec, previous: before(secBefore) },
    },
    series: labels.map((label, i) => ({ label, sessions: visitSeries[i], users: peopleSeries[i] })),
    channels: empty ? [] : CHANNELS.map(([channel, p]) => ({ channel, sessions: share(p) })),
    cities: empty ? [] : CITIES.map(([city, p]) => ({ city, sessions: Math.max(1, share(p)) })),
    devices: empty
      ? []
      : [
          { device: 'celular', sessions: mobile },
          { device: 'computadora', sessions: visits - mobile },
        ],
    pages: empty ? [] : PAGES.map(([path, title, p]) => ({ path, title, views: Math.max(1, Math.round(visits * 1.6 * p)) })),
  };
};
