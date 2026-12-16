import type { ReactNode } from 'react';

/** Cuadro con el icono de estado arriba del título (enlace que no sirve, listo, en pausa…). */
export const AccessIcon = ({ children }: { children: ReactNode }) => (
  <span className="mb-5 flex size-12 items-center justify-center rounded-xl bg-cloud text-ink dark:bg-ink dark:text-surface/90">{children}</span>
);
