// Clases de los campos de formulario del dashboard. El foco usa el color principal, no el acento.

export const INPUT =
  'h-11 w-full min-w-0 rounded-[10px] border border-line-strong bg-surface px-4 py-2.5 text-sm font-normal text-ink shadow-theme-xs outline-hidden transition-colors placeholder:text-haze focus:border-brand-primary/60 focus:ring-3 focus:ring-brand-primary/15 read-only:bg-mist read-only:text-steel dark:border-charcoal dark:bg-night dark:text-surface/90 dark:placeholder:text-steel dark:focus:border-surface/40 dark:focus:ring-surface/10 dark:read-only:bg-surface/3 dark:read-only:text-haze lg:text-sm';

/** Borde del campo con error: gris oscuro, nunca rojo. */
export const INPUT_ERROR = 'border-ink dark:border-surface/60';

export const LABEL = 'mb-1.5 block text-sm font-medium text-charcoal dark:text-haze lg:text-sm';
