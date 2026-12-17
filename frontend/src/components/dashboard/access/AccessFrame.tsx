import type { CSSProperties, ReactNode } from 'react';
import { DarkModeButton } from '@/components/dashboard/layout/DarkModeButton';
import { AccessBrandPanel } from './AccessBrandPanel';
import { LegalFooter } from './LegalFooter';
import { MendaLogo } from './MendaLogo';

type TAccessFrameProps = {
  children: ReactNode;
  /** Logo de arriba a la izquierda; por defecto, el de Menda. */
  logo?: ReactNode;
  /** Variables de la marca de una empresa (--brand-*), para pantallas que ya saben de quién son. */
  style?: CSSProperties;
};

/**
 * Marco de las pantallas de acceso: a la izquierda, arriba el logo y el botón de tema, en medio el
 * formulario y abajo el texto legal; a la derecha (solo en computadora) el panel de marca.
 */
export const AccessFrame = ({ children, logo, style }: TAccessFrameProps) => (
  <div className="relative z-1 bg-surface dark:bg-night" style={style}>
    <div className="grid min-h-dvh lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)]">
      <div className="flex min-h-dvh flex-col px-5 py-5 sm:px-10 xl:px-15">
        <header className="flex items-center justify-between gap-4">
          <div className="min-w-0">{logo ?? <MendaLogo className="h-8" />}</div>
          <DarkModeButton />
        </header>
        <main className="mx-auto flex w-full max-w-100 flex-1 flex-col justify-center py-10">{children}</main>
        <LegalFooter />
      </div>
      {/* El panel de marca se queda fijo: solo el formulario se desplaza cuando no cabe en la pantalla. */}
      <AccessBrandPanel />
    </div>
  </div>
);
