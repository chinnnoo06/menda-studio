import type { TAccountType } from '@/types/auth';
import { CHANGE_OK, VERIFY_OK } from '@/utils/data/access/confirmEmail';
import { IconCheck } from '@/components/dashboard/icons/icons';
import { LinkButton } from '@/components/dashboard/ui/buttons/LinkButton';
import { AccessHeader } from './AccessHeader';
import { AccessIcon } from './AccessIcon';
import { HOME_LINK } from './paths';
import { WIDE_BUTTON } from './styles';

export type TConfirmationType = 'verify' | 'change';

/** El enlace confirmó el correo: verificado al crear la cuenta o cambiado desde el perfil. */
export const EmailConfirmed = ({ account, type }: { account: TAccountType; type: TConfirmationType }) => (
  <div>
    <AccessIcon>
      <IconCheck className="size-6 lg:size-6" />
    </AccessIcon>
    {type === 'verify' ? (
      <AccessHeader title="Listo, confirmaste tu correo">{VERIFY_OK.message}. Ya puedes ver cómo le va a tu sitio.</AccessHeader>
    ) : (
      <AccessHeader title="Listo, tu correo cambió">{CHANGE_OK.message}. Desde ahora entras con tu correo nuevo y ahí te llegan los avisos.</AccessHeader>
    )}
    <LinkButton href={HOME_LINK[account].href} width="full" className={WIDE_BUTTON}>
      {HOME_LINK[account].text}
    </LinkButton>
  </div>
);
