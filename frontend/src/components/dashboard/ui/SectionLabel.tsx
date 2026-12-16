import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

// Etiqueta o subtítulo corto del dashboard (p. ej. el encabezado de un grupo del menú).
// El diseño final se define aquí, en un solo lugar.

type TSectionLabelProps = {
  children: ReactNode;
  /** onBrand: sobre el color principal de la empresa (menú lateral). */
  variant?: 'default' | 'onBrand';
  className?: string;
};

const COLOR = {
  default: 'text-steel dark:text-haze',
  onBrand: 'text-brand-primary-contrast/55 dark:text-haze',
} as const;

export const SectionLabel = ({ children, variant = 'default', className }: TSectionLabelProps) => (
  <span className={cn('text-xs lg:text-xs leading-5 uppercase', COLOR[variant], className)}>{children}</span>
);
