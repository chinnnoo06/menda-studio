import { cn } from '@/utils/cn';

/** La regla corta del manual: 58 × 4 px en el acento, 14 px arriba del título. Una por pantalla. */
export const AccentRule = ({ className }: { className?: string }) => (
  <span aria-hidden="true" className={cn('mb-3.5 block h-1 w-14.5 rounded-full bg-brand-accent', className)} />
);
