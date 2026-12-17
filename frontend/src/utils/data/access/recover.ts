// Respuestas de ejemplo de recuperar la contraseña: olvidé mi contraseña (forgot-password) y
// restablecer contraseña (reset-password/check y reset-password), del cliente y del admin.

import type { TErrorResponse, TOkResponse, TRateLimitResponse } from '@/types/auth';
import { readOption } from './readExample';

/** El backend responde lo mismo exista o no el correo, para no confirmar quién tiene cuenta. */
export const FORGOT_OK: TOkResponse = { status: 'success', message: 'Si el correo está registrado, te mandamos un enlace' };

/** 429 del limiter de cuentas: 10 peticiones en 15 minutos. */
export const ACCOUNT_RATE_LIMIT: TRateLimitResponse = { message: 'Demasiados intentos. Intenta de nuevo más tarde', code: 'RATE_LIMIT_EXCEEDED' };

/** reset-password/check: el enlace venció, ya se usó o se pidió uno más nuevo. */
export const INVALID_RESET_LINK: TErrorResponse = { status: 'error', message: 'El enlace no es válido o ya venció' };

export const RESET_OK: TOkResponse = { status: 'success', message: 'Contraseña actualizada' };

const FORGOT_EXAMPLES = ['enviado', 'demasiados-intentos'] as const;
export type TForgotExample = (typeof FORGOT_EXAMPLES)[number];
export const readForgotExample = (value: string | null) => readOption(FORGOT_EXAMPLES, value);

const RESET_EXAMPLES = ['enlace-no-sirve', 'lista'] as const;
export type TResetExample = (typeof RESET_EXAMPLES)[number];
export const readResetExample = (value: string | null) => readOption(RESET_EXAMPLES, value);
