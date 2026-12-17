// Datos de ejemplo de la pantalla "Blog", con la misma forma que
// GET /companies/:companyId/analytics/blog?period=

import type { TBlogResponse, TChannel } from '@/types/analytics';
import type { TPeriod } from '@/utils/period';
import { distribute, timeLabels } from './series';
import { exampleSourceStatus, type TExample } from './examples';

/** [vistas, vistas antes] */
const TOTALS: Record<TPeriod, [number, number | null]> = {
  hoy: [9, null],
  mes: [182, 171],
  '7dias': [88, 79],
  '30dias': [356, 298],
  '6meses': [1930, 1540],
  '12meses': [3410, 2380],
  todo: [5120, null],
};

/** [ruta, título, parte de las vistas, cambio contra el periodo anterior] */
const ARTICLES: [string, string, number, number][] = [
  ['/blog/como-elegir-una-centrifuga', 'Cómo elegir una centrífuga para tu laboratorio', 0.31, 1.24],
  ['/blog/calibrar-micropipetas', 'Cada cuánto calibrar tus micropipetas', 0.22, 1.08],
  ['/blog/tubos-de-ensayo-vidrio-o-plastico', 'Tubos de ensayo: ¿vidrio o plástico?', 0.16, 0.91],
  ['/blog/guardar-reactivos', 'Cómo guardar reactivos para que duren', 0.13, 1.35],
  ['/blog/equipo-basico-laboratorio-clinico', 'El equipo básico de un laboratorio clínico', 0.1, 0.86],
  ['/blog/limpieza-material-de-vidrio', 'Limpieza del material de vidrio, paso a paso', 0.08, 1.02],
];

const ORIGINS: [TChannel, number][] = [
  ['google', 0.71],
  ['redes', 0.14],
  ['directo', 0.09],
  ['otros-sitios', 0.06],
];

export const getBlog = (period: TPeriod, example: TExample | null = null): TBlogResponse => {
  const ga4 = exampleSourceStatus(example);
  const empty = example === 'sin-datos';
  const [v, vBefore] = TOTALS[period];
  const views = empty ? 0 : v;
  const labels = timeLabels(period);
  const series = distribute(views, labels.length, 29, 0.6);
  const compare = vBefore !== null;

  return {
    period,
    partial: ga4 === 'error',
    sources: { ga4, gsc: 'ok', posthog: 'off' },
    totals: {
      views: { value: views, previous: compare ? (empty ? 0 : vBefore) : null },
      readers: { value: Math.round(views * 0.81), previous: compare ? (empty ? 0 : Math.round((vBefore ?? 0) * 0.8)) : null },
    },
    series: labels.map((label, i) => ({ label, views: series[i] })),
    articles: empty
      ? []
      : ARTICLES.map(([path, title, p, change]) => {
          const articleViews = Math.max(1, Math.round(views * p));
          return { path, title, views: articleViews, previousViews: compare ? Math.max(1, Math.round(articleViews / change)) : null };
        }),
    origins: empty ? [] : ORIGINS.map(([channel, p]) => ({ channel, views: Math.round(views * p) })),
  };
};
