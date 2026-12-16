import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

type TTableProps = {
  columns: { title: string; align?: 'end' }[];
  children: ReactNode;
  /** Ancho mínimo: en pantallas angostas la tabla se desplaza de lado. */
  minWidth?: string;
};

/** Tabla con encabezado y filas divididas. Las celdas usan las clases de ./styles. */
export const Table = ({ columns, children, minWidth = 'min-w-140' }: TTableProps) => (
  <div className="max-w-full overflow-x-auto">
    <table className={cn('w-full', minWidth)}>
      <thead className="border-y border-cloud dark:border-ink">
        <tr>
          {columns.map((c) => (
            <th key={c.title} scope="col" className={cn('py-3 pe-4 text-xs font-medium text-steel last:pe-0 dark:text-haze lg:text-xs', c.align === 'end' ? 'text-end' : 'text-start')}>
              {c.title}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="divide-y divide-cloud dark:divide-ink">{children}</tbody>
    </table>
  </div>
);
