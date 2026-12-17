import { useId, useState } from 'react';
import { PASSWORD_MIN } from '@/utils/validation';
import { ActionButton } from '@/components/dashboard/ui/buttons/ActionButton';
import { Card } from '@/components/dashboard/ui/Card';
import { PasswordField } from '@/components/dashboard/ui/form/PasswordField';
import { SuccessMessage } from '@/components/dashboard/ui/form/SuccessMessage';

/** Cambiar la contraseña pidiendo la actual. */
export const ChangePassword = () => {
  const id = useId();
  const [current, setCurrent] = useState('');
  const [next, setNext] = useState('');
  const [repeat, setRepeat] = useState('');
  const [attempted, setAttempted] = useState(false);
  const [saved, setSaved] = useState(false);

  const errors = {
    current: current === '' ? 'Escribe tu contraseña actual.' : undefined,
    next: next.length < PASSWORD_MIN ? `Usa al menos ${PASSWORD_MIN} caracteres.` : next === current ? 'Tiene que ser distinta de la actual.' : undefined,
    repeat: repeat !== next ? 'No coincide con la nueva contraseña.' : undefined,
  };
  const isValid = !errors.current && !errors.next && !errors.repeat;
  const change = (set: (v: string) => void) => (v: string) => {
    set(v);
    setSaved(false);
  };

  return (
    <Card title="Cambiar contraseña" meaning="Para cambiarla te pedimos la actual." className="xl:col-span-6 xl:col-start-7 xl:row-span-2 xl:row-start-1 xl:self-start">
      <form
        className="flex flex-col gap-5"
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          setAttempted(true);
          if (!isValid) return;
          setCurrent('');
          setNext('');
          setRepeat('');
          setAttempted(false);
          setSaved(true);
        }}
      >
        <PasswordField id={`${id}-actual`} label="Contraseña actual" value={current} onChange={change(setCurrent)} autoComplete="current-password" error={attempted ? errors.current : undefined} />
        <PasswordField
          id={`${id}-nueva`}
          label="Nueva contraseña"
          value={next}
          onChange={change(setNext)}
          autoComplete="new-password"
          help={`Al menos ${PASSWORD_MIN} caracteres.`}
          error={attempted ? errors.next : undefined}
        />
        <PasswordField id={`${id}-repetir`} label="Repite la nueva contraseña" value={repeat} onChange={change(setRepeat)} autoComplete="new-password" error={attempted ? errors.repeat : undefined} />
        <div className="flex flex-wrap items-center gap-4">
          <ActionButton type="submit">Cambiar contraseña</ActionButton>
          {saved && <SuccessMessage>Listo, tu contraseña cambió.</SuccessMessage>}
        </div>
      </form>
    </Card>
  );
};
