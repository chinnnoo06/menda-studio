import type { TAccountType } from '@/types/auth';
import type { TResetExample } from '@/utils/data/access/recover';
import { AccessFrame } from './AccessFrame';
import { InvalidLink } from './InvalidLink';
import { FORGOT_PATH } from './paths';
import { ResetPasswordForm } from './ResetPasswordForm';

type TResetPasswordScreenProps = { account: TAccountType; token: string | null; example: TResetExample | null };

/** Restablecer contraseña completa (enlace que ya no sirve o formulario), del cliente o del admin. */
export const ResetPasswordScreen = ({ account, token, example }: TResetPasswordScreenProps) => (
  <AccessFrame>
    {/* Aquí irá POST /auth/{owner|admin}/reset-password/check con el token, antes de mostrar el formulario. */}
    {!token || example === 'enlace-no-sirve' ? (
      <InvalidLink title="Este enlace ya no sirve" action={{ href: FORGOT_PATH[account], text: 'Pedir un enlace nuevo' }}>
        Puede que haya vencido, que ya lo hayas usado o que pidieras uno más nuevo. Pide otro y usa el último que te llegue.
      </InvalidLink>
    ) : (
      <ResetPasswordForm key={example ?? 'normal'} account={account} ready={example === 'lista'} />
    )}
  </AccessFrame>
);
