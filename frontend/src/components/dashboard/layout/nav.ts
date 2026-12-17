import { IconBlog, IconConnections, IconContacts, IconGoogle, IconProfile, IconSummary, IconVisits, type TIcon } from '@/components/dashboard/icons/icons';

export type TNavItem = {
  href: string;
  label: string;
  /** Etiqueta corta para la navegación inferior del celular. */
  short: string;
  Icon: TIcon;
  onlyWithBlog?: boolean;
};

export const MAIN_NAV: TNavItem[] = [
  { href: '/panel/resumen', label: 'Resumen', short: 'Resumen', Icon: IconSummary },
  { href: '/panel/google', label: 'En Google', short: 'Google', Icon: IconGoogle },
  { href: '/panel/visitas', label: 'Visitas', short: 'Visitas', Icon: IconVisits },
  { href: '/panel/contactos', label: 'Contactos', short: 'Contactos', Icon: IconContacts },
  { href: '/panel/blog', label: 'Blog', short: 'Blog', Icon: IconBlog, onlyWithBlog: true },
];

export const ACCOUNT_NAV: TNavItem[] = [
  { href: '/panel/conexiones', label: 'Conexiones', short: 'Conexiones', Icon: IconConnections },
  { href: '/panel/perfil', label: 'Perfil', short: 'Perfil', Icon: IconProfile },
];

/** Las pantallas que dependen del periodo conservan ?periodo= al navegar. */
export const USES_PERIOD = new Set(['/panel/resumen', '/panel/google', '/panel/visitas', '/panel/contactos', '/panel/blog']);

export const isActive = (href: string, pathname: string): boolean => pathname === href || pathname.startsWith(`${href}-`) || pathname.startsWith(`${href}/`);
