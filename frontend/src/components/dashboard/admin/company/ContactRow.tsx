import { useId } from 'react';
import { cn } from '@/utils/cn';
import { CHANNELS } from '@/utils/data/admin/company';
import { IconChevron } from '@/components/dashboard/icons/icons';
import { Checkbox } from '@/components/dashboard/ui/form/Checkbox';
import { Field } from '@/components/dashboard/ui/form/Field';
import { INPUT, INPUT_ERROR } from '@/components/dashboard/ui/form/styles';
import type { TContactErrors, TContactRow } from './contactRows';
import { ConversionCount } from './ConversionCount';
import { TEXT_BUTTON } from './styles';

type TContactRowProps = { row: TContactRow; errors: TContactErrors; onChange: (row: TContactRow) => void; onRemove: () => void; zero: boolean };

/** Un canal de contacto: canal, cómo lo ve el cliente, evento clave de GA4 y si se cuenta. */
export const ContactRow = ({ row, errors, onChange, onRemove, zero }: TContactRowProps) => {
  const id = useId();
  const channel = CHANNELS.find((c) => c.id === row.channel);
  return (
    <li className="flex flex-col gap-4 py-5 first:pt-0 last:pb-0">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-[minmax(0,10rem)_minmax(0,1fr)_minmax(0,1fr)]">
        <Field id={`${id}-canal`} label="Canal" error={errors.channel}>
          <div className="relative">
            <select
              id={`${id}-canal`}
              value={row.channel}
              onChange={(e) => {
                const next = CHANNELS.find((c) => c.id === e.target.value)!;
                // En una fila nueva, la etiqueta y el evento siguen al canal mientras no se toquen.
                const previous = CHANNELS.find((c) => c.id === row.channel)!;
                onChange({
                  ...row,
                  channel: next.id,
                  label: row.isNew && row.label === previous.label ? next.label : row.label,
                  rule: row.isNew && row.rule === previous.event ? next.event : row.rule,
                });
              }}
              aria-invalid={errors.channel ? true : undefined}
              className={cn(INPUT, 'appearance-none pe-11', errors.channel && INPUT_ERROR)}
            >
              {CHANNELS.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.label}
                </option>
              ))}
            </select>
            <IconChevron className="pointer-events-none absolute end-3.5 top-1/2 size-5 -translate-y-1/2 text-steel dark:text-haze" />
          </div>
        </Field>
        <Field id={`${id}-etiqueta`} label="Cómo lo ve el cliente" error={errors.label}>
          <input id={`${id}-etiqueta`} value={row.label} onChange={(e) => onChange({ ...row, label: e.target.value })} aria-invalid={errors.label ? true : undefined} className={cn(INPUT, errors.label && INPUT_ERROR)} />
        </Field>
        <Field id={`${id}-evento`} label="Evento clave de GA4" help={errors.rule || row.rule === channel?.event ? undefined : `Por convención, ${channel?.event}.`} error={errors.rule}>
          <input
            id={`${id}-evento`}
            value={row.rule}
            onChange={(e) => onChange({ ...row, rule: e.target.value })}
            spellCheck={false}
            autoCapitalize="none"
            aria-invalid={errors.rule ? true : undefined}
            aria-describedby={`${id}-evento-nota`}
            className={cn(INPUT, 'font-mono', errors.rule && INPUT_ERROR)}
          />
        </Field>
      </div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <label className="flex cursor-pointer items-center gap-3 text-sm font-medium text-charcoal dark:text-haze lg:text-sm">
            <Checkbox checked={row.isActive} onChange={(e) => onChange({ ...row, isActive: e.target.checked })} />
            Se cuenta en el panel
          </label>
          <ConversionCount key={row.rule} row={row} zero={zero} />
        </div>
        <button type="button" onClick={onRemove} className={cn(TEXT_BUTTON, 'self-start px-2 sm:self-auto')}>
          Quitar
        </button>
      </div>
    </li>
  );
};
