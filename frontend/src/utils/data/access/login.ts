// Respuestas de ejemplo del inicio de sesión (POST /auth/owner/login y /auth/admin/login),
// para revisar cada estado con ?ejemplo= en la URL.

import type { TFailedResponse } from '@/types/auth';

export const LOGIN_EXAMPLES = {
  /** 401: el backend nunca dice cuál de los dos estaba mal. */
  credenciales: { status: 'error', message: 'Correo o contraseña incorrectos' },
  /** 403: la cuenta existe pero `isActive` es false. */
  desactivada: { status: 'error', message: 'Tu cuenta está desactivada', code: 'ACCOUNT_DISABLED' },
  /** 429 del limiter de login: 20 intentos fallidos en 15 minutos (5 para el admin). */
  'demasiados-intentos': { message: 'Demasiados intentos. Intenta de nuevo más tarde', code: 'RATE_LIMIT_EXCEEDED' },
} satisfies Record<string, TFailedResponse>;

export type TLoginExample = keyof typeof LOGIN_EXAMPLES | 'sesion-terminada';

/**
 * `sesion-terminada` no es una respuesta del login: es a donde llega quien tenía la sesión abierta
 * y la API le respondió 401 (venció el JWT o cambió su contraseña en otro lado).
 */
export const readLoginExample = (value: string | null): TLoginExample | null => {
  if (value === 'sesion-terminada') return value;
  return value && value in LOGIN_EXAMPLES ? (value as TLoginExample) : null;
};
