import type { InputHTMLAttributes } from 'react';

/** Casilla: el cuadro se dibuja con CSS para que tenga el color principal en todos los navegadores. */
export const Checkbox = (props: Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'className'>) => (
  <span className="relative mt-0.5 flex size-5 shrink-0">
    <input
      type="checkbox"
      {...props}
      className="peer size-5 cursor-pointer appearance-none rounded-md border-[1.25px] border-line-strong bg-surface transition-colors outline-none checked:border-brand-primary checked:bg-brand-primary focus-visible:ring-3 focus-visible:ring-brand-primary/20 dark:border-charcoal dark:bg-night dark:checked:border-line dark:checked:bg-line"
    />
    <svg className="pointer-events-none absolute inset-0 m-auto hidden size-3.5 text-brand-primary-contrast peer-checked:block dark:text-night" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path d="M11.667 3.5L5.25 9.917 2.333 7" stroke="currentColor" strokeWidth="1.94" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  </span>
);
