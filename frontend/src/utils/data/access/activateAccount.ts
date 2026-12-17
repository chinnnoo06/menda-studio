// Datos de ejemplo de activar cuenta (/activar-cuenta?token=): la respuesta de revisar la invitación
// y las respuestas del registro, para revisar cada estado con ?ejemplo= en la URL.

import type { TBrandingResponse } from '@/types/analytics';
import type { TErrorResponse, TInvitationCheckResponse, TOkResponse } from '@/types/auth';
import { readOption } from './readExample';

/** La invitación de DILAE sigue activa. DILAE no tiene colores propios: usa los de Menda. */
export const INVITATION: TInvitationCheckResponse = {
  status: 'success',
  company: {
    name: 'DILAE',
    domain: 'dilae.com.mx',
    branding: { logoLight: null, logoDark: null, primaryColor: null, secondaryColor: null, accentColor: null },
  },
};

/** La misma invitación con colores de ejemplo, para ver cómo se aplica la marca de una empresa. */
export const BRANDED_INVITATION: TInvitationCheckResponse = {
  ...INVITATION,
  company: {
    ...INVITATION.company,
    branding: { logoLight: null, logoDark: null, primaryColor: '#1D3A5F', secondaryColor: '#4F6D8A', accentColor: '#2F9E8F' },
  },
};

/** Vencida (72 h), usada o revocada: el backend no dice cuál, a propósito. */
export const INVALID_INVITATION: TErrorResponse = { status: 'error', message: 'La invitación no es válida o ya venció' };

/** 409: el correo ya tiene una cuenta. */
export const EMAIL_IN_USE: TErrorResponse = { status: 'error', message: 'Ese correo ya tiene una cuenta' };

/** El registro salió bien: el backend manda el correo para verificar. */
export const REGISTER_OK: TOkResponse = { status: 'success', message: 'Cuenta creada. Revisa tu correo para confirmarlo' };

const ACTIVATE_EXAMPLES = ['enlace-no-sirve', 'correo-en-uso', 'lista', 'con-marca'] as const;
export type TActivateExample = (typeof ACTIVATE_EXAMPLES)[number];
export const readActivateExample = (value: string | null) => readOption(ACTIVATE_EXAMPLES, value);

/** La empresa de la invitación con la forma que usan los componentes de marca del panel. */
export const invitationBrand = (r: TInvitationCheckResponse): TBrandingResponse => ({ name: r.company.name, domain: r.company.domain, ...r.company.branding });
