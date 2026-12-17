import { ChartSkeleton } from '@/components/dashboard/skeletons/ChartSkeleton';
import { ContactsSkeleton as ContactsCardSkeleton } from '@/components/dashboard/skeletons/ContactsSkeleton';
import { RowsSkeleton } from '@/components/dashboard/skeletons/RowsSkeleton';
import { ScreenSkeleton } from '@/components/dashboard/skeletons/ScreenSkeleton';

/** Contactos mientras carga. */
export const ContactsScreenSkeleton = () => (
  <ScreenSkeleton>
    <ContactsCardSkeleton withBars={false} />
    <ChartSkeleton />
    <RowsSkeleton className="xl:col-span-7" rows={3} />
    <RowsSkeleton className="xl:col-span-5" rows={4} />
  </ScreenSkeleton>
);
