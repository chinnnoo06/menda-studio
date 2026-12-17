import { useEffect, useId, useRef, useState } from 'react';
import { INVITATION_CREATED } from '@/utils/data/admin/invitations';
import { ActionButton } from '@/components/dashboard/ui/buttons/ActionButton';
import { Field } from '@/components/dashboard/ui/form/Field';
import { INPUT } from '@/components/dashboard/ui/form/styles';

/** Crear la invitación del dueño: una nota opcional y el botón que genera el enlace. */
export const NewInvitation = ({ onCreated }: { onCreated: (link: string) => void }) => {
  const id = useId();
  const [note, setNote] = useState('');
  const [creating, setCreating] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        setCreating(true);
        // Aquí irá POST /admin/invitations con { companyId, recipientNote }; devuelve el token.
        timer.current = window.setTimeout(() => {
          setCreating(false);
          onCreated(`${window.location.origin}/activar-cuenta?token=${INVITATION_CREATED.token}`);
          setNote('');
        }, 700);
      }}
      className="flex flex-col gap-3 sm:flex-row sm:items-end"
    >
      <div className="flex-1">
        <Field id={`${id}-nota`} label="Para quién es (opcional)" help="Solo la ves tú, para saber a quién se la mandaste.">
          <input id={`${id}-nota`} value={note} onChange={(e) => setNote(e.target.value)} placeholder="Laura Garza, dirección" aria-describedby={`${id}-nota-nota`} className={INPUT} />
        </Field>
      </div>
      <ActionButton type="submit" width="responsive" loading={creating} loadingText="Creando…" className="shrink-0 sm:mb-6">
        Crear invitación
      </ActionButton>
    </form>
  );
};
