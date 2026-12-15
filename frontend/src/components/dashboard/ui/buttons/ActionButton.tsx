import type { ComponentPropsWithRef } from 'react';
import type { TButtonSize, TButtonVariant, TButtonWidth } from './types';
import { BUTTON_BASE, BUTTON_SIZE, BUTTON_VARIANT, BUTTON_WIDTH } from './styles';

type TActionButtonProps = ComponentPropsWithRef<'button'> & {
  variant?: TButtonVariant;
  size?: TButtonSize;
  width?: TButtonWidth;
  loading?: boolean;
  loadingText?: string;
};

// Sin icono fijo: en el dashboard el icono (si lleva) se pasa en children con BUTTON_ICON.
export const ActionButton = ({
  children,
  variant = 'primary',
  size = 'md',
  width = 'fit',
  loading = false,
  loadingText = 'Guardando…',
  disabled,
  className,
  type = 'button',
  ...props
}: TActionButtonProps) => {
  return (
    <button
      {...props}
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={`${BUTTON_BASE} ${BUTTON_SIZE[size]} ${BUTTON_WIDTH[width]} ${BUTTON_VARIANT[variant]} disabled:cursor-not-allowed disabled:opacity-50 ${className ?? ''}`}
    >
      {loading ? loadingText : children}
    </button>
  );
};
