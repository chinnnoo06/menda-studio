import { useSearchParams } from 'react-router';
import { exampleProfile, readProfileExample } from '@/utils/data/panel/profile';
import { LOADING_EXAMPLE } from '@/utils/data/panel/examples';
import { Profile } from '@/components/dashboard/profile/Profile';
import { ProfileSkeleton } from '@/components/dashboard/profile/ProfileSkeleton';

export const ProfilePage = () => {
  const value = useSearchParams()[0].get('ejemplo');
  const example = readProfileExample(value);
  return (
    <>
      <title>Perfil | Menda Panel</title>
      {/* Aquí irá GET /owner. La key reinicia los formularios al cambiar de ejemplo. */}
      {value === LOADING_EXAMPLE ? <ProfileSkeleton /> : <Profile key={example ?? 'normal'} owner={exampleProfile(example)} example={example} />}
    </>
  );
};
