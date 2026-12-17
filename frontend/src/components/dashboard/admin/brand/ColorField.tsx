import { useId } from 'react';
import { cn } from '@/utils/cn';
import { HEX_COLOR } from '@/utils/adminValidation';
import { MENDA_COLORS } from '@/utils/data/admin/newCompany';
import { INPUT, INPUT_ERROR, LABEL } from '@/components/dashboard/ui/form/styles';
import { FieldNote } from './FieldNote';

type TColorFieldProps = { label: string; help: string; value: string; onChange: (value: string) => void; error?: string };

/** Color de la marca: la muestra abre el selector del sistema y el campo acepta el código. */
export const ColorField = ({ label, help, value, onChange, error }: TColorFieldProps) => {
  const id = useId();
  const valid = HEX_COLOR.test(value.trim());
  return (
    <div>
      <label htmlFor={id} className={LABEL}>
        {label}
      </label>
      <div className="relative">
        <label className="absolute start-1.5 top-1/2 size-8 -translate-y-1/2 cursor-pointer overflow-hidden rounded-md ring-1 ring-night/10 ring-inset dark:ring-surface/15">
          <span className="sr-only">Elegir {label.toLowerCase()} en la paleta</span>
          <span className="block size-full" style={{ backgroundColor: valid ? value : 'transparent' }} />
          <input
            type="color"
            value={(valid ? value : MENDA_COLORS.primaryColor).toLowerCase()}
            onChange={(e) => onChange(e.target.value.toUpperCase())}
            className="absolute inset-0 cursor-pointer opacity-0"
          />
        </label>
        <input
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onBlur={(e) => {
            const v = e.target.value.trim();
            onChange((v && !v.startsWith('#') ? `#${v}` : v).toUpperCase());
          }}
          spellCheck={false}
          autoComplete="off"
          maxLength={7}
          aria-invalid={error ? true : undefined}
          aria-describedby={`${id}-nota`}
          className={cn(INPUT, 'ps-12 font-mono uppercase', error && INPUT_ERROR)}
        />
      </div>
      <FieldNote id={`${id}-nota`} error={error} help={help} />
    </div>
  );
};
