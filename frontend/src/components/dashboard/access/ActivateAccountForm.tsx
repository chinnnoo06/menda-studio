import { useId, useState, type FormEvent } from 'react';
import { Link } from 'react-router';
import { cn } from '@/utils/cn';
import type { TLegalDocument } from '@/types/auth';
import { errorMessage } from '@/utils/authMessages';
import { PASSWORD_MAX, PASSWORD_MIN, emailError, passwordErrors } from '@/utils/validation';
import { EMAIL_IN_USE } from '@/utils/data/access/activateAccount';
import { ActionButton } from '@/components/dashboard/ui/buttons/ActionButton';
import { Checkbox } from '@/components/dashboard/ui/form/Checkbox';
import { Field } from '@/components/dashboard/ui/form/Field';
import { PasswordField } from '@/components/dashboard/ui/form/PasswordField';
import { INPUT, INPUT_ERROR } from '@/components/dashboard/ui/form/styles';
import { AccessHeader } from './AccessHeader';
import { AccessNotice } from './AccessNotice';
import { AccountReady } from './AccountReady';
import { LegalLink } from './LegalLink';
import { FOOT_TEXT, TEXT_LINK, WIDE_BUTTON } from './styles';

type TActivateAccountFormProps = {
  company: string;
  terms: TLegalDocument;
  privacyNotice: TLegalDocument;
  emailInUse: boolean;
  ready: boolean;
};

/**
 * Activar cuenta: la persona abre el enlace de la invitación y crea su cuenta en la empresa
 * (nombre, correo, contraseña y aceptación legal), como pide POST /auth/owner/register.
 */
export const ActivateAccountForm = ({ company, terms, privacyNotice, emailInUse, ready }: TActivateAccountFormProps) => {
  const id = useId();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [repeat, setRepeat] = useState('');
  const [accepts, setAccepts] = useState(false);
  const [attempted, setAttempted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(ready);

  if (done) return <AccountReady company={company} email={email.trim()} />;

  const errors = {
    name: !name.trim() ? 'Escribe tu nombre.' : undefined,
    email: emailError(email),
    ...passwordErrors(password, repeat),
    accepts: !accepts ? 'Para crear tu cuenta necesitas aceptar los términos y el aviso de privacidad.' : undefined,
  };
  const hasErrors = Object.values(errors).some(Boolean);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setAttempted(true);
    if (hasErrors) return;
    setSending(true);
    setError(null);
    // Aquí irá POST /auth/owner/register con el token, fullName, email, password y acceptLegal: true.
    window.setTimeout(() => {
      setSending(false);
      if (emailInUse) setError(errorMessage(EMAIL_IN_USE, 'owner'));
      else setDone(true);
    }, 700);
  };

  const described = (fieldId: string, msg?: string) => (attempted && msg ? { 'aria-invalid': true as const, 'aria-describedby': `${fieldId}-nota` } : {});
  const border = (msg?: string) => attempted && msg && INPUT_ERROR;

  return (
    <div>
      <AccessHeader title={`Te damos la bienvenida al panel de ${company}`}>Crea tu cuenta para ver cuántas personas te encuentran en Google, visitan tu sitio y te contactan.</AccessHeader>

      {error && <AccessNotice>{error}</AccessNotice>}

      <form noValidate onSubmit={submit} aria-busy={sending}>
        <div className="space-y-5">
          <Field id={`${id}-nombre`} label="Tu nombre" error={attempted ? errors.name : undefined}>
            <input id={`${id}-nombre`} name="fullName" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} {...described(`${id}-nombre`, errors.name)} className={cn(INPUT, border(errors.name))} />
          </Field>
          <Field id={`${id}-correo`} label="Correo" help="Con este correo vas a entrar al panel." error={attempted ? errors.email : undefined}>
            <input
              id={`${id}-correo`}
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              placeholder="tu@empresa.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-describedby={`${id}-correo-nota`}
              aria-invalid={attempted && errors.email ? true : undefined}
              className={cn(INPUT, border(errors.email))}
            />
          </Field>
          <PasswordField
            id={`${id}-nueva`}
            name="password"
            label="Contraseña"
            value={password}
            onChange={setPassword}
            autoComplete="new-password"
            help={`De ${PASSWORD_MIN} a ${PASSWORD_MAX} caracteres.`}
            error={attempted ? errors.password : undefined}
          />
          <PasswordField id={`${id}-repetir`} label="Repite la contraseña" value={repeat} onChange={setRepeat} autoComplete="new-password" error={attempted ? errors.repeat : undefined} />

          <div>
            <div className="flex items-start gap-3">
              <Checkbox id={`${id}-acepta`} checked={accepts} onChange={(e) => setAccepts(e.target.checked)} {...described(`${id}-acepta`, errors.accepts)} />
              <div className="text-sm text-charcoal dark:text-haze lg:text-sm">
                <label htmlFor={`${id}-acepta`} className="cursor-pointer">
                  Acepto los términos y el aviso de privacidad.
                </label>{' '}
                Léelos aquí:{' '}
                <LegalLink title="Términos y condiciones" document={terms}>
                  términos
                </LegalLink>{' '}
                y{' '}
                <LegalLink title="Aviso de privacidad" document={privacyNotice}>
                  aviso de privacidad
                </LegalLink>
                .
              </div>
            </div>
            {attempted && errors.accepts && (
              <p id={`${id}-acepta-nota`} className="mt-1.5 text-xs text-ink dark:text-surface/90 lg:text-xs">
                {errors.accepts}
              </p>
            )}
          </div>

          <ActionButton type="submit" width="full" loading={sending} loadingText="Creando tu cuenta…" className={WIDE_BUTTON}>
            Crear mi cuenta
          </ActionButton>
        </div>
      </form>

      <p className={FOOT_TEXT}>
        ¿Ya tienes cuenta?{' '}
        <Link to="/iniciar-sesion" className={TEXT_LINK}>
          Entra aquí
        </Link>
      </p>
    </div>
  );
};
