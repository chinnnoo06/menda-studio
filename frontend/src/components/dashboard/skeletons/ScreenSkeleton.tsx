import type { ReactNode } from 'react';
import { Bone } from './Bone';

// Esqueletos de carga (sección 2 de la especificación): la forma de cada tarjeta mientras llegan
// sus datos, nunca un spinner a pantalla completa.

/** Marco de la pantalla: título, subtítulo y la rejilla de 12 columnas. */
export const ScreenSkeleton = ({ children }: { children: ReactNode }) => (
  <div className="mx-auto max-w-(--breakpoint-2xl) p-4 pb-24 md:p-6 md:pb-6" role="status" aria-live="polite">
    <span className="sr-only">Cargando…</span>
    <div className="mb-6">
      <Bone className="h-7 w-40" />
      <Bone className="mt-2 h-4 w-72 max-w-full" />
    </div>
    <div className="grid grid-cols-12 gap-4 md:gap-6">{children}</div>
  </div>
);
