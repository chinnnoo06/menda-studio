import type { TButtonSize, TButtonVariant, TButtonWidth } from './types';

// Estilos compartidos por todos los botones del dashboard (ActionButton, LinkButton…).
// Separados de los de la landing a propósito, aunque se parezcan.
// Solo colores de index.css; texto con dos tamaños (< lg y lg); espaciados base 5.

export const BUTTON_BASE =
  'inline-flex items-center justify-center gap-2.5 rounded-lg border font-medium transition-colors duration-200 cursor-pointer';

export const BUTTON_SIZE: Record<TButtonSize, string> = {
  sm: 'px-2.5 py-1 text-xs lg:text-sm',
  md: 'px-5 py-2.5 text-sm lg:text-base',
};

export const BUTTON_VARIANT: Record<TButtonVariant, string> = {
  primary: 'border-signal bg-signal text-surface hover:border-dark-signal hover:bg-dark-signal',
  secondary: 'border-ink bg-ink text-surface hover:bg-ink/90',
  outline: 'border-steel bg-surface text-ink hover:bg-mist',
  danger: 'border-signal bg-transparent text-signal hover:bg-signal hover:text-surface',
  ghost: 'border-transparent bg-transparent text-charcoal hover:bg-mist hover:text-ink',
};

export const BUTTON_WIDTH: Record<TButtonWidth, string> = {
  fit: 'w-fit',
  full: 'w-full',
  responsive: 'w-full sm:w-fit',
};

export const BUTTON_ICON = 'size-4 shrink-0 lg:size-4.5';
