import type { TButtonVariant, TButtonWidth } from './types';

// Estilos compartidos por todos los botones del dashboard (ActionButton, LinkButton…), iguales al diseño aprobado.
// Separados de los de la landing a propósito, aunque se parezcan.

export const BUTTON_BASE =
  'inline-flex items-center justify-center gap-2 rounded-[10px] border px-4 py-2.5 text-sm lg:text-sm shadow-theme-xs transition-all outline-none select-none focus-visible:ring-3 focus-visible:outline-hidden active:translate-y-px disabled:pointer-events-none disabled:opacity-50';

export const BUTTON_VARIANT: Record<TButtonVariant, string> = {
  // El único lugar, junto con la cifra de contactos, donde va el color de acento.
  primary: 'border-transparent bg-brand-accent font-semibold text-brand-accent-contrast hover:brightness-95 focus-visible:ring-brand-accent/30',
  secondary:
    'border-line-strong bg-transparent font-medium text-charcoal hover:bg-mist hover:text-ink focus-visible:ring-line-strong/50 dark:border-charcoal dark:bg-ink dark:text-line-strong dark:hover:bg-charcoal/50 dark:hover:text-surface',
};

export const BUTTON_WIDTH: Record<TButtonWidth, string> = {
  fit: 'w-fit',
  full: 'w-full',
  responsive: 'w-full sm:w-fit',
};

export const BUTTON_ICON = 'size-4 shrink-0 lg:size-4';
