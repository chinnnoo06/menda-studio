import { RowsSkeleton } from '@/components/dashboard/skeletons/RowsSkeleton';
import { ScreenSkeleton } from '@/components/dashboard/skeletons/ScreenSkeleton';
import { StripSkeleton } from '@/components/dashboard/skeletons/StripSkeleton';

/** Conexiones mientras carga. */
export const ConnectionsSkeleton = () => (
  <ScreenSkeleton>
    <RowsSkeleton rows={3} />
    <StripSkeleton />
  </ScreenSkeleton>
);
