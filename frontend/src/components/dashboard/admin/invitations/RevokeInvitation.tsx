import { useEffect, useRef, useState } from 'react';
import { TEXT_BUTTON } from '../company/styles';

/** "Revocar" con confirmación en la misma fila. */
export const RevokeInvitation = ({ onRevoke }: { onRevoke: () => void }) => {
  const [asking, setAsking] = useState(false);
  const [revoking, setRevoking] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  if (!asking) {
    return (
      <button type="button" onClick={() => setAsking(true)} className={TEXT_BUTTON}>
        Revocar
      </button>
    );
  }
  return (
    <span className="inline-flex items-center gap-3 whitespace-nowrap">
      <button type="button" onClick={() => setAsking(false)} className={TEXT_BUTTON}>
        No
      </button>
      <button
        type="button"
        disabled={revoking}
        onClick={() => {
          setRevoking(true);
          // Aquí irá PATCH /admin/invitations/:invitationId/revoke.
          timer.current = window.setTimeout(onRevoke, 600);
        }}
        className="text-sm font-semibold text-ink underline-offset-4 hover:underline dark:text-surface/90 lg:text-sm"
      >
        {revoking ? 'Revocando…' : 'Sí, revocar'}
      </button>
    </span>
  );
};
