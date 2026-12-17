import { useEffect, useId, useRef, useState } from 'react';
import { cn } from '@/utils/cn';
import type { TDataSource } from '@/types/admin';
import { describeWhen } from '@/utils/adminDates';
import { testSourceExample } from '@/utils/data/admin/company';
import { ErrorNotice } from '@/components/dashboard/notices/ErrorNotice';
import { ActionButton } from '@/components/dashboard/ui/buttons/ActionButton';
import { Card } from '@/components/dashboard/ui/Card';
import { Field } from '@/components/dashboard/ui/form/Field';
import { INPUT, INPUT_ERROR } from '@/components/dashboard/ui/form/styles';
import { SourceBadge } from './SourceBadge';

export type TEditableSource = 'ga4' | 'gsc';

const TEXTS: Record<TEditableSource, { title: string; meaning: string; label: string; help: string; placeholder: string }> = {
  ga4: {
    title: 'Google Analytics 4',
    meaning: 'Visitas, de dónde llegan, qué páginas ven y los contactos.',
    label: 'ID de propiedad',
    help: 'En Analytics: Administrar → Detalles de la propiedad. Solo números.',
    placeholder: '412839057',
  },
  gsc: {
    title: 'Search Console',
    meaning: 'Cómo aparece en Google: búsquedas, clics y posición.',
    label: 'Propiedad',
    help: 'sc-domain:empresa.com.mx si es de dominio, o la URL completa con https://.',
    placeholder: 'sc-domain:empresa.com.mx',
  },
};

type TSourceCardProps = {
  type: TEditableSource;
  source: TDataSource;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  testFails: boolean;
  onTested: (source: TDataSource) => void;
};

/** Una fuente editable: su identificador, su estado y "Probar conexión". */
export const SourceCard = ({ type, source, value, onChange, error, testFails, onTested }: TSourceCardProps) => {
  const id = useId();
  const t = TEXTS[type];
  const [testing, setTesting] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const empty = !value.trim();

  const test = () => {
    setTesting(true);
    // Aquí irá POST /admin/companies/:companyId/sources/:type/test, que guarda el estado, el error y la fecha.
    timer.current = window.setTimeout(() => {
      setTesting(false);
      onTested(testSourceExample({ ...source, identifier: value.trim() }, testFails).source);
    }, 900);
  };

  return (
    <Card title={t.title} meaning={t.meaning} actions={<SourceBadge status={empty ? 'off' : source.status} />} className="lg:col-span-6">
      <div className="flex flex-col gap-4">
        <Field id={`${id}-id`} label={t.label} help={t.help} error={error}>
          <input
            id={`${id}-id`}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={t.placeholder}
            spellCheck={false}
            autoCapitalize="none"
            aria-invalid={error ? true : undefined}
            aria-describedby={`${id}-id-nota`}
            className={cn(INPUT, 'font-mono', error && INPUT_ERROR)}
          />
        </Field>
        {!empty && source.status === 'error' && source.lastError && <ErrorNotice>{source.lastError}</ErrorNotice>}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-steel dark:text-haze lg:text-xs" aria-live="polite">
            {testing ? 'Probando la conexión…' : empty ? 'Escribe el dato para poder probarla.' : source.lastTestedAt ? `Última prueba: ${describeWhen(source.lastTestedAt)}` : 'Todavía no se prueba.'}
          </p>
          <ActionButton variant="secondary" width="responsive" onClick={test} disabled={empty || Boolean(error)} loading={testing} loadingText="Probando…" className="shrink-0">
            Probar conexión
          </ActionButton>
        </div>
      </div>
    </Card>
  );
};
