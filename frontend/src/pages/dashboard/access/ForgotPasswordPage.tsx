import { useSearchParams } from 'react-router';
import type { TAccountType } from '@/types/auth';
import { readForgotExample } from '@/utils/data/access/recover';
import { AccessFrame } from '@/components/dashboard/access/AccessFrame';
import { ForgotPasswordForm } from '@/components/dashboard/access/ForgotPasswordForm';

const TITLE: Record<TAccountType, string> = { owner: 'Olvidé mi contraseña | Menda Panel', admin: 'Olvidé mi contraseña | Admin de Menda' };

export const ForgotPasswordPage = ({ account }: { account: TAccountType }) => {
  const example = readForgotExample(useSearchParams()[0].get('ejemplo'));
  return (
    <AccessFrame>
      <title>{TITLE[account]}</title>
      <ForgotPasswordForm key={example ?? 'normal'} account={account} example={example} />
    </AccessFrame>
  );
};
