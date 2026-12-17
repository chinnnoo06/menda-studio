// Perfil del cliente (GET /owner) y sus estados de ejemplo.

import type { TOwner } from '@/types/owner';
import avatarLaura from '@/assets/media/examples/avatar-laura.svg';
import { OWNER } from './company';

/** Estados de Perfil para revisar con ?ejemplo=. */
export const PROFILE_EXAMPLES = ['con-foto', 'correo-pendiente', 'correo-en-uso', 'error'] as const;
export type TProfileExample = (typeof PROFILE_EXAMPLES)[number];

export const readProfileExample = (value: string | null | undefined): TProfileExample | null =>
  (PROFILE_EXAMPLES as readonly string[]).includes(value ?? '') ? (value as TProfileExample) : null;

export const exampleProfile = (example: TProfileExample | null): TOwner => {
  // La foto llega como ruta de `uploads/owners/`, ya en WebP. Esta es una de ejemplo.
  if (example === 'con-foto') return { ...OWNER, avatar: avatarLaura };
  if (example === 'correo-pendiente') return { ...OWNER, pendingEmail: 'laura.garza@dilae.com.mx' };
  return OWNER;
};

/** Formatos que el backend convierte a WebP (multer + sharp). */
export const PHOTO_TYPES = ['image/png', 'image/jpeg', 'image/webp'];
/** Tope del lado del panel, para no mandar fotos enormes desde el celular. */
export const PHOTO_MAX_MB = 5;
