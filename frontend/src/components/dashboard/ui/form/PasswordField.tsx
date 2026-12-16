import { useState } from 'react';
import { cn } from '@/utils/cn';
import { IconEye } from '@/components/dashboard/icons/icons';
import { Field } from './Field';
import { INPUT, INPUT_ERROR } from './styles';

type TPasswordFieldProps = {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  autoComplete: string;
  help?: string;
  error?: string;
  name?: string;
  placeholder?: string;
};

/** Contraseña con botón para mostrarla u ocultarla. */
export const PasswordField = ({ id, label, value, onChange, autoComplete, help, error, name, placeholder }: TPasswordFieldProps) => {
  const [visible, setVisible] = useState(false);
  return (
    <Field id={id} label={label} help={help} error={error}>
      <div className="relative">
        <input
          id={id}
          name={name}
          placeholder={placeholder}
          type={visible ? 'text' : 'password'}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          autoComplete={autoComplete}
          aria-invalid={error ? true : undefined}
          aria-describedby={help || error ? `${id}-nota` : undefined}
          className={cn(INPUT, 'pe-11', error && INPUT_ERROR)}
        />
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? 'Ocultar contraseña' : 'Mostrar contraseña'}
          aria-pressed={visible}
          className="absolute end-1 top-1/2 flex size-9 -translate-y-1/2 items-center justify-center rounded-lg text-steel hover:text-ink dark:text-haze dark:hover:text-surface/90"
        >
          <IconEye className={cn('size-5 lg:size-5', visible && 'opacity-50')} />
        </button>
      </div>
    </Field>
  );
};
