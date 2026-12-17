// Configuración de ejemplo de cada empresa (GET /admin/companies/:companyId) y respuestas de
// sus acciones. DILAE trae la configuración real que describe el backend; las demás, lo mínimo.

import type { TChannel, TConversion, TCountResponse, TCompanyDetail, TDataSource, TSiteSection, TTestSourceResponse } from '@/types/admin';
import { readOption } from '../access/readExample';
import { COMPANIES } from './companies';

/** Correo de la cuenta de servicio de Google que lee GA4 y Search Console (de ejemplo). */
export const SERVICE_ACCOUNT = 'panel@menda-panel.iam.gserviceaccount.com';

export const COMPANY_TABS = [
  { id: 'datos', label: 'Datos y marca' },
  { id: 'fuentes', label: 'Fuentes' },
  { id: 'contactos', label: 'Contactos' },
  { id: 'secciones', label: 'Secciones del sitio' },
  { id: 'usuarios', label: 'Usuarios' },
] as const;
export type TCompanyTab = (typeof COMPANY_TABS)[number]['id'];

export const readCompanyTab = (value: string | null): TCompanyTab =>
  readOption(
    COMPANY_TABS.map((t) => t.id),
    value,
  ) ?? 'datos';

export const CHANNELS: { id: TChannel; label: string; event: string }[] = [
  { id: 'whatsapp', label: 'WhatsApp', event: 'contacto_whatsapp' },
  { id: 'form', label: 'Formulario', event: 'contacto_formulario' },
  { id: 'phone', label: 'Teléfono', event: 'contacto_telefono' },
  { id: 'email', label: 'Correo', event: 'contacto_correo' },
  { id: 'chat', label: 'Chat', event: 'contacto_chat' },
];

const DILAE_CONTACTS: TConversion[] = [
  { id: 11, channel: 'whatsapp', label: 'WhatsApp', source: 'ga4', rule: 'contacto_whatsapp', isActive: true },
  { id: 12, channel: 'form', label: 'Formulario de contacto', source: 'ga4', rule: 'contacto_formulario', isActive: true },
  { id: 13, channel: 'phone', label: 'Llamada', source: 'ga4', rule: 'contacto_telefono', isActive: true },
  { id: 14, channel: 'chat', label: 'Chat del sitio', source: 'ga4', rule: 'contacto_chat', isActive: true },
];

const DILAE_SECTIONS: TSiteSection[] = [
  { id: 21, name: 'Productos', pathPrefix: '/productos', sortOrder: 1, countsAsInterest: true },
  { id: 22, name: 'Soluciones', pathPrefix: '/soluciones', sortOrder: 2, countsAsInterest: true },
  { id: 23, name: 'Nosotros', pathPrefix: '/nosotros', sortOrder: 3, countsAsInterest: false },
  { id: 24, name: 'Blog', pathPrefix: '/blog', sortOrder: 4, countsAsInterest: false },
];

const IDENTIFIERS: Record<number, { ga4: string | null; gsc: string | null }> = {
  1: { ga4: '412839057', gsc: 'sc-domain:dilae.com.mx' },
  2: { ga4: '398120446', gsc: 'https://clinicaarcos.mx/' },
  3: { ga4: '455017382', gsc: null },
  4: { ga4: null, gsc: null },
  5: { ga4: '377264019', gsc: 'sc-domain:panaderiatrigal.mx' },
};

const TESTED_AT = '2026-12-15T15:40:00.000Z';

/** La configuración de una empresa, armada a partir de la lista de ejemplo. null si no existe. */
export const getCompany = (id: number): TCompanyDetail | null => {
  const c = COMPANIES.find((x) => x.id === id);
  if (!c) return null;
  const ids = IDENTIFIERS[id] ?? { ga4: null, gsc: null };
  const source = (type: 'ga4' | 'gsc'): TDataSource => {
    const status = c.dataSources.find((s) => s.type === type)?.status ?? 'off';
    return {
      type,
      identifier: ids[type],
      status,
      lastError: status === 'error' ? 'La cuenta de servicio no tiene acceso a esta propiedad: agrégala como usuario con permiso completo.' : null,
      lastTestedAt: status === 'off' ? null : TESTED_AT,
    };
  };
  return {
    id: c.id,
    name: c.name,
    domain: c.domain,
    plan: c.plan,
    hasBlog: id === 1,
    isSuspended: c.isSuspended,
    suspensionReason: c.suspensionReason,
    createdAt: c.createdAt,
    branding: { logoLight: c.branding.logoLight, logoDark: c.branding.logoDark, primaryColor: c.branding.primaryColor, secondaryColor: null, accentColor: null },
    dataSources: [source('ga4'), source('gsc'), { type: 'posthog', identifier: null, status: 'off', lastError: null, lastTestedAt: null }],
    conversionDefinitions: id === 1 ? DILAE_CONTACTS : [],
    siteSections: id === 1 ? DILAE_SECTIONS : [],
    owner: c.owner,
  };
};

/** La empresa de la URL (/admin/empresas/:companyId), o null si el id no existe. */
export const companyFromParam = (companyId: string | undefined): TCompanyDetail | null => {
  const id = Number(companyId);
  return Number.isInteger(id) && id > 0 ? getCompany(id) : null;
};

export const testSourceExample = (source: TDataSource, fails: boolean): TTestSourceResponse => ({
  status: 'success',
  source: {
    ...source,
    status: fails ? 'error' : 'ok',
    lastError: fails
      ? source.type === 'ga4'
        ? 'La cuenta de servicio no tiene acceso a esta propiedad: agrégala como Lector en Google Analytics.'
        : 'La cuenta de servicio no tiene acceso a esta propiedad: agrégala como usuario con permiso completo en Search Console.'
      : null,
    lastTestedAt: '2026-12-15T17:05:00.000Z',
  },
});

/** Conteo de ejemplo de los últimos 30 días; con ?ejemplo=conteo-cero sale en 0. */
export const countExample = (conversion: TConversion, zero: boolean): TCountResponse => {
  const base: Partial<Record<TChannel, [number, number]>> = { whatsapp: [41, 33], form: [18, 17], phone: [9, 8], email: [4, 4], chat: [6, 6] };
  const [eventCount, totalUsers] = zero ? [0, 0] : (base[conversion.channel] ?? [0, 0]);
  return { status: 'success', eventCount, totalUsers, from: '2026-11-15', to: '2026-12-14' };
};

const COMPANY_EXAMPLES = ['prueba-falla', 'conteo-cero', 'error-al-guardar'] as const;
export type TCompanyExample = (typeof COMPANY_EXAMPLES)[number];

export const readCompanyExample = (value: string | null) => readOption(COMPANY_EXAMPLES, value);

/** Mensaje del guardado de cualquier pestaña cuando falla. */
export const SAVE_ERROR = 'No pudimos guardar los cambios. Vuelve a intentar; lo que escribiste sigue aquí.';
