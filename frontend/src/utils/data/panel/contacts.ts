// Datos de ejemplo de la pantalla "Contactos", con la misma forma que
// GET /companies/:companyId/analytics/contacts?period=
// Contactos y visitas coinciden con el Resumen.

import type { TChannel, TContactChannel, TContactsResponse } from '@/types/analytics';
import type { TPeriod } from '@/utils/period';
import { distribute, timeLabels } from './series';
import { exampleSourceStatus, type TExample } from './examples';

/** [contactos, contactos antes, visitas, visitas antes] */
const TOTALS: Record<TPeriod, [number, number | null, number, number | null]> = {
  hoy: [1, null, 46, null],
  mes: [9, 11, 641, 668],
  '7dias': [5, 4, 301, 280],
  '30dias': [18, 13, 1284, 1190],
  '6meses': [97, 81, 7420, 6830],
  '12meses': [166, 121, 13950, 11870],
  todo: [278, null, 24800, null],
};

/** Canales que tiene DILAE, con el nombre que usa, y qué parte de los contactos llega por cada uno. */
const CHANNELS: [TContactChannel, string, number][] = [
  ['whatsapp', 'WhatsApp', 0.55],
  ['formulario', 'Formulario', 0.25],
  ['telefono', 'Teléfono', 0.15],
  ['correo', 'Correo', 0.05],
];

const ORIGINS: [TChannel, number][] = [
  ['google', 0.52],
  ['directo', 0.27],
  ['redes', 0.13],
  ['otros-sitios', 0.08],
];

export const getContacts = (period: TPeriod, example: TExample | null = null): TContactsResponse => {
  const ga4 = exampleSourceStatus(example);
  const empty = example === 'sin-datos';
  const [c, cBefore, v, vBefore] = TOTALS[period];
  const contacts = empty ? 0 : c;
  const visits = empty ? 0 : v;
  const labels = timeLabels(period);
  const compare = cBefore !== null;

  // Reparte cada canal en el tiempo, de mayor a menor peso para que la suma cuadre.
  const weights = CHANNELS.map(([, , p]) => p);
  const channelTotals = CHANNELS.map((_, i) => (contacts ? Math.round(contacts * weights[i]) : 0));
  channelTotals[0] += contacts - channelTotals.reduce((a, b) => a + b, 0);
  const overTime = channelTotals.map((t, i) => distribute(t, labels.length, 17 + i * 7));

  return {
    period,
    partial: ga4 === 'error',
    sources: { ga4, gsc: 'ok', posthog: 'off' },
    totals: {
      contacts: { value: contacts, previous: compare ? (empty ? 0 : cBefore) : null },
      conversionRate: {
        value: visits ? contacts / visits : 0,
        previous: compare && vBefore && cBefore !== null ? (empty ? 0 : cBefore / vBefore) : null,
      },
    },
    channels: CHANNELS.map(([channel, label], i) => ({ channel, label, contacts: channelTotals[i] })),
    series: labels.map((label, j) => ({ label, counts: overTime.map((s) => s[j]) })),
    funnel: { visits, interested: Math.round(visits * 0.38), contacts },
    origins: empty ? [] : ORIGINS.map(([channel, p]) => ({ channel, contacts: Math.max(0, Math.round(contacts * p)) })),
  };
};
