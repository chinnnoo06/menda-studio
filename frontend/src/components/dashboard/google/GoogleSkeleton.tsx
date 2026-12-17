import { ChartSkeleton } from '@/components/dashboard/skeletons/ChartSkeleton';
import { RowsSkeleton } from '@/components/dashboard/skeletons/RowsSkeleton';
import { ScreenSkeleton } from '@/components/dashboard/skeletons/ScreenSkeleton';
import { StatsSkeleton } from '@/components/dashboard/skeletons/StatsSkeleton';

/** En Google mientras carga. */
export const GoogleSkeleton = () => (
  <ScreenSkeleton>
    <StatsSkeleton />
    <ChartSkeleton />
    <RowsSkeleton className="2xl:col-span-7" rows={8} />
    <RowsSkeleton className="2xl:col-span-5" rows={8} />
  </ScreenSkeleton>
);
