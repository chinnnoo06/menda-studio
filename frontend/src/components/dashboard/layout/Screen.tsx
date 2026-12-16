import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';
import { AccentRule } from '@/components/dashboard/ui/AccentRule';
import { SectionTitle } from '@/components/dashboard/ui/SectionTitle';

type TScreenProps = {
  title: string;
  subtitle: string;
  /** Botones a la derecha del título (por ejemplo, el principal de la pantalla). */
  actions?: ReactNode;
  /** El admin no tiene la navegación inferior del celular: no necesita dejarle espacio. */
  withoutBottomNav?: boolean;
  children: ReactNode;
};

/** Marco de una pantalla del dashboard: regla de acento, título, subtítulo y rejilla de 12 columnas. */
export const Screen = ({ title, subtitle, actions, withoutBottomNav, children }: TScreenProps) => (
  <div className={cn('mx-auto max-w-(--breakpoint-2xl) p-4 md:p-6 md:pb-6', withoutBottomNav ? 'pb-6' : 'pb-24')}>
    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
      <div>
        <AccentRule />
        <SectionTitle>{title}</SectionTitle>
        <p className="mt-1 text-sm text-steel dark:text-haze lg:text-sm">{subtitle}</p>
      </div>
      {actions}
    </div>
    <div className="grid grid-cols-12 gap-4 md:gap-6">{children}</div>
  </div>
);
