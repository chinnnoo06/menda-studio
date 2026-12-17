import { useSearchParams } from 'react-router';
import type { TAccountType } from '@/types/auth';
import { readResetExample } from '@/utils/data/access/recover';
import { ResetPasswordScreen } from '@/components/dashboard/access/ResetPasswordScreen';

const TITLE: Record<TAccountType, string> = { owner: 'Restablecer contraseña | Menda Panel', admin: 'Restablecer contraseña | Admin de Menda' };

export const ResetPasswordPage = ({ account }: { account: TAccountType }) => {
  const [params] = useSearchParams();
  return (
    <>
      <title>{TITLE[account]}</title>
      <ResetPasswordScreen account={account} token={params.get('token')} example={readResetExample(params.get('ejemplo'))} />
    </>
  );
};
