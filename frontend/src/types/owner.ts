// La empresa y la persona que entra al panel del cliente.

import type { TBrandingResponse } from './analytics';

export type TClientCompany = {
  id: string;
  hasBlog: boolean;
  branding: TBrandingResponse;
};

/** GET /owner: la persona de la empresa cliente. El backend no tiene roles: es el dueño de la cuenta. */
export type TOwner = {
  fullName: string;
  email: string;
  /** Correo nuevo mientras la persona no confirma el cambio; null si no hay cambio pendiente. */
  pendingEmail: string | null;
  avatar: string | null;
  /** false mientras no abra el enlace de confirmación que le llegó al crear su cuenta. */
  isVerified: boolean;
};
