import type { TAccountType } from '@/types/auth';
import { FORGOT_OK } from '@/utils/data/access/recover';
import { IconCheck } from '@/components/dashboard/icons/icons';
import { LinkButton } from '@/components/dashboard/ui/buttons/LinkButton';
import { AccessHeader } from './AccessHeader';
import { AccessIcon } from './AccessIcon';
import { LOGIN_PATH } from './paths';
import { WIDE_BUTTON } from './styles';

/** Olvidé mi contraseña, ya enviado: el mismo mensaje exista o no el correo. */
export const ForgotSent = ({ account, email }: { account: TAccountType; email: string }) => (
  <div>
    <AccessIcon>
      <IconCheck className="size-6 lg:size-6" />
    </AccessIcon>
    <AccessHeader title="Revisa tu correo">
      {FORGOT_OK.message}
      {email ? ` a ${email}` : ''}. Ábrelo para crear una contraseña nueva. Si no llega en unos minutos, busca en tu correo no deseado.
    </AccessHeader>
    <LinkButton href={LOGIN_PATH[account]} variant="secondary" width="full" className={WIDE_BUTTON}>
      Volver a iniciar sesión
    </LinkButton>
  </div>
);
