import { useEffect, useId, useRef, useState } from 'react';
import { PASSWORD_MAX, PASSWORD_MIN, passwordErrors } from '@/utils/validation';
import { ACCOUNT_ERRORS, type TAccountExample } from '@/utils/data/admin/account';
import { ErrorNotice } from '@/components/dashboard/notices/ErrorNotice';
import { ActionButton } from '@/components/dashboard/ui/buttons/ActionButton';
import { Card } from '@/components/dashboard/ui/Card';
import { PasswordField } from '@/components/dashboard/ui/form/PasswordField';
import { SuccessMessage } from '@/components/dashboard/ui/form/SuccessMessage';

/** Cambiar la contraseña del admin (PATCH /admin/account/password), pidiendo la actual. */
export const AdminPassword = ({ example }: { example: TAccountExample | null }) => {
  const id = useId();
  const [current, setCurrent] = useState('');
  const [next, setNext] = useState('');
  const [repeat, setRepeat] = useState('');
  const [attempted, setAttempted] = useState(false);
  const [currentError, setCurrentError] = useState<string | null>(null);
  const [apiError, setApiError] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const [sending, setSending] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const base = passwordErrors(next, repeat);
  const errors = {
    current: !current ? 'Escribe tu contraseña actual.' : (currentError ?? undefined),
    next: base.password ?? (next === current ? 'Tiene que ser distinta de la actual.' : undefined),
    repeat: base.repeat,
  };
  const change = (set: (v: string) => void) => (v: string) => {
    set(v);
    setDone(false);
    setApiError(null);
  };

  return (
    <Card title="Contraseña" meaning="Para cambiarla te pedimos la actual." className="xl:col-span-6 xl:col-start-7 xl:row-start-1 xl:row-span-2 xl:self-start">
      <form
        noValidate
        className="flex flex-col gap-5"
        onSubmit={(e) => {
          e.preventDefault();
          setAttempted(true);
          if (errors.current || errors.next || errors.repeat) return;
          setSending(true);
          // Aquí irá PATCH /admin/account/password { currentPassword, newPassword }.
          timer.current = window.setTimeout(() => {
            setSending(false);
            if (example === 'contrasena-incorrecta') setCurrentError(ACCOUNT_ERRORS.wrongPassword);
            else if (example === 'error') setApiError(ACCOUNT_ERRORS.error);
            else {
              setCurrent('');
              setNext('');
              setRepeat('');
              setAttempted(false);
              setDone(true);
            }
          }, 700);
        }}
      >
        <PasswordField
          id={`${id}-actual`}
          label="Contraseña actual"
          value={current}
          onChange={(v) => {
            change(setCurrent)(v);
            setCurrentError(null);
          }}
          autoComplete="current-password"
          error={attempted ? errors.current : undefined}
        />
        <PasswordField
          id={`${id}-nueva`}
          label="Nueva contraseña"
          value={next}
          onChange={change(setNext)}
          autoComplete="new-password"
          help={`De ${PASSWORD_MIN} a ${PASSWORD_MAX} caracteres.`}
          error={attempted ? errors.next : undefined}
        />
        <PasswordField id={`${id}-repetir`} label="Repite la nueva contraseña" value={repeat} onChange={change(setRepeat)} autoComplete="new-password" error={attempted ? errors.repeat : undefined} />
        {apiError && <ErrorNotice>{apiError}</ErrorNotice>}
        <div className="flex flex-wrap items-center gap-4">
          <ActionButton type="submit" loading={sending}>
            Cambiar contraseña
          </ActionButton>
          {done && <SuccessMessage>Listo, tu contraseña cambió. Cerramos tu sesión en los demás dispositivos.</SuccessMessage>}
        </div>
      </form>
    </Card>
  );
};
