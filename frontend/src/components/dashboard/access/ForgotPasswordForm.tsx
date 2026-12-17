import { useId, useState, type FormEvent } from 'react';
import { Link } from 'react-router';
import { cn } from '@/utils/cn';
import type { TAccountType } from '@/types/auth';
import { errorMessage } from '@/utils/authMessages';
import { emailError } from '@/utils/validation';
import { ACCOUNT_RATE_LIMIT, type TForgotExample } from '@/utils/data/access/recover';
import { ActionButton } from '@/components/dashboard/ui/buttons/ActionButton';
import { Field } from '@/components/dashboard/ui/form/Field';
import { INPUT, INPUT_ERROR } from '@/components/dashboard/ui/form/styles';
import { AccessHeader } from './AccessHeader';
import { AccessNotice } from './AccessNotice';
import { ForgotSent } from './ForgotSent';
import { LOGIN_PATH } from './paths';
import { FOOT_TEXT, TEXT_LINK, WIDE_BUTTON } from './styles';

/** Olvidé mi contraseña, del cliente y del admin: exista o no el correo, se muestra el mismo mensaje. */
export const ForgotPasswordForm = ({ account, example }: { account: TAccountType; example: TForgotExample | null }) => {
  const id = useId();
  const [email, setEmail] = useState('');
  const [attempted, setAttempted] = useState(false);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(example === 'enviado');
  const [error, setError] = useState<string | null>(null);

  if (sent) return <ForgotSent account={account} email={email.trim()} />;

  const fieldError = emailError(email);
  const showError = attempted && fieldError;

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setAttempted(true);
    if (fieldError) return;
    setSending(true);
    setError(null);
    // Aquí irá POST /auth/{owner|admin}/forgot-password con el correo.
    window.setTimeout(() => {
      setSending(false);
      if (example === 'demasiados-intentos') setError(errorMessage(ACCOUNT_RATE_LIMIT, account));
      else setSent(true);
    }, 700);
  };

  return (
    <div>
      <AccessHeader title="¿Olvidaste tu contraseña?">Escribe el correo con el que entras y te mandamos un enlace para crear una nueva.</AccessHeader>

      {error && <AccessNotice>{error}</AccessNotice>}

      <form noValidate onSubmit={submit} aria-busy={sending}>
        <div className="space-y-5">
          <Field id={`${id}-correo`} label="Correo" error={showError ? fieldError : undefined}>
            <input
              id={`${id}-correo`}
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              placeholder={account === 'admin' ? 'tu@menda-studio.com' : 'tu@empresa.com'}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-invalid={showError ? true : undefined}
              aria-describedby={showError ? `${id}-correo-nota` : undefined}
              className={cn(INPUT, showError && INPUT_ERROR)}
            />
          </Field>
          <ActionButton type="submit" width="full" loading={sending} loadingText="Enviando…" className={WIDE_BUTTON}>
            Mandarme el enlace
          </ActionButton>
        </div>
      </form>

      <p className={FOOT_TEXT}>
        ¿Ya la recordaste?{' '}
        <Link to={LOGIN_PATH[account]} className={TEXT_LINK}>
          Vuelve a iniciar sesión
        </Link>
      </p>
    </div>
  );
};
