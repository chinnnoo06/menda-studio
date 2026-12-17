import { IconCheck } from '@/components/dashboard/icons/icons';
import { LinkButton } from '@/components/dashboard/ui/buttons/LinkButton';
import { AccessHeader } from './AccessHeader';
import { AccessIcon } from './AccessIcon';
import { WIDE_BUTTON } from './styles';

/** Cuenta creada: el backend ya mandó el correo para confirmarlo. */
export const AccountReady = ({ company, email }: { company: string; email: string }) => (
  <div>
    <AccessIcon>
      <IconCheck className="size-6 lg:size-6" />
    </AccessIcon>
    <AccessHeader title="Tu cuenta está lista">
      Te mandamos un correo{email ? ` a ${email}` : ''} para confirmar que es tuyo. Ya puedes entrar al panel de {company}.
    </AccessHeader>
    <LinkButton href="/iniciar-sesion" width="full" className={WIDE_BUTTON}>
      Entrar a tu panel
    </LinkButton>
  </div>
);
