import type { ComponentPropsWithRef } from 'react';
import { cn } from '@/utils/cn';
import type { TButtonVariant, TButtonWidth } from './types';
import { BUTTON_BASE, BUTTON_VARIANT, BUTTON_WIDTH } from './styles';

type TActionButtonProps = ComponentPropsWithRef<'button'> & {
  variant?: TButtonVariant;
  width?: TButtonWidth;
  loading?: boolean;
  loadingText?: string;
};

// Sin icono fijo: en el dashboard el icono (si lleva) se pasa en children con BUTTON_ICON.
export const ActionButton = ({
  children,
  variant = 'primary',
  width = 'fit',
  loading = false,
  loadingText = 'Guardando…',
  disabled,
  className,
  type = 'button',
  ...props
}: TActionButtonProps) => (
  <button
    {...props}
    type={type}
    disabled={disabled || loading}
    aria-busy={loading || undefined}
    className={cn(BUTTON_BASE, BUTTON_WIDTH[width], BUTTON_VARIANT[variant], className)}
  >
    {loading ? loadingText : children}
  </button>
);
