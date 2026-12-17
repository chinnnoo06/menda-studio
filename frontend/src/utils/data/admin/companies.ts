// Lista de empresas de ejemplo (GET /admin/companies?isSuspended=&cursor=).
// Todas menos DILAE son inventadas, para ver la tabla con varios casos.

import type { TCompaniesResponse, TCompanyListItem } from '@/types/admin';
import { readOption } from '../access/readExample';

const NO_LOGO = { logoLight: null, logoDark: null } as const;

export const COMPANIES: TCompanyListItem[] = [
  {
    id: 1,
    name: 'DILAE',
    domain: 'dilae.com.mx',
    plan: 'panel',
    isSuspended: false,
    suspensionReason: null,
    branding: { ...NO_LOGO, primaryColor: null },
    dataSources: [
      { type: 'ga4', status: 'ok' },
      { type: 'gsc', status: 'ok' },
      { type: 'posthog', status: 'off' },
    ],
    owner: { fullName: 'Laura Garza', email: 'laura@dilae.com.mx', isVerified: true, lastAccessAt: '2026-12-15T16:20:00.000Z' },
    hasPendingInvitation: false,
    createdAt: '2026-10-02T17:00:00.000Z',
  },
  {
    id: 2,
    name: 'Clínica Dental Arcos',
    domain: 'clinicaarcos.mx',
    plan: 'panel',
    isSuspended: false,
    suspensionReason: null,
    branding: { ...NO_LOGO, primaryColor: '#1D3A5F' },
    dataSources: [
      { type: 'ga4', status: 'ok' },
      { type: 'gsc', status: 'error' },
      { type: 'posthog', status: 'off' },
    ],
    owner: { fullName: 'Rodrigo Arcos', email: 'rodrigo@clinicaarcos.mx', isVerified: true, lastAccessAt: '2026-12-11T18:05:00.000Z' },
    hasPendingInvitation: false,
    createdAt: '2026-10-20T17:00:00.000Z',
  },
  {
    id: 3,
    name: 'Taller Mecánico Ruelas',
    domain: 'tallerruelas.com',
    plan: 'panel',
    isSuspended: false,
    suspensionReason: null,
    branding: { ...NO_LOGO, primaryColor: '#7A2E1F' },
    dataSources: [
      { type: 'ga4', status: 'ok' },
      { type: 'gsc', status: 'off' },
      { type: 'posthog', status: 'off' },
    ],
    owner: null,
    hasPendingInvitation: true,
    createdAt: '2026-12-09T17:00:00.000Z',
  },
  {
    id: 4,
    name: 'Despacho Ibarra',
    domain: 'despachoibarra.mx',
    plan: 'panel',
    isSuspended: false,
    suspensionReason: null,
    branding: { ...NO_LOGO, primaryColor: null },
    dataSources: [
      { type: 'ga4', status: 'off' },
      { type: 'gsc', status: 'off' },
      { type: 'posthog', status: 'off' },
    ],
    owner: null,
    hasPendingInvitation: false,
    createdAt: '2026-12-14T17:00:00.000Z',
  },
  {
    id: 5,
    name: 'Panadería Trigal',
    domain: 'panaderiatrigal.mx',
    plan: 'panel',
    isSuspended: true,
    suspensionReason: 'Pausa a petición del cliente hasta enero.',
    branding: { ...NO_LOGO, primaryColor: '#5C4A1E' },
    dataSources: [
      { type: 'ga4', status: 'ok' },
      { type: 'gsc', status: 'ok' },
      { type: 'posthog', status: 'off' },
    ],
    owner: { fullName: 'Marta Solís', email: 'marta@panaderiatrigal.mx', isVerified: false, lastAccessAt: null },
    hasPendingInvitation: false,
    createdAt: '2026-09-15T17:00:00.000Z',
  },
];

export const COMPANY_FILTERS = [
  { id: 'todas', label: 'Todas' },
  { id: 'activas', label: 'Activas' },
  { id: 'suspendidas', label: 'Suspendidas' },
] as const;
export type TCompanyFilter = (typeof COMPANY_FILTERS)[number]['id'];

export const readCompanyFilter = (value: string | null): TCompanyFilter =>
  readOption(
    COMPANY_FILTERS.map((f) => f.id),
    value,
  ) ?? 'todas';

/** Estados de la lista para revisar con ?ejemplo=. `creada` es el aviso al volver del alta. */
const COMPANIES_EXAMPLES = ['sin-empresas', 'error', 'creada'] as const;
export type TCompaniesExample = (typeof COMPANIES_EXAMPLES)[number];

export const readCompaniesExample = (value: string | null) => readOption(COMPANIES_EXAMPLES, value);

/** La respuesta de la API para un filtro: `?isSuspended=` solo se manda con activas o suspendidas. */
export const getCompanies = (filter: TCompanyFilter, example: TCompaniesExample | null): TCompaniesResponse => {
  const items = example === 'sin-empresas' ? [] : COMPANIES.filter((c) => filter === 'todas' || (filter === 'suspendidas') === c.isSuspended);
  return { items, hasMore: false, nextCursor: null, totalCount: items.length };
};
