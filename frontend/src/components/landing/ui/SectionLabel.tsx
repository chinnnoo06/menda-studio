import type { ReactNode } from 'react';

// Etiqueta o subtítulo corto que va arriba de un SectionTitle (p. ej. "Cómo funciona").
// Plantilla base: el diseño final se define aquí, en un solo lugar.

type TSectionLabelProps = {
    children: ReactNode;
    variant?: 'primary' | 'secondary';
    className?: string;
};

const COLOR = {
    primary: 'text-signal',
    secondary: 'text-charcoal',
} as const;

export const SectionLabel = ({ children, variant = 'primary', className = '' }: TSectionLabelProps) => (
    <span className={`${COLOR[variant]} inline-flex items-center gap-2.5 text-sm font-semibold uppercase tracking-widest lg:text-base ${className}`}>
        {children}
    </span>
);
