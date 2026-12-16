import type { TAccountType } from '@/types/auth';
import { IconCheck } from '@/components/dashboard/icons/icons';
import { LinkButton } from '@/components/dashboard/ui/buttons/LinkButton';
import { AccessHeader } from './AccessHeader';
import { AccessIcon } from './AccessIcon';
import { LOGIN_PATH } from './paths';
import { WIDE_BUTTON } from './styles';

/** La contraseña cambió: el backend cerró las demás sesiones. */
export const PasswordChanged = ({ account }: { account: TAccountType }) => (
  <div>
    <AccessIcon>
      <IconCheck className="size-6 lg:size-6" />
    </AccessIcon>
    <AccessHeader title="Listo, tu contraseña cambió">Por seguridad cerramos tu sesión en los demás dispositivos. Entra con tu contraseña nueva.</AccessHeader>
    <LinkButton href={LOGIN_PATH[account]} width="full" className={WIDE_BUTTON}>
      Iniciar sesión
    </LinkButton>
  </div>
);
