import type { ReactNode } from 'react';

// Todo título del dashboard usa este componente: h1 = título de la página, h2 = título de una sección o card.
// Plantilla base: el diseño final se define aquí, en un solo lugar. Sin animaciones (el dashboard no las usa).
// Los títulos son lo único que puede tener más de dos tamaños por breakpoint.

type TSectionTitleProps = {
  children: ReactNode;
  as?: 'h1' | 'h2';
  size?: 'page' | 'section';
  className?: string;
};

const SIZE = {
  page: 'text-2xl md:text-[1.75rem] lg:text-[2rem]',
  section: 'text-lg lg:text-xl',
} as const;

export const SectionTitle = ({ children, as: Heading = 'h1', size = 'page', className = '' }: TSectionTitleProps) => (
  <Heading className={`${SIZE[size]} font-semibold leading-tight text-ink ${className}`}>
    {children}
  </Heading>
);
