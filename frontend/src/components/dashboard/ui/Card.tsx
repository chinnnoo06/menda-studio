import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';
import { SectionTitle } from './SectionTitle';

type TCardProps = {
  title: string;
  /** "Qué significa": siempre visible, debajo del título. */
  meaning?: string;
  actions?: ReactNode;
  className?: string;
  children: ReactNode;
};

/** Tarjeta con título y "qué significa". */
export const Card = ({ title, meaning, actions, className, children }: TCardProps) => (
  <section className={cn('col-span-12 rounded-2xl border border-line bg-surface px-4 pt-4 pb-4 sm:px-6 sm:pt-6 sm:pb-5 dark:border-ink dark:bg-surface/3', className)}>
    <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
      <div>
        <SectionTitle as="h2" size="section">
          {title}
        </SectionTitle>
        {meaning && <p className="mt-1 max-w-xl text-sm text-steel-dark dark:text-haze lg:text-sm">{meaning}</p>}
      </div>
      {actions}
    </div>
    {children}
  </section>
);
