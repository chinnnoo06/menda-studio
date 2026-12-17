import { cn } from '@/utils/cn';
import type { TChange } from '@/utils/format';

type TComparisonProps = {
  change: TChange | null;
  /** "contra los 30 días anteriores". null: el periodo no tiene comparación. Una cadena vacía muestra solo la etiqueta. */
  against: string | null;
  /** Para cifras donde bajar es bueno, como la posición media. */
  betterIfDown?: boolean;
  onBrand?: boolean;
  className?: string;
};

const ChangeArrow = ({ up }: { up: boolean }) => (
  <svg className={cn('size-3.5 fill-current', !up && 'rotate-180')} width="13" height="12" viewBox="0 0 13 12" fill="none" aria-hidden="true">
    <path fillRule="evenodd" clipRule="evenodd" d="M6.065 1.624a.748.748 0 01.558-.25h.001c.192 0 .384.073.531.22l3 2.998a.75.75 0 11-1.06 1.06l-1.722-1.72v6.193a.75.75 0 01-1.5 0v-6.19L4.155 5.654a.75.75 0 01-1.06-1.061l2.97-2.968z" fill="currentColor" />
  </svg>
);

/** Comparación contra el periodo anterior: verde si mejora, gris si empeora (nunca rojo). */
export const Comparison = ({ change, against, betterIfDown = false, onBrand = false, className }: TComparisonProps) => {
  if (!change || against === null) return null;
  const improves = change.direction !== 'same' && (change.direction === 'up') !== betterIfDown;
  const chip = onBrand
    ? 'bg-brand-primary-contrast/12 text-brand-primary-contrast'
    : improves
      ? 'bg-success-50 text-success-600 [text-shadow:0_4px_4px_var(--color-success-200)] dark:bg-success-500/15 dark:text-success-500 dark:[text-shadow:none]'
      : 'bg-cloud text-steel-dark dark:bg-surface/5 dark:text-haze';
  return (
    <p className={cn('flex flex-wrap items-center gap-x-2 gap-y-1', className)}>
      <span className={cn('inline-flex h-6 w-fit shrink-0 items-center justify-center gap-1 rounded-lg px-2.5 py-0.5 text-sm font-medium whitespace-nowrap select-none lg:text-sm', chip)}>
        {change.direction !== 'same' && <ChangeArrow up={change.direction === 'up'} />}
        <span>{change.text}</span>
        <span className="sr-only">{change.direction === 'up' ? 'más' : change.direction === 'down' ? 'menos' : 'igual'}</span>
      </span>
      {against && <span className={cn('text-xs lg:text-xs', onBrand ? 'text-brand-primary-contrast/75' : 'text-steel dark:text-haze')}>{against}</span>}
    </p>
  );
};
