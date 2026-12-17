// Forma de las respuestas de la API del admin (/api/admin), según el CLAUDE.md del backend.
// Los datos de ejemplo de src/utils/data/admin/ tienen exactamente esta forma.

import type { TBrandColors, TBrandingResponse, TSourceStatus } from './analytics';

/** GET /auth/admin/me: la persona del equipo de Menda con sesión. */
export type TAdminMe = { id: number; name: string; email: string; pendingEmail: string | null };

/** Company.plan. En la fase 1 todavía no cambia nada en pantalla. */
export type TPlan = 'panel' | 'reading' | 'reading_fix';

/** DataSource.type. PostHog queda fuera de la fase 1: siempre sale `off`. */
export type TSourceType = 'ga4' | 'gsc' | 'posthog';

export type TSourceSummary = { type: TSourceType; status: TSourceStatus };

/** La persona de la empresa cliente, vista desde el admin. */
export type TOwnerSummary = { fullName: string; email: string; isVerified: boolean; lastAccessAt: string | null };

/** El logo y el color principal de una empresa, para la lista. */
export type TBrandSummary = Pick<TBrandingResponse, 'logoLight' | 'logoDark' | 'primaryColor'>;

/** Una fila de GET /admin/companies (con la marca, las fuentes, el dueño y si tiene invitación pendiente). */
export type TCompanyListItem = {
  id: number;
  name: string;
  domain: string;
  plan: TPlan;
  isSuspended: boolean;
  suspensionReason: string | null;
  branding: TBrandSummary;
  dataSources: TSourceSummary[];
  /** null mientras nadie de la empresa haya creado su cuenta. */
  owner: TOwnerSummary | null;
  hasPendingInvitation: boolean;
  createdAt: string;
};

/** Paginación por cursor de la plantilla del backend. */
export type TPage<T> = { items: T[]; hasMore: boolean; nextCursor: string | null; totalCount?: number };

export type TCompaniesResponse = TPage<TCompanyListItem>;

/**
 * POST /admin/companies (TCreateCompanyDto), en multipart/form-data: `logoLight` y `logoDark`
 * van como archivos y el resto como JSON en texto. Desde el alta solo se mandan los datos y la
 * marca; fuentes, contactos y secciones van vacíos y se configuran después en sus pestañas.
 */
export type TCreateCompanyDto = {
  name: string;
  domain: string;
  plan: TPlan;
  hasBlog: boolean;
  branding: TBrandColors;
  dataSources: [];
  conversionDefinitions: [];
  siteSections: [];
};

// ── Configuración de una empresa ──────────────────────────────────────────

/** DataSource. `identifier`: ID de propiedad de GA4 o propiedad de Search Console. */
export type TDataSource = {
  type: TSourceType;
  identifier: string | null;
  status: TSourceStatus;
  /** En español, listo para mostrar. */
  lastError: string | null;
  lastTestedAt: string | null;
};

export type TChannel = 'whatsapp' | 'form' | 'phone' | 'email' | 'chat';

/** ConversionDefinition: qué cuenta como contacto. En GA4, `rule` es el nombre del evento clave. */
export type TConversion = { id: number; channel: TChannel; label: string; source: 'ga4' | 'posthog'; rule: string; isActive: boolean };

/** SiteSection: cómo se agrupan las rutas del sitio. */
export type TSiteSection = { id: number; name: string; pathPrefix: string; sortOrder: number; countsAsInterest: boolean };

/** GET /admin/companies/:companyId, con branding, dataSources, conversionDefinitions, siteSections y el dueño. */
export type TCompanyDetail = {
  id: number;
  name: string;
  domain: string;
  plan: TPlan;
  hasBlog: boolean;
  isSuspended: boolean;
  suspensionReason: string | null;
  createdAt: string;
  branding: Omit<TBrandingResponse, 'name' | 'domain'>;
  dataSources: TDataSource[];
  conversionDefinitions: TConversion[];
  siteSections: TSiteSection[];
  owner: TOwnerSummary | null;
};

/** POST /admin/companies/:companyId/sources/:type/test. */
export type TTestSourceResponse = { status: 'success'; source: TDataSource };

/** GET /admin/companies/:companyId/conversions/:conversionId/count: eventos y personas en 30 días. */
export type TCountResponse = { status: 'success'; eventCount: number; totalUsers: number; from: string; to: string };

// ── Invitaciones ─────────────────────────────────────────────────────────

export type TInvitationStatus = 'pending' | 'used' | 'revoked' | 'expired';

/** Una fila de GET /admin/invitations (todas las empresas; el estado se calcula en el backend). */
export type TInvitation = {
  id: number;
  companyId: number;
  recipientNote: string | null;
  status: TInvitationStatus;
  expiresAt: string;
  createdAt: string;
  createdBy: { name: string };
};

export type TInvitationsResponse = TPage<TInvitation>;

/** POST /admin/invitations: devuelve el token para que el admin copie el enlace. */
export type TCreateInvitationResponse = { status: 'success'; message: string; token: string };
