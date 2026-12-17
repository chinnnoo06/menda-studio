// Forma de las respuestas de la API del panel (sección 5 de la especificación).
// Los datos de ejemplo de src/utils/data/panel/ tienen exactamente esta forma.

import type { TPeriod } from '@/utils/period';

/** Estado de cada fuente: conectada y bien, con error al traer datos, o sin conectar. */
export type TSourceStatus = 'ok' | 'error' | 'off';

export type TSource = 'ga4' | 'gsc' | 'posthog';

export type TSourceStatuses = Record<TSource, TSourceStatus>;

/** Una cifra y la del periodo anterior (null cuando el periodo no tiene comparación). */
export type TFigure = { value: number; previous: number | null };

export type TSeriesPoint = { label: string; value: number };

/** GET /companies/:companyId/analytics/summary?period= */
export type TSummaryResponse = {
  period: TPeriod;
  /** true si alguna fuente falló. */
  partial: boolean;
  sources: TSourceStatuses;
  /** Contactos (GA4 por defecto). La serie reparte el periodo en tramos. */
  contacts: TFigure & { series: TSeriesPoint[] };
  /** Clics desde Google (Search Console). */
  search: { clicks: TFigure };
  /** Visitas (GA4). */
  visits: { sessions: TFigure };
  /** Tasa de interacción, de 0 a 1 (GA4). */
  engagement: { rate: TFigure };
};

/** GET /companies/:companyId/analytics/realtime */
export type TRealtimeResponse = { activeUsers: number };

/** Los tres colores de la marca de una empresa. En null usan los de Menda. */
export type TBrandColors = { primaryColor: string | null; secondaryColor: string | null; accentColor: string | null };

/** GET /companies/:companyId/branding. Los colores en null usan los de Menda. */
export type TBrandingResponse = TBrandColors & {
  name: string;
  domain: string;
  logoLight: string | null;
  logoDark: string | null;
};

/** Una búsqueda de Google (palabra clave de Search Console). */
export type TSearchQuery = {
  query: string;
  clicks: number;
  impressions: number;
  position: number;
  /** Posición en el periodo anterior; null si el periodo no tiene comparación. */
  previousPosition: number | null;
};

export type TGooglePage = { path: string; title: string; clicks: number; impressions: number; position: number };

/** GET /companies/:companyId/analytics/search?period= */
export type TGoogleResponse = {
  period: TPeriod;
  partial: boolean;
  sources: TSourceStatuses;
  totals: { impressions: TFigure; clicks: TFigure; ctr: TFigure; position: TFigure };
  series: { label: string; impressions: number; clicks: number; ctr: number; position: number }[];
  queries: TSearchQuery[];
  pages: TGooglePage[];
};

export type TChannel = 'google' | 'directo' | 'redes' | 'otros-sitios' | 'anuncios';
export type TDevice = 'celular' | 'computadora';

/** GET /companies/:companyId/analytics/visits?period= */
export type TVisitsResponse = {
  period: TPeriod;
  partial: boolean;
  sources: TSourceStatuses;
  totals: {
    sessions: TFigure;
    users: TFigure;
    /** De 0 a 1. */
    engagementRate: TFigure;
    /** Segundos en promedio por visita. */
    engagementTime: TFigure;
  };
  series: { label: string; sessions: number; users: number }[];
  channels: { channel: TChannel; sessions: number }[];
  cities: { city: string; sessions: number }[];
  devices: { device: TDevice; sessions: number }[];
  pages: { path: string; title: string; views: number }[];
};

export type TContactChannel = 'whatsapp' | 'formulario' | 'telefono' | 'correo';

/** GET /companies/:companyId/analytics/contacts?period= */
export type TContactsResponse = {
  period: TPeriod;
  partial: boolean;
  sources: TSourceStatuses;
  totals: {
    contacts: TFigure;
    /** Contactos entre visitas, de 0 a 1. */
    conversionRate: TFigure;
  };
  /** Solo los canales que tiene la empresa, con el nombre que ella usa. */
  channels: { channel: TContactChannel; label: string; contacts: number }[];
  /** Contactos por tramo de tiempo; counts va en el mismo orden que channels. */
  series: { label: string; counts: number[] }[];
  funnel: { visits: number; interested: number; contacts: number };
  /** De dónde llegaron los que te contactaron. */
  origins: { channel: TChannel; contacts: number }[];
};

/** GET /companies/:companyId/analytics/blog?period= */
export type TBlogResponse = {
  period: TPeriod;
  partial: boolean;
  sources: TSourceStatuses;
  totals: { views: TFigure; readers: TFigure };
  series: { label: string; views: number }[];
  articles: { path: string; title: string; views: number; previousViews: number | null }[];
  origins: { channel: TChannel; views: number }[];
};

/** GET /companies/:companyId/sources */
export type TSourcesResponse = {
  sources: {
    source: TSource;
    status: TSourceStatus;
    /** Última vez que se trajeron datos, en ISO 8601. null si nunca se conectó. */
    lastUpdated: string | null;
  }[];
};
