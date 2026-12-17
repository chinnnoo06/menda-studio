// "Ver como cliente": qué pantallas del panel se ven desde el admin. Perfil y Conexiones son de la
// cuenta del cliente: no aplican.

export const CLIENT_VIEW_SCREENS = ['resumen', 'google', 'visitas', 'contactos', 'blog'] as const;
export type TClientViewScreen = (typeof CLIENT_VIEW_SCREENS)[number];

export const CLIENT_VIEW_TITLES: Record<TClientViewScreen, string> = {
  resumen: 'Resumen',
  google: 'En Google',
  visitas: 'Visitas',
  contactos: 'Contactos',
  blog: 'Blog',
};

/** La pantalla de la URL, o null si no existe (y Blog sin blog). */
export const readClientViewScreen = (value: string | undefined, hasBlog: boolean): TClientViewScreen | null =>
  (CLIENT_VIEW_SCREENS as readonly string[]).includes(value ?? '') && (value !== 'blog' || hasBlog) ? (value as TClientViewScreen) : null;
