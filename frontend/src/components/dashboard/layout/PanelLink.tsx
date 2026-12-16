import type { ComponentProps } from 'react';
import { Link } from 'react-router';
import { usePanelRoute } from './panelRoute';

type TPanelLinkProps = Omit<ComponentProps<typeof Link>, 'to'> & { href: string };

/** Link para usar dentro de las pantallas del panel con rutas /panel/…. */
export const PanelLink = ({ href, ...props }: TPanelLinkProps) => {
  const { to } = usePanelRoute();
  return <Link to={to(href)} {...props} />;
};
