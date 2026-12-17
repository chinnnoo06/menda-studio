import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

// Todo título del dashboard usa este componente: h1 = título de la página, h2 = título de una sección o card.
// El diseño final se define aquí, en un solo lugar. Sin animaciones (el dashboard no las usa).
// Los títulos son lo único que puede tener más de dos tamaños por breakpoint.

type TSectionTitleProps = {
  children: ReactNode;
  as?: 'h1' | 'h2' | 'h3';
  /** page: título de la pantalla · section: título de una card · question: la pregunta de una tarjeta del resumen · stat: nombre de una cifra en su tarjeta. */
  size?: 'page' | 'section' | 'question' | 'stat';
  id?: string;
  className?: string;
};

const SIZE = {
  page: 'text-xl lg:text-xl font-semibold text-ink dark:text-surface/90',
  section: 'text-lg lg:text-lg font-semibold text-ink dark:text-surface/90',
  question: 'text-sm lg:text-sm font-medium text-ink dark:text-surface/90',
  stat: 'text-sm lg:text-sm font-normal text-steel dark:text-haze',
} as const;

export const SectionTitle = ({ children, as: Heading = 'h1', size = 'page', id, className }: TSectionTitleProps) => (
  <Heading id={id} className={cn(SIZE[size], className)}>
    {children}
  </Heading>
);
