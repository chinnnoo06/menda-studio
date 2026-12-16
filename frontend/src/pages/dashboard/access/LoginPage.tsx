import { useSearchParams } from 'react-router';
import type { TAccountType } from '@/types/auth';
import { readLoginExample } from '@/utils/data/access/login';
import { AccessFrame } from '@/components/dashboard/access/AccessFrame';
import { LoginForm } from '@/components/dashboard/access/LoginForm';

const TITLE: Record<TAccountType, string> = { owner: 'Iniciar sesión | Menda Panel', admin: 'Iniciar sesión | Admin de Menda' };

/** /iniciar-sesion y /admin/iniciar-sesion (sin enlace desde el del cliente). */
export const LoginPage = ({ account }: { account: TAccountType }) => {
  const example = readLoginExample(useSearchParams()[0].get('ejemplo'));
  return (
    <AccessFrame>
      <title>{TITLE[account]}</title>
      {/* key: al cambiar de ejemplo, el formulario vuelve a empezar con su mensaje. */}
      <LoginForm key={example ?? 'normal'} account={account} example={example} />
    </AccessFrame>
  );
};
