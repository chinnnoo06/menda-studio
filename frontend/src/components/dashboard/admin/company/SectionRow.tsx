import { useId } from 'react';
import { cn } from '@/utils/cn';
import type { TSiteSection } from '@/types/admin';
import { IconChevron } from '@/components/dashboard/icons/icons';
import { Checkbox } from '@/components/dashboard/ui/form/Checkbox';
import { Field } from '@/components/dashboard/ui/form/Field';
import { INPUT, INPUT_ERROR } from '@/components/dashboard/ui/form/styles';
import type { TSectionErrors } from './sectionRows';
import { TEXT_BUTTON } from './styles';

const MOVE_BUTTON =
  'flex size-9 items-center justify-center rounded-lg text-steel hover:bg-cloud hover:text-ink disabled:pointer-events-none disabled:opacity-30 dark:text-haze dark:hover:bg-surface/5 dark:hover:text-surface/90';

type TSectionRowProps = {
  section: TSiteSection;
  errors: TSectionErrors;
  onChange: (section: TSiteSection) => void;
  onMove: (direction: -1 | 1) => void;
  onRemove: () => void;
  first: boolean;
  last: boolean;
};

/** Una sección del sitio: nombre, prefijo de ruta, si cuenta como interés y su orden. */
export const SectionRow = ({ section: s, errors, onChange, onMove, onRemove, first, last }: TSectionRowProps) => {
  const id = useId();
  return (
    <li className="flex gap-3 py-5 first:pt-0 last:pb-0">
      <div className="flex shrink-0 flex-col pt-6.5">
        <button type="button" onClick={() => onMove(-1)} disabled={first} aria-label={`Subir ${s.name || 'sección'}`} className={MOVE_BUTTON}>
          <IconChevron className="size-5 rotate-180" />
        </button>
        <button type="button" onClick={() => onMove(1)} disabled={last} aria-label={`Bajar ${s.name || 'sección'}`} className={MOVE_BUTTON}>
          <IconChevron className="size-5" />
        </button>
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field id={`${id}-nombre`} label="Nombre" error={errors.name}>
            <input id={`${id}-nombre`} value={s.name} onChange={(e) => onChange({ ...s, name: e.target.value })} placeholder="Productos" aria-invalid={errors.name ? true : undefined} className={cn(INPUT, errors.name && INPUT_ERROR)} />
          </Field>
          <Field id={`${id}-ruta`} label="Rutas que empiezan con" error={errors.pathPrefix}>
            <input
              id={`${id}-ruta`}
              value={s.pathPrefix}
              onChange={(e) => onChange({ ...s, pathPrefix: e.target.value })}
              onBlur={(e) => onChange({ ...s, pathPrefix: e.target.value.trim().toLowerCase() })}
              placeholder="/productos"
              spellCheck={false}
              autoCapitalize="none"
              aria-invalid={errors.pathPrefix ? true : undefined}
              className={cn(INPUT, 'font-mono', errors.pathPrefix && INPUT_ERROR)}
            />
          </Field>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <label className="flex cursor-pointer items-start gap-3 text-sm text-charcoal dark:text-haze lg:text-sm">
            <Checkbox checked={s.countsAsInterest} onChange={(e) => onChange({ ...s, countsAsInterest: e.target.checked })} />
            <span>
              <span className="block font-medium">Cuenta como interés</span>
              <span className="mt-0.5 block text-xs text-steel dark:text-haze lg:text-xs">Quien la ve pasa al paso &quot;Se interesó&quot; del embudo.</span>
            </span>
          </label>
          <button type="button" onClick={onRemove} className={cn(TEXT_BUTTON, 'self-start px-2 sm:self-auto')}>
            Quitar
          </button>
        </div>
      </div>
    </li>
  );
};
