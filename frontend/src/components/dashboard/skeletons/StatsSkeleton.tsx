import { StatSkeleton } from './StatSkeleton';

/** Fila de cifras (Google, Visitas). */
export const StatsSkeleton = ({ count = 4 }: { count?: number }) => (
  <div className="col-span-12 grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 xl:grid-cols-4">
    {Array.from({ length: count }, (_, i) => (
      <StatSkeleton key={i} className="col-span-1" />
    ))}
  </div>
);
