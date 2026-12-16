import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

type TNoticeProps = {
  icon: ReactNode;
  children: ReactNode;
  /** Sobre el color principal (la tarjeta de contactos). */
  onBrand?: boolean;
  className?: string;
};

/** Aviso dentro de una tarjeta (sección 2 de la especificación). No son rutas. */
export const Notice = ({ icon, children, onBrand, className }: TNoticeProps) => (
  <p
    className={cn(
      'flex items-start gap-2.5 rounded-xl px-3.5 py-3 text-sm lg:text-sm',
      onBrand ? 'bg-brand-primary-contrast/10 text-brand-primary-contrast' : 'bg-mist text-charcoal dark:bg-surface/3 dark:text-haze',
      className,
    )}
  >
    <span className="mt-px shrink-0 [&>svg]:size-5">{icon}</span>
    <span>{children}</span>
  </p>
);
