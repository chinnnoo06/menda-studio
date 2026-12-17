import { cn } from '@/utils/cn';

/** Bloque gris que late. Con movimiento reducido se queda quieto. */
export const Bone = ({ className, onBrand }: { className?: string; onBrand?: boolean }) => (
  <span aria-hidden="true" className={cn('block rounded-md motion-safe:animate-pulse', onBrand ? 'bg-brand-primary-contrast/15' : 'bg-cloud dark:bg-surface/5', className)} />
);
