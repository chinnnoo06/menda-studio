import { useId, useRef } from 'react';
import { cn } from '@/utils/cn';
import { LOGO_TYPES } from '@/utils/adminValidation';
import { ActionButton } from '@/components/dashboard/ui/buttons/ActionButton';
import { INPUT_ERROR, LABEL } from '@/components/dashboard/ui/form/styles';
import type { TLogo } from './brandForm';
import { FieldNote } from './FieldNote';

type TLogoFieldProps = {
  label: string;
  help: string;
  background: 'light' | 'dark';
  value: TLogo | null;
  onChange: (logo: TLogo | null) => void;
  error?: string;
};

/** Subir, cambiar o quitar un logo, con la muestra sobre su fondo. */
export const LogoField = ({ label, help, background, value, onChange, error }: TLogoFieldProps) => {
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const choose = (file: File | undefined) => {
    if (!file) return;
    if (value?.file) URL.revokeObjectURL(value.url);
    onChange({ url: URL.createObjectURL(file), name: file.name, file });
  };
  return (
    <div>
      <span id={`${id}-etiqueta`} className={LABEL}>
        {label}
      </span>
      <div className={cn('flex items-center gap-4 rounded-xl border p-3', error ? INPUT_ERROR : 'border-line dark:border-ink')}>
        <div className={cn('flex h-16 w-28 shrink-0 items-center justify-center rounded-lg p-2', background === 'light' ? 'border border-line bg-surface' : 'bg-night dark:ring-1 dark:ring-surface/10')}>
          {value ? (
            <img src={value.url} alt="" className="max-h-full max-w-full object-contain" />
          ) : (
            <span className={cn('text-xs lg:text-xs', background === 'light' ? 'text-haze' : 'text-surface/50')}>Sin logo</span>
          )}
        </div>
        <div className="min-w-0 flex-1">
          {value && <p className="mb-2 truncate text-sm text-charcoal dark:text-line-strong lg:text-sm">{value.name}</p>}
          <div className="flex flex-wrap gap-2">
            <ActionButton variant="secondary" onClick={() => input.current?.click()} aria-describedby={`${id}-etiqueta ${id}-nota`} className="px-3 py-2">
              {value ? 'Cambiar' : 'Subir logo'}
            </ActionButton>
            {value && (
              <button
                type="button"
                onClick={() => {
                  if (value.file) URL.revokeObjectURL(value.url);
                  onChange(null);
                }}
                className="px-2 text-sm font-medium text-steel hover:text-ink dark:text-haze dark:hover:text-surface/90 lg:text-sm"
              >
                Quitar
              </button>
            )}
          </div>
        </div>
        <input
          ref={input}
          type="file"
          accept={LOGO_TYPES.join(',')}
          className="sr-only"
          tabIndex={-1}
          aria-hidden="true"
          onChange={(e) => {
            choose(e.target.files?.[0]);
            e.target.value = '';
          }}
        />
      </div>
      <FieldNote id={`${id}-nota`} error={error} help={help} />
    </div>
  );
};
