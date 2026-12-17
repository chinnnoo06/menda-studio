import { useId, useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router';
import { cn } from '@/utils/cn';
import type { TAccountType } from '@/types/auth';
import { errorMessage } from '@/utils/authMessages';
import { emailError } from '@/utils/validation';
import { LOGIN_EXAMPLES, type TLoginExample } from '@/utils/data/access/login';
import { ActionButton } from '@/components/dashboard/ui/buttons/ActionButton';
import { Field } from '@/components/dashboard/ui/form/Field';
import { PasswordField } from '@/components/dashboard/ui/form/PasswordField';
import { INPUT, INPUT_ERROR } from '@/components/dashboard/ui/form/styles';
import { AccessHeader } from './AccessHeader';
import { AccessNotice } from './AccessNotice';
import { FOOT_TEXT, WIDE_BUTTON } from './styles';

const TEXTS: Record<TAccountType, { title: string; lead: string; forgot: string; destination: string; placeholder: string }> = {
  owner: {
    title: 'Entra a tu panel',
    lead: 'Escribe el correo y la contraseña con los que activaste tu cuenta.',
    forgot: '/olvide-mi-contrasena',
    destination: '/panel/resumen',
    placeholder: 'tu@empresa.com',
  },
  admin: {
    title: 'Entra al admin de Menda',
    lead: 'Solo para el equipo de Menda Studio.',
    forgot: '/admin/olvide-mi-contrasena',
    destination: '/admin/empresas',
    placeholder: 'tu@menda-studio.com',
  },
};

const initialMessage = (example: TLoginExample | null, account: TAccountType) => {
  if (!example) return null;
  if (example === 'sesion-terminada') return { tone: 'info' as const, text: 'Tu sesión terminó. Vuelve a entrar para seguir.' };
  return { tone: 'error' as const, text: errorMessage(LOGIN_EXAMPLES[example], account) };
};

/**
 * Inicio de sesión del cliente y del admin. Mientras no haya API, el formulario se valida aquí y,
 * si está bien, lleva a la primera pantalla de cada uno. Con ?ejemplo= la respuesta sale de los datos de ejemplo.
 */
export const LoginForm = ({ account, example }: { account: TAccountType; example: TLoginExample | null }) => {
  const id = useId();
  const navigate = useNavigate();
  const t = TEXTS[account];
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [attempted, setAttempted] = useState(false);
  const [sending, setSending] = useState(false);
  const [message, setMessage] = useState(() => initialMessage(example, account));

  const errors = { email: emailError(email), password: !password ? 'Escribe tu contraseña.' : undefined };

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setAttempted(true);
    if (errors.email || errors.password) return;
    setSending(true);
    setMessage(null);
    // Aquí irá POST /auth/{owner|admin}/login. Por ahora se simula la espera de la respuesta.
    window.setTimeout(() => {
      const failure = example && example !== 'sesion-terminada' ? LOGIN_EXAMPLES[example] : null;
      if (failure) {
        setSending(false);
        setMessage({ tone: 'error', text: errorMessage(failure, account) });
        return;
      }
      navigate(t.destination);
    }, 700);
  };

  return (
    <div>
      <AccessHeader title={t.title}>{t.lead}</AccessHeader>

      {message && <AccessNotice tone={message.tone}>{message.text}</AccessNotice>}

      <form noValidate onSubmit={submit} aria-busy={sending}>
        <div className="space-y-5">
          <Field id={`${id}-correo`} label="Correo" error={attempted ? errors.email : undefined}>
            <input
              id={`${id}-correo`}
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              placeholder={t.placeholder}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-invalid={attempted && errors.email ? true : undefined}
              aria-describedby={attempted && errors.email ? `${id}-correo-nota` : undefined}
              className={cn(INPUT, attempted && errors.email && INPUT_ERROR)}
            />
          </Field>
          <div>
            <PasswordField
              id={`${id}-contrasena`}
              name="password"
              label="Contraseña"
              value={password}
              onChange={setPassword}
              autoComplete="current-password"
              error={attempted ? errors.password : undefined}
            />
            <div className="mt-3 flex justify-end">
              <Link to={t.forgot} className="text-sm font-medium text-charcoal underline-offset-4 hover:text-night hover:underline dark:text-line-strong dark:hover:text-surface lg:text-sm">
                ¿Olvidaste tu contraseña?
              </Link>
            </div>
          </div>
          <ActionButton type="submit" width="full" loading={sending} loadingText="Entrando…" className={WIDE_BUTTON}>
            Entrar
          </ActionButton>
        </div>
      </form>

      {account === 'owner' && <p className={FOOT_TEXT}>¿Todavía no tienes cuenta? Menda te manda la invitación por correo.</p>}
    </div>
  );
};
