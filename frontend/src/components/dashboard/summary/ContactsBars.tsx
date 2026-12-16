import { cn } from '@/utils/cn';
import type { TSeriesPoint } from '@/types/analytics';

/** Barras del periodo. La última (el tramo actual) va en el color de acento; el resto, tenue. */
export const ContactsBars = ({ series }: { series: TSeriesPoint[] }) => {
  const max = Math.max(...series.map((p) => p.value), 1);
  return (
    <figure className="w-full lg:w-96" aria-label="Contactos en el tiempo">
      <div className="flex h-32 items-end gap-1.5 sm:gap-2" role="img" aria-label={series.map((p) => `${p.label}: ${p.value}`).join(', ')}>
        {series.map((p, i) => {
          const current = i === series.length - 1;
          return (
            <div key={p.label} className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-1.5">
              <span className={cn('text-xs lg:text-xs', current ? 'font-semibold text-brand-primary-contrast' : 'text-brand-primary-contrast/60')}>{p.value}</span>
              <span className={cn('w-full max-w-9 rounded-t-lg', current ? 'bg-brand-accent' : 'bg-brand-primary-contrast/25')} style={{ height: `${Math.max((p.value / max) * 100, 4)}%` }} />
            </div>
          );
        })}
      </div>
      <figcaption className="mt-2 flex gap-1.5 sm:gap-2">
        {series.map((p) => (
          <span key={p.label} className="min-w-0 flex-1 truncate text-center text-xs text-brand-primary-contrast/60 lg:text-xs">
            {p.label}
          </span>
        ))}
      </figcaption>
    </figure>
  );
};
