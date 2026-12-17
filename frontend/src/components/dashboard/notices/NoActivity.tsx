import { cn } from '@/utils/cn';

/** Sin actividad en el periodo elegido. */
export const NoActivity = ({ onBrand, className }: { onBrand?: boolean; className?: string }) => (
  <p className={cn('text-sm lg:text-sm', onBrand ? 'text-brand-primary-contrast/75' : 'text-steel dark:text-haze', className)}>No hubo actividad en este periodo.</p>
);
