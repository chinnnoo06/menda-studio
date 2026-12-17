import { useId, useState, type FormEvent } from 'react';
import type { TAccountType } from '@/types/auth';
import { PASSWORD_MAX, PASSWORD_MIN, passwordErrors } from '@/utils/validation';
import { ActionButton } from '@/components/dashboard/ui/buttons/ActionButton';
import { PasswordField } from '@/components/dashboard/ui/form/PasswordField';
import { AccessHeader } from './AccessHeader';
import { PasswordChanged } from './PasswordChanged';
import { WIDE_BUTTON } from './styles';

/**
 * Restablecer contraseña, del cliente y del admin: contraseña nueva y su confirmación.
 * Al cambiarla, el backend cierra las sesiones abiertas (sube tokenVersion).
 */
export const ResetPasswordForm = ({ account, ready }: { account: TAccountType; ready: boolean }) => {
  const id = useId();
  const [password, setPassword] = useState('');
  const [repeat, setRepeat] = useState('');
  const [attempted, setAttempted] = useState(false);
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(ready);

  if (done) return <PasswordChanged account={account} />;

  const errors = passwordErrors(password, repeat);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setAttempted(true);
    if (errors.password || errors.repeat) return;
    setSending(true);
    // Aquí irá POST /auth/{owner|admin}/reset-password con el token y la contraseña nueva.
    window.setTimeout(() => {
      setSending(false);
      setDone(true);
    }, 700);
  };

  return (
    <div>
      <AccessHeader title="Crea una contraseña nueva">Escríbela dos veces para confirmar que quedó bien.</AccessHeader>

      <form noValidate onSubmit={submit} aria-busy={sending}>
        <div className="space-y-5">
          <PasswordField
            id={`${id}-nueva`}
            name="password"
            label="Contraseña nueva"
            value={password}
            onChange={setPassword}
            autoComplete="new-password"
            help={`De ${PASSWORD_MIN} a ${PASSWORD_MAX} caracteres.`}
            error={attempted ? errors.password : undefined}
          />
          <PasswordField id={`${id}-repetir`} label="Repite la contraseña nueva" value={repeat} onChange={setRepeat} autoComplete="new-password" error={attempted ? errors.repeat : undefined} />
          <ActionButton type="submit" width="full" loading={sending} loadingText="Guardando…" className={WIDE_BUTTON}>
            Guardar contraseña
          </ActionButton>
        </div>
      </form>
    </div>
  );
};
