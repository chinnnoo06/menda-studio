// Forma de las respuestas de la API de acceso (/api/auth), según el CLAUDE.md del backend.
// Los datos de ejemplo de src/utils/data/access/ tienen exactamente esta forma.

/** Tipo de cuenta del JWT: el equipo de Menda (admin) o la persona de la empresa cliente (owner). */
export type TAccountType = 'admin' | 'owner';

/**
 * Códigos de error de acceso. El backend solo pone `code` cuando el frontend tiene que
 * cambiar de pantalla; en los demás errores manda solo `message`.
 */
export type TErrorCode = 'ACCOUNT_DISABLED' | 'COMPANY_SUSPENDED' | 'LEGAL_ACCEPTANCE_REQUIRED' | 'RATE_LIMIT_EXCEEDED';

/** Error de la API: `{ status: "error", message }` más `code` si lo trae. */
export type TErrorResponse = { status: 'error'; message: string; code?: TErrorCode };

/** El limiter responde 429 sin `status`. */
export type TRateLimitResponse = { message: string; code: 'RATE_LIMIT_EXCEEDED' };

export type TFailedResponse = TErrorResponse | TRateLimitResponse;

/** Éxito sin datos: `{ status: "success", message }`. */
export type TOkResponse = { status: 'success'; message: string };

/** Colores y logos de la empresa, como los guarda CompanyBranding. Los colores en null usan los de Menda. */
export type TCompanyBrandingApi = {
  logoLight: string | null;
  logoDark: string | null;
  primaryColor: string | null;
  secondaryColor: string | null;
  accentColor: string | null;
};

/**
 * POST /auth/owner/invitation/check con `{ token }`. El backend hoy solo confirma que la invitación
 * sigue activa; para mostrar el logo y los colores necesita devolver también la empresa (propuesta).
 */
export type TInvitationCheckResponse = {
  status: 'success';
  company: { name: string; domain: string; branding: TCompanyBrandingApi };
};

/** GET /legal/terms y GET /legal/privacy-notice (públicos). */
export type TLegalDocument = { id: number; version: string; content: string; publishedAt: string };
export type TTermsResponse = { status: 'success'; termsOfService: TLegalDocument };
export type TPrivacyNoticeResponse = { status: 'success'; privacyNotice: TLegalDocument };

/**
 * GET /auth/owner/me → `pendingLegal`. Propuesta: qué documento cambió, para decirlo en pantalla
 * (hoy hasPendingLegal solo compara las dos versiones juntas).
 */
export type TPendingLegal = { termsOfService: boolean; privacyNotice: boolean };
