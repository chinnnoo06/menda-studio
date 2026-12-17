import { useSearchParams } from 'react-router';
import { getAdminAccount, readAccountExample } from '@/utils/data/admin/account';
import { LOADING_EXAMPLE } from '@/utils/data/panel/examples';
import { AdminAccount } from '@/components/dashboard/admin/account/AdminAccount';
import { FormSkeleton } from '@/components/dashboard/skeletons/FormSkeleton';
import { ScreenSkeleton } from '@/components/dashboard/skeletons/ScreenSkeleton';

export const AdminAccountPage = () => {
  const [params] = useSearchParams();
  const example = readAccountExample(params.get('ejemplo'));
  // Aquí irá GET /auth/admin/me.
  return (
    <>
      <title>Mi cuenta | Admin de Menda</title>
      {params.get('ejemplo') === LOADING_EXAMPLE ? (
        <ScreenSkeleton>
          <FormSkeleton className="xl:col-span-6" fields={1} />
          <FormSkeleton className="xl:col-span-6" fields={3} />
        </ScreenSkeleton>
      ) : (
        <AdminAccount admin={getAdminAccount(example)} example={example} />
      )}
    </>
  );
};
