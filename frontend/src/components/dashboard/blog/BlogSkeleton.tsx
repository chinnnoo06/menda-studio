import { ChartSkeleton } from '@/components/dashboard/skeletons/ChartSkeleton';
import { RowsSkeleton } from '@/components/dashboard/skeletons/RowsSkeleton';
import { ScreenSkeleton } from '@/components/dashboard/skeletons/ScreenSkeleton';
import { StatSkeleton } from '@/components/dashboard/skeletons/StatSkeleton';

/** Blog mientras carga. */
export const BlogSkeleton = () => (
  <ScreenSkeleton>
    <div className="col-span-12 grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 xl:col-span-4 xl:grid-cols-1">
      <StatSkeleton className="col-span-1" />
      <StatSkeleton className="col-span-1" />
    </div>
    <ChartSkeleton className="xl:col-span-8" />
    <RowsSkeleton className="xl:col-span-7" rows={6} />
    <RowsSkeleton className="xl:col-span-5" rows={4} />
  </ScreenSkeleton>
);
