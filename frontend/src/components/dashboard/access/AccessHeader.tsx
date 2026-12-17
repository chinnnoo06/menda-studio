import type { ReactNode } from 'react';
import { SectionTitle } from '@/components/dashboard/ui/SectionTitle';

/** Título y bajada de cada pantalla de acceso. */
export const AccessHeader = ({ title, children }: { title: string; children?: ReactNode }) => (
  <div className="mb-10">
    <SectionTitle className="text-3xl font-bold tracking-tight lg:text-3xl">{title}</SectionTitle>
    {children && <p className="mt-2.5 text-sm leading-relaxed text-steel dark:text-haze lg:text-sm">{children}</p>}
  </div>
);
