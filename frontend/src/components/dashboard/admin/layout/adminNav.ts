import { IconCompany, IconMail, IconProfile } from '@/components/dashboard/icons/icons';
import type { TAccountLink } from '@/components/dashboard/layout/AccountMenu';

/** Pantallas del menú del admin. Invitaciones no está en el diseño: la pide el backend (GET /admin/invitations). */
export const ADMIN_NAV: TAccountLink[] = [
  { href: '/admin/empresas', label: 'Empresas', Icon: IconCompany },
  { href: '/admin/invitaciones', label: 'Invitaciones', Icon: IconMail },
  { href: '/admin/mi-cuenta', label: 'Mi cuenta', Icon: IconProfile },
];
