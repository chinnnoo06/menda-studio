import { useSearchParams } from 'react-router';
import type { TAccountType } from '@/types/auth';
import { readConfirmExample } from '@/utils/data/access/confirmEmail';
import { ConfirmEmailScreen } from '@/components/dashboard/access/ConfirmEmailScreen';
import type { TConfirmationType } from '@/components/dashboard/access/EmailConfirmed';

type TConfirmEmailPageProps = { account: TAccountType; type: TConfirmationType };

const title = ({ account, type }: TConfirmEmailPageProps) =>
  `${type === 'verify' ? 'Confirma tu correo' : 'Confirma tu correo nuevo'} | ${account === 'admin' ? 'Admin de Menda' : 'Menda Panel'}`;

/** /verificar-correo, /confirmar-correo y /admin/confirmar-correo. */
export const ConfirmEmailPage = (props: TConfirmEmailPageProps) => {
  const [params] = useSearchParams();
  const token = params.get('token');
  const example = params.get('ejemplo');
  return (
    <>
      <title>{title(props)}</title>
      {/* key: cada enlace (y cada ejemplo) empieza su propia confirmación. */}
      <ConfirmEmailScreen key={`${token}-${example}`} {...props} token={token} example={readConfirmExample(example)} />
    </>
  );
};
