import { useId, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import type { TLegalDocument, TPendingLegal } from '@/types/auth';
import { ACCEPT_ERROR } from '@/utils/data/access/legal';
import { IconInfo } from '@/components/dashboard/icons/icons';
import { ActionButton } from '@/components/dashboard/ui/buttons/ActionButton';
import { Checkbox } from '@/components/dashboard/ui/form/Checkbox';
import { AccessHeader } from './AccessHeader';
import { AccessIcon } from './AccessIcon';
import { AccessNotice } from './AccessNotice';
import { LegalDocumentItem } from './LegalDocumentItem';
import { TEXT_LINK, WIDE_BUTTON } from './styles';

type TAcceptLegalFormProps = { pending: TPendingLegal; terms: TLegalDocument; privacyNotice: TLegalDocument; fails: boolean };

/**
 * Términos o aviso de privacidad nuevos: mientras el cliente no los acepte, la API responde
 * 403 LEGAL_ACCEPTANCE_REQUIRED en todo el panel. Se aceptan con POST /legal/owner/accept.
 */
export const AcceptLegalForm = ({ pending, terms, privacyNotice, fails }: TAcceptLegalFormProps) => {
  const id = useId();
  const navigate = useNavigate();
  const [accepts, setAccepts] = useState(false);
  const [attempted, setAttempted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const both = pending.termsOfService && pending.privacyNotice;
  const which = both ? 'los términos y el aviso de privacidad' : pending.termsOfService ? 'los términos y condiciones' : 'el aviso de privacidad';
  const title = both ? 'Actualizamos nuestros términos' : pending.termsOfService ? 'Actualizamos los términos' : 'Actualizamos el aviso de privacidad';
  const missing = !accepts ? `Para seguir necesitas aceptar ${which}.` : undefined;

  return (
    <div>
      <AccessIcon>
        <IconInfo className="size-6 lg:size-6" />
      </AccessIcon>
      <AccessHeader title={title}>Para seguir usando tu panel, léelos y acéptalos. Solo te lo pedimos cuando cambian.</AccessHeader>

      {error && <AccessNotice>{error}</AccessNotice>}

      <ul className="mb-5 flex flex-col gap-3">
        {pending.termsOfService && <LegalDocumentItem title="Términos y condiciones" document={terms} />}
        {pending.privacyNotice && <LegalDocumentItem title="Aviso de privacidad" document={privacyNotice} />}
      </ul>

      <form
        noValidate
        aria-busy={sending}
        onSubmit={(e) => {
          e.preventDefault();
          setAttempted(true);
          setError(null);
          if (missing) return;
          setSending(true);
          // Aquí irá POST /legal/owner/accept { acceptLegal: true }.
          window.setTimeout(() => {
            setSending(false);
            if (fails) setError(ACCEPT_ERROR);
            else navigate('/panel/resumen');
          }, 700);
        }}
      >
        <div className="mb-5">
          <div className="flex items-start gap-3 text-sm text-charcoal dark:text-haze lg:text-sm">
            <Checkbox
              id={`${id}-acepta`}
              checked={accepts}
              onChange={(e) => setAccepts(e.target.checked)}
              aria-invalid={(attempted && !!missing) || undefined}
              aria-describedby={attempted && missing ? `${id}-acepta-nota` : undefined}
            />
            <label htmlFor={`${id}-acepta`} className="cursor-pointer">
              Leí y acepto {which}.
            </label>
          </div>
          {attempted && missing && (
            <p id={`${id}-acepta-nota`} className="mt-1.5 text-xs text-ink dark:text-surface/90 lg:text-xs">
              {missing}
            </p>
          )}
        </div>
        <ActionButton type="submit" width="full" loading={sending} loadingText="Guardando…" className={WIDE_BUTTON}>
          Aceptar y entrar
        </ActionButton>
      </form>

      <p className="mt-5 text-center text-sm text-charcoal dark:text-haze lg:text-sm">
        ¿Tienes dudas?{' '}
        {/* Aquí irá POST /auth/logout antes de volver al inicio de sesión. */}
        <Link to="/iniciar-sesion" className={TEXT_LINK}>
          Cerrar sesión
        </Link>{' '}
        y escríbele a Menda.
      </p>
    </div>
  );
};
