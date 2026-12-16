// Periodo de las pantallas del panel. Va en la URL (?periodo=) para poder compartir o recargar.

export const PERIODS = ['hoy', 'mes', '7dias', '30dias', '6meses', '12meses', 'todo'] as const;

export type TPeriod = (typeof PERIODS)[number];

export const DEFAULT_PERIOD: TPeriod = '30dias';

/** Cómo lo recibe la API (en inglés). */
export const PERIOD_API: Record<TPeriod, string> = {
  hoy: 'today',
  mes: 'month',
  '7dias': '7days',
  '30dias': '30days',
  '6meses': '6months',
  '12meses': '12months',
  todo: 'all',
};

/** Nombre en el selector. */
export const PERIOD_NAME: Record<TPeriod, string> = {
  hoy: 'Hoy',
  mes: 'Este mes',
  '7dias': 'Últimos 7 días',
  '30dias': 'Últimos 30 días',
  '6meses': 'Últimos 6 meses',
  '12meses': 'Últimos 12 meses',
  todo: 'Desde el inicio',
};

/** Para completar frases: "Cómo le fue a tu sitio {en los últimos 30 días}". */
export const PERIOD_PHRASE: Record<TPeriod, string> = {
  hoy: 'hoy',
  mes: 'este mes',
  '7dias': 'en los últimos 7 días',
  '30dias': 'en los últimos 30 días',
  '6meses': 'en los últimos 6 meses',
  '12meses': 'en los últimos 12 meses',
  todo: 'desde que medimos tu sitio',
};

/** Contra qué se compara. En "hoy" y "todo" no hay comparación. */
export const PERIOD_COMPARISON: Record<TPeriod, string | null> = {
  hoy: null,
  mes: 'contra el mes anterior',
  '7dias': 'contra los 7 días anteriores',
  '30dias': 'contra los 30 días anteriores',
  '6meses': 'contra los 6 meses anteriores',
  '12meses': 'contra los 12 meses anteriores',
  todo: null,
};

/** En estos periodos Search Console todavía no tiene los últimos días. */
export const PERIODS_WITH_GSC_DELAY: readonly TPeriod[] = ['hoy', '7dias'];

export const readPeriod = (value: string | null | undefined): TPeriod =>
  (PERIODS as readonly string[]).includes(value ?? '') ? (value as TPeriod) : DEFAULT_PERIOD;

/** Enlace a otra pantalla del panel conservando el periodo elegido. */
export const withPeriod = (path: string, period: TPeriod): string => (period === DEFAULT_PERIOD ? path : `${path}?periodo=${period}`);
