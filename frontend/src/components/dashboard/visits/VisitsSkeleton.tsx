import { ChartSkeleton } from '@/components/dashboard/skeletons/ChartSkeleton';
import { RowsSkeleton } from '@/components/dashboard/skeletons/RowsSkeleton';
import { ScreenSkeleton } from '@/components/dashboard/skeletons/ScreenSkeleton';
import { StatsSkeleton } from '@/components/dashboard/skeletons/StatsSkeleton';

/** Visitas mientras carga. */
export const VisitsSkeleton = () => (
  <ScreenSkeleton>
    <StatsSkeleton />
    <ChartSkeleton />
    <RowsSkeleton className="xl:col-span-7" rows={5} />
    <ChartSkeleton className="xl:col-span-5" height="h-48" />
    <RowsSkeleton className="xl:col-span-5" rows={8} />
    <RowsSkeleton className="xl:col-span-7" rows={8} />
  </ScreenSkeleton>
);
