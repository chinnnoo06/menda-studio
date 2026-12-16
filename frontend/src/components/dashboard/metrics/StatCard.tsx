import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';
import type { TIcon } from '@/components/dashboard/icons/icons';
import { SectionTitle } from '@/components/dashboard/ui/SectionTitle';

type TStatCardProps = {
  label: string;
  value: string;
  comparison?: ReactNode;
  /** "Qué significa": siempre visible. */
  meaning: string;
  Icon: TIcon;
  className?: string;
};

/** Tarjeta de una cifra con su comparación y "qué significa". */
export const StatCard = ({ label, value, comparison, meaning, Icon, className }: TStatCardProps) => (
  <section className={cn('flex flex-col rounded-2xl border border-line bg-surface p-5 md:p-6 dark:border-ink dark:bg-surface/3', className)}>
    <span className="flex size-12 items-center justify-center rounded-xl bg-brand-accent/12 text-brand-primary dark:bg-ink dark:text-surface/90">
      <Icon className="size-6 lg:size-6" />
    </span>
    <SectionTitle as="h2" size="stat" className="mt-5">
      {label}
    </SectionTitle>
    <p className="mt-2 text-title-sm font-bold text-ink dark:text-surface/90 lg:text-title-sm">{value}</p>
    {comparison}
    <p className="mt-3 text-sm text-steel-dark dark:text-haze lg:text-sm">{meaning}</p>
  </section>
);
