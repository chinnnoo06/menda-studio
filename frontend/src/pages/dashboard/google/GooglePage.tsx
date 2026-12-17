import { getGoogle } from '@/utils/data/panel/google';
import { usePanelExample } from '@/utils/data/panel/useExample';
import { Google } from '@/components/dashboard/google/Google';
import { GoogleSkeleton } from '@/components/dashboard/google/GoogleSkeleton';

export const GooglePage = () => {
  const { period, example, loading } = usePanelExample();
  return (
    <>
      <title>En Google | Menda Panel</title>
      {loading ? <GoogleSkeleton /> : <Google data={getGoogle(period, example)} />}
    </>
  );
};
