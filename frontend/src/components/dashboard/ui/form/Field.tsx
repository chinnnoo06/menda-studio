import type { ReactNode } from 'react';
import { LABEL } from './styles';

type TFieldProps = {
  id: string;
  label: string;
  help?: string;
  /** Los errores van en gris oscuro, nunca en rojo. */
  error?: string;
  children: ReactNode;
};

/** Etiqueta, campo y su nota (ayuda o error). La nota tiene el id `${id}-nota` para aria-describedby. */
export const Field = ({ id, label, help, error, children }: TFieldProps) => (
  <div>
    <label htmlFor={id} className={LABEL}>
      {label}
    </label>
    {children}
    {error ? (
      <p id={`${id}-nota`} className="mt-1.5 text-xs text-ink dark:text-surface/90 lg:text-xs">
        {error}
      </p>
    ) : (
      help && (
        <p id={`${id}-nota`} className="mt-1.5 text-xs text-steel dark:text-haze lg:text-xs">
          {help}
        </p>
      )
    )}
  </div>
);
