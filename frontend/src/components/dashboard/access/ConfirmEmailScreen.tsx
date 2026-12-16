import { useEffect, useState, type ReactNode } from 'react';
import type { TAccountType } from '@/types/auth';
import { CONFIRM_ERROR, type TConfirmExample } from '@/utils/data/access/confirmEmail';
import { IconMail } from '@/components/dashboard/icons/icons';
import { ActionButton } from '@/components/dashboard/ui/buttons/ActionButton';
import { AccessFrame } from './AccessFrame';
import { AccessHeader } from './AccessHeader';
import { AccessIcon } from './AccessIcon';
import { AccessNotice } from './AccessNotice';
import { EmailConfirmed, type TConfirmationType } from './EmailConfirmed';
import { InvalidLink } from './InvalidLink';
import { ACCOUNT_LINK } from './paths';
import { RequestNewLink } from './RequestNewLink';
import { WIDE_BUTTON } from './styles';

type TConfirmEmailScreenProps = { account: TAccountType; type: TConfirmationType; token: string | null; example: TConfirmExample | null };

/**
 * Lo que se ve al abrir un enlace que confirma un correo. El enlace se confirma solo al abrirlo:
 *   · verify: el cliente confirma su correo después de crear su cuenta (POST /auth/owner/verify-email).
 *   · change: el cliente o el admin confirma su correo nuevo (POST /auth/{owner|admin}/confirm-email-change).
 */
export const ConfirmEmailScreen = ({ account, type, token, example }: TConfirmEmailScreenProps) => {
  const noLink = !token || example === 'enlace-no-sirve';
  const [status, setStatus] = useState<'confirming' | 'done' | 'error'>('confirming');

  useEffect(() => {
    if (noLink || example === 'confirmando') return;
    // Aquí irá POST /auth/owner/verify-email o /auth/{owner|admin}/confirm-email-change { token }.
    const t = window.setTimeout(() => setStatus(example === 'error' ? 'error' : 'done'), 900);
    return () => window.clearTimeout(t);
  }, [noLink, example]);

  let content: ReactNode;
  if (noLink) {
    content =
      type === 'verify' ? (
        <RequestNewLink />
      ) : (
        <InvalidLink title="Este enlace ya no sirve" action={ACCOUNT_LINK[account]}>
          Puede que haya vencido, que ya lo hayas usado o que pidieras otro cambio después. Pide el cambio otra vez y usa el último enlace que te llegue. Mientras, sigues entrando con tu correo de siempre.
        </InvalidLink>
      );
  } else if (status === 'done') content = <EmailConfirmed account={account} type={type} />;
  else if (status === 'error')
    content = (
      <div>
        <AccessHeader title="No pudimos confirmar tu correo" />
        <AccessNotice>{CONFIRM_ERROR}</AccessNotice>
        <ActionButton variant="secondary" width="full" onClick={() => window.location.reload()} className={WIDE_BUTTON}>
          Volver a intentar
        </ActionButton>
      </div>
    );
  else
    content = (
      <div aria-busy="true">
        <AccessIcon>
          <IconMail className="size-6 animate-pulse lg:size-6" />
        </AccessIcon>
        <AccessHeader title="Confirmando tu correo…">Esto tarda unos segundos. No cierres esta página.</AccessHeader>
      </div>
    );

  return <AccessFrame>{content}</AccessFrame>;
};
