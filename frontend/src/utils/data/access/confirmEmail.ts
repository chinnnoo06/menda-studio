// Respuestas de ejemplo de los enlaces que confirman un correo: verificar el correo del cliente
// al crear su cuenta (verify-email) y confirmar un cambio de correo (confirm-email-change),
// del cliente y del admin.

import type { TErrorResponse, TOkResponse } from '@/types/auth';
import { readOption } from './readExample';

export const VERIFY_OK: TOkResponse = { status: 'success', message: 'Correo verificado' };
export const CHANGE_OK: TOkResponse = { status: 'success', message: 'Correo actualizado' };

/** El enlace venció, ya se usó o se pidió uno más nuevo. El backend no dice cuál. */
export const INVALID_LINK: TErrorResponse = { status: 'error', message: 'El enlace no es válido o ya venció' };

/** resend-verify-email: igual exista o no el correo, para no confirmar quién tiene cuenta. */
export const RESEND_OK: TOkResponse = { status: 'success', message: 'Si el correo está registrado y falta confirmarlo, te mandamos un enlace nuevo' };

export const CONFIRM_ERROR = 'Algo falló de nuestro lado. Vuelve a intentar en unos minutos.';

const CONFIRM_EXAMPLES = ['confirmando', 'enlace-no-sirve', 'error'] as const;
export type TConfirmExample = (typeof CONFIRM_EXAMPLES)[number];
export const readConfirmExample = (value: string | null) => readOption(CONFIRM_EXAMPLES, value);
