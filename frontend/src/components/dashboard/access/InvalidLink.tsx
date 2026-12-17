import type { ReactNode } from 'react';
import { IconDisconnected } from '@/components/dashboard/icons/icons';
import { LinkButton } from '@/components/dashboard/ui/buttons/LinkButton';
import { AccessHeader } from './AccessHeader';
import { AccessIcon } from './AccessIcon';

type TInvalidLinkProps = { title: string; children: ReactNode; action: { href: string; text: string } };

/**
 * Enlace de un correo (?token=) que ya no sirve: vencido, usado o revocado.
 * No se dice cuál de los tres, como en el backend.
 */
export const InvalidLink = ({ title, children, action }: TInvalidLinkProps) => (
  <div>
    <AccessIcon>
      <IconDisconnected className="size-6 lg:size-6" />
    </AccessIcon>
    <AccessHeader title={title}>{children}</AccessHeader>
    <LinkButton href={action.href} variant="secondary" width="full" className="py-3">
      {action.text}
    </LinkButton>
  </div>
);
