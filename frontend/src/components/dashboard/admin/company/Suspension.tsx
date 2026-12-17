import { useEffect, useId, useRef, useState } from 'react';
import { cn } from '@/utils/cn';
import type { TCompanyDetail } from '@/types/admin';
import { ActionButton } from '@/components/dashboard/ui/buttons/ActionButton';
import { Badge } from '@/components/dashboard/ui/Badge';
import { Card } from '@/components/dashboard/ui/Card';
import { Field } from '@/components/dashboard/ui/form/Field';
import { INPUT, INPUT_ERROR } from '@/components/dashboard/ui/form/styles';
import { TEXT_BUTTON } from './styles';

/** Suspender la empresa (con motivo) o reactivarla. */
export const Suspension = ({ company }: { company: TCompanyDetail }) => {
  const id = useId();
  const [suspended, setSuspended] = useState(company.isSuspended);
  const [reason, setReason] = useState(company.suspensionReason ?? '');
  const [asking, setAsking] = useState(false);
  const [attempted, setAttempted] = useState(false);
  const [sending, setSending] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const reasonError = reason.trim() ? undefined : 'Escribe el motivo. Lo verás aquí y en la lista de empresas.';

  const toggle = () => {
    if (!suspended) {
      setAttempted(true);
      if (reasonError) return;
    }
    setSending(true);
    // Aquí irá PATCH /admin/companies/:companyId/suspend con { reason }, o .../reactivate.
    timer.current = window.setTimeout(() => {
      setSending(false);
      setSuspended((s) => !s);
      setAsking(false);
      setAttempted(false);
      if (suspended) setReason('');
    }, 700);
  };

  if (suspended) {
    return (
      <Card title="Empresa suspendida" meaning="El cliente no puede entrar a su panel. Su configuración y sus datos siguen guardados.">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-charcoal dark:text-line-strong lg:text-sm">
            <Badge>Motivo</Badge> <span className="ms-2">{reason}</span>
          </p>
          <ActionButton variant="secondary" width="responsive" onClick={toggle} loading={sending} loadingText="Reactivando…">
            Reactivar empresa
          </ActionButton>
        </div>
      </Card>
    );
  }

  return (
    <Card title="Suspender empresa" meaning="El cliente deja de entrar a su panel hasta que la reactives. No se borra nada.">
      {asking ? (
        <div className="flex flex-col gap-4">
          <Field id={`${id}-motivo`} label="Motivo" error={attempted ? reasonError : undefined}>
            <input
              id={`${id}-motivo`}
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="Por ejemplo: pausa a petición del cliente hasta enero."
              aria-invalid={attempted && reasonError ? true : undefined}
              className={cn(INPUT, attempted && reasonError && INPUT_ERROR)}
              autoFocus
            />
          </Field>
          <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <button type="button" onClick={() => setAsking(false)} className={cn(TEXT_BUTTON, 'px-2')}>
              No suspender
            </button>
            <ActionButton variant="secondary" width="responsive" onClick={toggle} loading={sending} loadingText="Suspendiendo…">
              Suspender ahora
            </ActionButton>
          </div>
        </div>
      ) : (
        <ActionButton variant="secondary" onClick={() => setAsking(true)}>
          Suspender empresa
        </ActionButton>
      )}
    </Card>
  );
};
