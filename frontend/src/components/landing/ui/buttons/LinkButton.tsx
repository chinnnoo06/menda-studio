import type { ComponentPropsWithRef } from 'react';
import { Link } from 'react-router';
import { HiArrowUpRight } from 'react-icons/hi2';
import type { TButtonVariant, TButtonWidth } from './types';
import { BUTTON_BASE, BUTTON_ICON, BUTTON_VARIANT, BUTTON_WIDTH } from './styles';

type TLinkButtonProps = Omit<ComponentPropsWithRef<typeof Link>, 'to'> & {
    href: string;
    variant?: TButtonVariant;
    width?: TButtonWidth;
}

export const LinkButton = ({ href, children, variant = 'primary', width = 'fit', className, ...props }: TLinkButtonProps) => {
  const isExternal = /^https?:\/\//.test(href);

  return (
    <Link
      {...props}
      to={href}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noopener noreferrer' : undefined}
      className={`${BUTTON_BASE} ${BUTTON_WIDTH[width]} ${BUTTON_VARIANT[variant]} ${className ?? ''}`}
    >
      {children}
      <HiArrowUpRight aria-hidden="true" className={BUTTON_ICON} />
    </Link>
  );
};
