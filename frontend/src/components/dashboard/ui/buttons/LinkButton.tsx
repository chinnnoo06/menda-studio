import type { ComponentPropsWithRef } from 'react';
import { Link } from 'react-router';
import { cn } from '@/utils/cn';
import type { TButtonVariant, TButtonWidth } from './types';
import { BUTTON_BASE, BUTTON_VARIANT, BUTTON_WIDTH } from './styles';

type TLinkButtonProps = Omit<ComponentPropsWithRef<typeof Link>, 'to'> & {
  href: string;
  variant?: TButtonVariant;
  width?: TButtonWidth;
};

// Sin icono fijo: en el dashboard el icono (si lleva) se pasa en children con BUTTON_ICON.
export const LinkButton = ({ href, children, variant = 'primary', width = 'fit', className, ...props }: TLinkButtonProps) => {
  const isExternal = /^https?:\/\//.test(href);

  return (
    <Link
      {...props}
      to={href}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noopener noreferrer' : undefined}
      className={cn(BUTTON_BASE, BUTTON_WIDTH[width], BUTTON_VARIANT[variant], className)}
    >
      {children}
    </Link>
  );
};
