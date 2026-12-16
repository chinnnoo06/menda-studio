// Documentos legales de ejemplo (GET /legal/terms y GET /legal/privacy-notice).
// El texto real lo publica Menda desde el backend; este solo sirve para ver cómo se lee.

import type { TPendingLegal, TPrivacyNoticeResponse, TTermsResponse } from '@/types/auth';
import { readOption } from './readExample';

const SAMPLE_NOTE = 'Texto de ejemplo. El documento real lo publica Menda Studio y se carga desde el backend.';

export const TERMS: TTermsResponse = {
  status: 'success',
  termsOfService: {
    id: 1,
    version: '1.0',
    publishedAt: '2026-11-01T06:00:00.000Z',
    content: [
      SAMPLE_NOTE,
      'Aquí va qué es el panel, quién puede usarlo y qué puede hacer cada persona con su cuenta.',
      'También va qué datos muestra el panel, de dónde salen y qué pasa si una fuente deja de estar conectada.',
      'Por último, cómo se cancela el servicio y cómo te avisamos si estos términos cambian.',
    ].join('\n\n'),
  },
};

export const PRIVACY_NOTICE: TPrivacyNoticeResponse = {
  status: 'success',
  privacyNotice: {
    id: 1,
    version: '1.0',
    publishedAt: '2026-11-01T06:00:00.000Z',
    content: [
      SAMPLE_NOTE,
      'Aquí va quién es responsable de tus datos, cuáles guardamos (tu nombre, tu correo y tu contraseña cifrada) y para qué los usamos.',
      'También va cómo pedir que corrijamos o borremos tus datos, y cómo te avisamos si este aviso cambia.',
    ].join('\n\n'),
  },
};

// ── Versiones nuevas: el cliente tiene que aceptarlas para seguir (LEGAL_ACCEPTANCE_REQUIRED) ──

export const NEW_TERMS: TTermsResponse = {
  status: 'success',
  termsOfService: { ...TERMS.termsOfService, id: 2, version: '1.1', publishedAt: '2026-12-10T06:00:00.000Z' },
};

export const NEW_PRIVACY_NOTICE: TPrivacyNoticeResponse = {
  status: 'success',
  privacyNotice: { ...PRIVACY_NOTICE.privacyNotice, id: 2, version: '1.1', publishedAt: '2026-12-10T06:00:00.000Z' },
};

/** Estados de "aceptar los términos nuevos" para revisar con ?ejemplo=. Sin ejemplo cambiaron los dos. */
const ACCEPT_EXAMPLES = ['solo-terminos', 'solo-aviso', 'error'] as const;
export type TAcceptExample = (typeof ACCEPT_EXAMPLES)[number];
export const readAcceptExample = (value: string | null) => readOption(ACCEPT_EXAMPLES, value);

export const pendingFromExample = (example: TAcceptExample | null): TPendingLegal => ({
  termsOfService: example !== 'solo-aviso',
  privacyNotice: example !== 'solo-terminos',
});

export const ACCEPT_ERROR = 'No pudimos guardar tu respuesta. Vuelve a intentar.';

export const legalDate = new Intl.DateTimeFormat('es-MX', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'America/Mexico_City' });
