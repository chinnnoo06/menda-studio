// Datos de ejemplo de la empresa y de la persona que entra al panel (fase de diseño).

import type { TClientCompany, TOwner } from '@/types/owner';

/** Primer cliente del panel. Sin colores propios: usa los de Menda. */
export const COMPANY: TClientCompany = {
  id: 'dilae',
  hasBlog: true,
  branding: {
    name: 'DILAE',
    domain: 'dilae.com.mx',
    logoLight: null,
    logoDark: null,
    primaryColor: null,
    secondaryColor: null,
    accentColor: null,
  },
};

export const OWNER: TOwner = {
  fullName: 'Laura Garza',
  email: 'laura@dilae.com.mx',
  pendingEmail: null,
  avatar: null,
  isVerified: true,
};
