import type { TAccountType } from '@/types/auth';

// Rutas de acceso de cada tipo de cuenta.

export const LOGIN_PATH: Record<TAccountType, string> = { owner: '/iniciar-sesion', admin: '/admin/iniciar-sesion' };
export const FORGOT_PATH: Record<TAccountType, string> = { owner: '/olvide-mi-contrasena', admin: '/admin/olvide-mi-contrasena' };
/** A dónde se entra después de confirmar un correo. */
export const HOME_LINK: Record<TAccountType, { href: string; text: string }> = {
  owner: { href: '/panel/resumen', text: 'Ir a tu panel' },
  admin: { href: '/admin/empresas', text: 'Ir al admin' },
};
/** Dónde se vuelve a pedir el cambio de correo. */
export const ACCOUNT_LINK: Record<TAccountType, { href: string; text: string }> = {
  owner: { href: '/panel/perfil', text: 'Ir a tu perfil' },
  admin: { href: '/admin/mi-cuenta', text: 'Ir a Mi cuenta' },
};
