import type { TButtonVariant, TButtonWidth } from './types';

export const BUTTON_BASE =
  'group inline-flex items-center justify-center gap-2.5 rounded-xl border px-5 py-2.5 text-sm font-medium transition-colors duration-300 lg:text-base cursor-pointer';

export const BUTTON_VARIANT: Record<TButtonVariant, string> = {
  primary:         'border-signal bg-signal text-surface hover:border-dark-signal hover:bg-dark-signal',
  secondary:       'border-ink bg-ink text-surface hover:border-signal hover:bg-signal',
  outline:         'border-ink bg-transparent text-ink hover:border-signal hover:bg-signal hover:text-surface',
  'outline-light': 'border-surface bg-transparent text-surface hover:border-signal hover:bg-signal',
};

export const BUTTON_VARIANT_STATIC: Record<TButtonVariant, string> = {
  primary:         'border-signal bg-signal text-surface',
  secondary:       'border-ink bg-ink text-surface',
  outline:         'border-ink bg-transparent text-ink',
  'outline-light': 'border-surface bg-transparent text-surface',
};

export const BUTTON_WIDTH: Record<TButtonWidth, string> = {
  fit: 'w-fit',
  full: 'w-full',
  responsive: 'w-full small:w-fit',
};

export const BUTTON_ICON =
  'size-4 shrink-0 stroke-1 lg:size-4.5';
