import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router';
import { IconMail } from '@/components/dashboard/icons/icons';

// Recordatorio discreto bajo el header mientras el cliente no confirma su correo
// (Owner.isVerified = false). No bloquea nada: el panel funciona igual. Se puede cerrar
// hasta la próxima visita. Con ?ejemplo=correo-sin-confirmar se ve aunque esté confirmado.

type TUnconfirmedEmailBannerProps = { email: string; verified: boolean };

export const UnconfirmedEmailBanner = ({ email, verified }: TUnconfirmedEmailBannerProps) => {
  const isExample = useSearchParams()[0].get('ejemplo') === 'correo-sin-confirmar';
  const [closed, setClosed] = useState(false);
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  if ((verified && !isExample) || closed) return null;

  return (
    <div role="region" aria-label="Confirma tu correo" className="border-b border-line bg-surface px-4 py-3 md:px-6 dark:border-ink dark:bg-night">
      <div className="flex flex-col gap-2 text-sm sm:flex-row sm:items-center sm:justify-between sm:gap-4 lg:text-sm">
        <p className="flex items-start gap-2.5 text-charcoal dark:text-haze">
          <IconMail className="mt-0.5 size-4 lg:size-4 shrink-0 text-steel dark:text-haze" />
          <span aria-live="polite">
            {status === 'sent' ? (
              <>
                Te mandamos un enlace nuevo a <strong className="font-medium text-ink dark:text-surface/90">{email}</strong>. Revisa también tu correo no deseado.
              </>
            ) : (
              <>
                Falta confirmar tu correo, <strong className="font-medium text-ink dark:text-surface/90">{email}</strong>. Abre el enlace que te mandamos para seguir recibiendo los avisos.
              </>
            )}
          </span>
        </p>
        <div className="flex shrink-0 items-center gap-4 ps-6.5 sm:ps-0">
          {status !== 'sent' && (
            <button
              type="button"
              disabled={status === 'sending'}
              onClick={() => {
                setStatus('sending');
                // Aquí irá POST /auth/owner/resend-verify-email { email }.
                timer.current = window.setTimeout(() => setStatus('sent'), 700);
              }}
              className="font-medium text-ink underline-offset-4 hover:underline disabled:opacity-60 dark:text-surface/90"
            >
              {status === 'sending' ? 'Mandando…' : 'Mandar otro enlace'}
            </button>
          )}
          <button type="button" onClick={() => setClosed(true)} className="text-steel underline-offset-4 hover:text-ink hover:underline dark:text-haze dark:hover:text-surface/90">
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
};
