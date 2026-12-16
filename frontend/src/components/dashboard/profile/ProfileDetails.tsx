import { useId, useState } from 'react';
import type { TOwner } from '@/types/owner';
import { ActionButton } from '@/components/dashboard/ui/buttons/ActionButton';
import { Card } from '@/components/dashboard/ui/Card';
import { Field } from '@/components/dashboard/ui/form/Field';
import { INPUT } from '@/components/dashboard/ui/form/styles';
import { SuccessMessage } from '@/components/dashboard/ui/form/SuccessMessage';
import { ProfilePhoto } from './ProfilePhoto';

/** "Tus datos": foto y nombre. */
export const ProfileDetails = ({ owner, fails }: { owner: TOwner; fails: boolean }) => {
  const id = useId();
  const [name, setName] = useState(owner.fullName);
  const [savedName, setSavedName] = useState(owner.fullName);
  const [saved, setSaved] = useState(false);
  const isEmpty = name.trim() === '';

  return (
    <Card title="Tus datos" meaning="Así apareces en el panel." className="xl:col-span-6">
      <div className="flex flex-col gap-6">
        <ProfilePhoto name={savedName} initialPhoto={owner.avatar} fails={fails} />
        <form
          className="flex flex-col gap-5"
          onSubmit={(e) => {
            e.preventDefault();
            if (isEmpty) return;
            // Aquí irá PATCH /owner { fullName }.
            setSavedName(name.trim());
            setName(name.trim());
            setSaved(true);
          }}
        >
          <Field id={`${id}-nombre`} label="Nombre" error={isEmpty ? 'Escribe tu nombre.' : undefined}>
            <input
              id={`${id}-nombre`}
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setSaved(false);
              }}
              autoComplete="name"
              aria-invalid={isEmpty || undefined}
              aria-describedby={isEmpty ? `${id}-nombre-nota` : undefined}
              className={INPUT}
            />
          </Field>
          <div className="flex flex-wrap items-center gap-4">
            <ActionButton type="submit" variant="secondary" disabled={isEmpty || name.trim() === savedName}>
              Guardar nombre
            </ActionButton>
            {saved && <SuccessMessage>Listo, guardamos tu nombre.</SuccessMessage>}
          </div>
        </form>
      </div>
    </Card>
  );
};
