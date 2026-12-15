import type { ReactNode } from 'react';

// Todo título de la landing (h1 y h2) usa este componente: mismo estilo base, distinto tamaño.
// Plantilla base: el diseño final (peso, interlineado, acentos, animación) se define aquí, en un solo lugar.
// Los títulos son lo único que puede tener más de dos tamaños por breakpoint.

type TSectionTitleProps = {
  children: ReactNode;
  as?: 'h1' | 'h2';
  size?: 'hero' | 'section';
  tone?: 'dark' | 'light';
  align?: 'left' | 'center';
  className?: string;
};

const SIZE = {
  hero: 'text-[2.5rem] sm:text-[2.75rem] md:text-[3.5rem] lg:text-[4.5rem] xl:text-[5rem]',
  section: 'text-[2rem] sm:text-[2.25rem] md:text-[3rem] lg:text-[4rem]',
} as const;

const TONE = {
  dark: 'text-ink',
  light: 'text-surface',
} as const;

const ALIGN = {
  left: 'text-left',
  center: 'text-center',
} as const;

export const SectionTitle = ({
  children,
  as: Heading = 'h2',
  size = 'section',
  tone = 'dark',
  align = 'left',
  className = '',
}: TSectionTitleProps) => (
  <Heading className={`${SIZE[size]} ${TONE[tone]} ${ALIGN[align]} font-bold leading-[1.2] ${className}`}>
    {children}
  </Heading>
);
