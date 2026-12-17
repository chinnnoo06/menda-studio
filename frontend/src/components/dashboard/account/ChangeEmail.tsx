import { useEffect, useId, useRef, useState } from 'react';
import { VALID_EMAIL } from '@/utils/validation';
import { IconMail } from '@/components/dashboard/icons/icons';
import { ErrorNotice } from '@/components/dashboard/notices/ErrorNotice';
import { ActionButton } from '@/components/dashboard/ui/buttons/ActionButton';
import { Card } from '@/components/dashboard/ui/Card';
import { Field } from '@/components/dashboard/ui/form/Field';
import { INPUT } from '@/components/dashboard/ui/form/styles';

// Cambiar el correo de la cuenta, del cliente (PATCH /owner/email) y del admin
// (PATCH /admin/account/email). El correo nuevo queda en `pendingEmail` hasta que la persona
// abre el enlace que le llega ahí; mientras, sigue entrando con el actual.

const EMAIL_CHANGE_ERRORS = {
  inUse: 'Ese correo ya lo usa otra cuenta.',
  error: 'No pudimos guardar el cambio. Vuelve a intentar; lo que escribiste sigue aquí.',
} as const;

type TChangeEmailProps = {
  email: string;
  pending: string | null;
  meaning: string;
  placeholder: string;
  /** Respuesta de error del ejemplo, o null si sale bien. */
  failure: keyof typeof EMAIL_CHANGE_ERRORS | null;
  className?: string;
};

export const ChangeEmail = ({ email, pending: initialPending, meaning, placeholder, failure, className }: TChangeEmailProps) => {
  const id = useId();
  const [pending, setPending] = useState(initialPending);
  const [newEmail, setNewEmail] = useState('');
  const [attempted, setAttempted] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const clean = newEmail.trim().toLowerCase();
  const error = !clean ? 'Escribe el correo nuevo.' : !VALID_EMAIL.test(clean) ? 'Revisa el correo: le falta algo.' : clean === email ? 'Ese ya es tu correo.' : undefined;
  const fieldError = attempted ? (error ?? (apiError === EMAIL_CHANGE_ERRORS.inUse ? apiError : undefined)) : undefined;

  return (
    <Card title="Correo" meaning={meaning} className={className}>
      <div className="flex flex-col gap-5">
        <Field id={`${id}-actual`} label="Correo actual">
          <input id={`${id}-actual`} type="email" value={email} readOnly className={INPUT} />
        </Field>

        {pending && (
          <div role="status" className="flex items-start gap-2.5 rounded-xl border border-line bg-mist px-3.5 py-3 text-sm text-charcoal dark:border-ink dark:bg-surface/3 dark:text-line-strong lg:text-sm">
            <IconMail className="mt-px size-5 lg:size-5 shrink-0" />
            <p>
              Te mandamos un enlace a <strong className="font-medium text-ink dark:text-surface/90">{pending}</strong> para confirmar el cambio. Hasta que lo abras, sigues entrando con {email}.
            </p>
          </div>
        )}

        <form
          noValidate
          className="flex flex-col gap-5"
          onSubmit={(e) => {
            e.preventDefault();
            setAttempted(true);
            setApiError(null);
            if (error) return;
            setSending(true);
            // Aquí irá PATCH /owner/email o /admin/account/email { email }.
            timer.current = window.setTimeout(() => {
              setSending(false);
              if (failure) setApiError(EMAIL_CHANGE_ERRORS[failure]);
              else {
                setPending(clean);
                setNewEmail('');
                setAttempted(false);
              }
            }, 700);
          }}
        >
          <Field
            id={`${id}-nuevo`}
            label={pending ? 'Pedir otro correo' : 'Correo nuevo'}
            help={pending ? 'Si pides otro, el enlace anterior deja de servir.' : 'Te mandamos un enlace a ese correo para confirmar que es tuyo.'}
            error={fieldError}
          >
            <input
              id={`${id}-nuevo`}
              type="email"
              value={newEmail}
              onChange={(e) => {
                setNewEmail(e.target.value);
                setApiError(null);
              }}
              autoComplete="email"
              placeholder={placeholder}
              aria-invalid={!!fieldError || undefined}
              aria-describedby={`${id}-nuevo-nota`}
              className={INPUT}
            />
          </Field>
          {apiError === EMAIL_CHANGE_ERRORS.error && <ErrorNotice>{apiError}</ErrorNotice>}
          <div>
            <ActionButton type="submit" variant="secondary" loading={sending} loadingText="Mandando…">
              Mandar enlace
            </ActionButton>
          </div>
        </form>
      </div>
    </Card>
  );
};
