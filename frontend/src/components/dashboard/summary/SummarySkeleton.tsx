import { ContactsSkeleton } from '@/components/dashboard/skeletons/ContactsSkeleton';
import { ScreenSkeleton } from '@/components/dashboard/skeletons/ScreenSkeleton';
import { StatSkeleton } from '@/components/dashboard/skeletons/StatSkeleton';
import { StripSkeleton } from '@/components/dashboard/skeletons/StripSkeleton';

/** Resumen mientras carga. */
export const SummarySkeleton = () => (
  <ScreenSkeleton>
    <ContactsSkeleton />
    <StatSkeleton className="md:col-span-4" />
    <StatSkeleton className="md:col-span-4" />
    <StatSkeleton className="md:col-span-4" />
    <StripSkeleton />
  </ScreenSkeleton>
);
