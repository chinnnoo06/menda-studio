// La persona del equipo de Menda con sesión en el admin (GET /auth/admin/me), de ejemplo.

import type { TAdminMe } from '@/types/admin';
import { readOption } from '../access/readExample';

export const ADMIN: TAdminMe = { id: 1, name: 'Alejandro Menchaca', email: 'alejandro@menda-studio.com', pendingEmail: null };

/** Estados de Mi cuenta para revisar con ?ejemplo=. */
const ACCOUNT_EXAMPLES = ['correo-pendiente', 'correo-en-uso', 'contrasena-incorrecta', 'error'] as const;
export type TAccountExample = (typeof ACCOUNT_EXAMPLES)[number];

export const readAccountExample = (value: string | null) => readOption(ACCOUNT_EXAMPLES, value);

/** La cuenta como la devuelve la API en cada ejemplo. */
export const getAdminAccount = (example: TAccountExample | null): TAdminMe =>
  example === 'correo-pendiente' ? { ...ADMIN, pendingEmail: 'alejandro.menchaca@menda-studio.com' } : ADMIN;

/** Respuestas de error de la API (mensaje del backend, ya en el tono del panel). */
export const ACCOUNT_ERRORS = {
  wrongPassword: 'Tu contraseña actual no es esa.',
  error: 'No pudimos guardar el cambio. Vuelve a intentar; lo que escribiste sigue aquí.',
} as const;
