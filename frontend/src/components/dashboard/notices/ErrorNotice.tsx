import type { ReactNode } from 'react';
import { IconAlert } from '@/components/dashboard/icons/icons';

/** Error al guardar o al mandar un formulario: en gris oscuro, nunca en rojo. */
export const ErrorNotice = ({ children }: { children: ReactNode }) => (
  <p role="alert" className="flex items-start gap-2.5 rounded-xl border border-line-strong bg-mist px-3.5 py-3 text-sm text-ink dark:border-charcoal dark:bg-surface/3 dark:text-surface/90 lg:text-sm">
    <IconAlert className="mt-px size-5 lg:size-5 shrink-0" />
    {children}
  </p>
);
