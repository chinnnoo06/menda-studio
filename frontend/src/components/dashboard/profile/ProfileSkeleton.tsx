import { FormSkeleton } from '@/components/dashboard/skeletons/FormSkeleton';
import { ScreenSkeleton } from '@/components/dashboard/skeletons/ScreenSkeleton';

/** Perfil mientras carga. */
export const ProfileSkeleton = () => (
  <ScreenSkeleton>
    <FormSkeleton className="xl:col-span-6" fields={2} />
    <FormSkeleton className="xl:col-span-6" fields={2} />
    <FormSkeleton className="xl:col-span-6" fields={3} />
  </ScreenSkeleton>
);
