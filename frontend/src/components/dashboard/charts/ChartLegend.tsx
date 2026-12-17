import { cn } from '@/utils/cn';

/** Leyenda de una gráfica de dos series: la principal y la suave. */
export const ChartLegend = ({ items }: { items: { label: string; soft?: boolean }[] }) => (
  <ul className="flex flex-wrap items-center gap-4">
    {items.map((i) => (
      <li key={i.label} className="flex items-center gap-2 text-sm text-charcoal dark:text-line-strong lg:text-sm">
        <span className={cn('size-2.5 rounded-full', i.soft ? 'bg-line-strong dark:bg-steel-dark' : 'bg-brand-secondary dark:bg-line')} aria-hidden="true" />
        {i.label}
      </li>
    ))}
  </ul>
);
