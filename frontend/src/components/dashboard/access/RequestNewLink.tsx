import { useId, useState } from 'react';
import { emailError } from '@/utils/validation';
import { RESEND_OK } from '@/utils/data/access/confirmEmail';
import { IconMail } from '@/components/dashboard/icons/icons';
import { ActionButton } from '@/components/dashboard/ui/buttons/ActionButton';
import { LinkButton } from '@/components/dashboard/ui/buttons/LinkButton';
import { Field } from '@/components/dashboard/ui/form/Field';
import { INPUT } from '@/components/dashboard/ui/form/styles';
import { AccessHeader } from './AccessHeader';
import { AccessIcon } from './AccessIcon';
import { WIDE_BUTTON } from './styles';

/** Verificación vencida: se pide otro enlace con el correo de la cuenta. */
export const RequestNewLink = () => {
  const id = useId();
  const [email, setEmail] = useState('');
  const [attempted, setAttempted] = useState(false);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const error = emailError(email);

  if (sent) {
    return (
      <div>
        <AccessIcon>
          <IconMail className="size-6 lg:size-6" />
        </AccessIcon>
        <AccessHeader title="Revisa tu correo">
          {RESEND_OK.message} a {email.trim()}. Si no llega en unos minutos, busca en tu correo no deseado.
        </AccessHeader>
        <LinkButton href="/iniciar-sesion" variant="secondary" width="full" className={WIDE_BUTTON}>
          Volver a iniciar sesión
        </LinkButton>
      </div>
    );
  }

  return (
    <div>
      <AccessHeader title="Este enlace ya no sirve">Puede que haya vencido, que ya lo hayas usado o que pidieras uno más nuevo. Escribe tu correo y te mandamos otro.</AccessHeader>
      <form
        noValidate
        aria-busy={sending}
        onSubmit={(e) => {
          e.preventDefault();
          setAttempted(true);
          if (error) return;
          setSending(true);
          // Aquí irá POST /auth/owner/resend-verify-email { email }.
          window.setTimeout(() => {
            setSending(false);
            setSent(true);
          }, 700);
        }}
        className="flex flex-col gap-5"
      >
        <Field id={`${id}-correo`} label="Tu correo" error={attempted ? error : undefined}>
          <input
            id={`${id}-correo`}
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
            placeholder="tu@empresa.com"
            aria-invalid={(attempted && !!error) || undefined}
            aria-describedby={`${id}-correo-nota`}
            className={INPUT}
          />
        </Field>
        <ActionButton type="submit" width="full" loading={sending} loadingText="Mandando…" className={WIDE_BUTTON}>
          Mandarme otro enlace
        </ActionButton>
      </form>
    </div>
  );
};
