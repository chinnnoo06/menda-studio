import { useSearchParams } from 'react-router';
import { COMPANIES } from '@/utils/data/admin/companies';
import { getInvitations, readInvitationFilter, readInvitationsExample } from '@/utils/data/admin/invitations';
import { LOADING_EXAMPLE } from '@/utils/data/panel/examples';
import { InvitationsList } from '@/components/dashboard/admin/invitations/InvitationsList';
import { RowsSkeleton } from '@/components/dashboard/skeletons/RowsSkeleton';
import { ScreenSkeleton } from '@/components/dashboard/skeletons/ScreenSkeleton';

const COMPANY_NAMES = Object.fromEntries(COMPANIES.map((c) => [c.id, c.name]));

export const InvitationsPage = () => {
  const [params] = useSearchParams();
  const filter = readInvitationFilter(params.get('estado'));
  const example = readInvitationsExample(params.get('ejemplo'));
  // Aquí irá GET /admin/invitations, con ?status= cuando el filtro no es "todas".
  return (
    <>
      <title>Invitaciones | Admin de Menda</title>
      {params.get('ejemplo') === LOADING_EXAMPLE ? (
        <ScreenSkeleton>
          <RowsSkeleton rows={5} />
        </ScreenSkeleton>
      ) : (
        <InvitationsList key={filter} data={getInvitations(filter, example)} filter={filter} error={example === 'error'} companyNames={COMPANY_NAMES} />
      )}
    </>
  );
};
