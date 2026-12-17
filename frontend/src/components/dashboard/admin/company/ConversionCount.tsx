import { useEffect, useRef, useState } from 'react';
import type { TCountResponse } from '@/types/admin';
import { shortDate } from '@/utils/adminDates';
import { countExample } from '@/utils/data/admin/company';
import { formatInteger } from '@/utils/format';
import { ActionButton } from '@/components/dashboard/ui/buttons/ActionButton';
import type { TContactRow } from './contactRows';

/** "Ver conteo de los últimos 30 días": comprueba que la regla cuente bien. */
export const ConversionCount = ({ row, zero }: { row: TContactRow; zero: boolean }) => {
  const [state, setState] = useState<'idle' | 'loading' | TCountResponse>('idle');
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  if (row.isNew) return <p className="text-xs text-steel dark:text-haze lg:text-xs">Guarda los cambios para ver su conteo.</p>;
  if (state === 'idle' || state === 'loading') {
    return (
      <ActionButton
        variant="secondary"
        loading={state === 'loading'}
        loadingText="Contando…"
        onClick={() => {
          setState('loading');
          // Aquí irá GET /admin/companies/:companyId/conversions/:conversionId/count.
          timer.current = window.setTimeout(() => setState(countExample(row, zero)), 800);
        }}
        className="px-3 py-2"
      >
        Ver conteo de los últimos 30 días
      </ActionButton>
    );
  }
  const { eventCount, totalUsers, from, to } = state;
  return (
    <p className="text-sm text-charcoal dark:text-line-strong lg:text-sm" role="status">
      {eventCount > 0 ? (
        <>
          <span className="font-semibold text-ink dark:text-surface/90">{formatInteger(eventCount)}</span> contactos de {formatInteger(totalUsers)} {totalUsers === 1 ? 'persona' : 'personas'}, del {shortDate(from)} al {shortDate(to)}.
        </>
      ) : (
        <>
          Ninguno del {shortDate(from)} al {shortDate(to)}. Revisa que el sitio mande el evento {row.rule} y que esté marcado como evento clave en GA4.
        </>
      )}
    </p>
  );
};
