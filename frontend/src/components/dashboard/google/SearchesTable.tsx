import { useState } from 'react';
import type { TSearchQuery } from '@/types/analytics';
import { formatDecimal, formatInteger, positionChange } from '@/utils/format';
import { MEANING } from '@/utils/meanings';
import { Comparison } from '@/components/dashboard/metrics/Comparison';
import { Card } from '@/components/dashboard/ui/Card';
import { EmptyState } from '@/components/dashboard/ui/EmptyState';
import { Tabs } from '@/components/dashboard/ui/Tabs';
import { Table } from '@/components/dashboard/ui/table/Table';
import { CELL, CELL_END, CELL_MAIN } from '@/components/dashboard/ui/table/styles';

type TFilter = 'todas' | 'suben' | 'bajan';

const OPTIONS: { id: TFilter; label: string }[] = [
  { id: 'todas', label: 'Todas' },
  { id: 'suben', label: 'Las que suben' },
  { id: 'bajan', label: 'Las que bajan' },
];

const EMPTY: Record<TFilter, string> = {
  todas: 'No hubo búsquedas en este periodo.',
  suben: 'Ninguna búsqueda subió de lugar en este periodo.',
  bajan: 'Ninguna búsqueda bajó de lugar en este periodo.',
};

type TSearchesTableProps = { queries: TSearchQuery[]; hasComparison: boolean };

/** Búsquedas de Google: todas, las que suben y las que bajan. */
export const SearchesTable = ({ queries, hasComparison }: TSearchesTableProps) => {
  const [filter, setFilter] = useState<TFilter>('todas');
  const rows = queries.filter((q) => {
    if (filter === 'todas') return true;
    return positionChange(q.position, q.previousPosition)?.direction === (filter === 'suben' ? 'up' : 'down');
  });

  return (
    <Card
      title="Búsquedas en Google"
      meaning={`${MEANING.searches} No son búsquedas dentro de tu sitio.`}
      className="2xl:col-span-7"
      actions={hasComparison && <Tabs label="Filtrar búsquedas" options={OPTIONS} value={filter} onChange={setFilter} />}
    >
      {rows.length === 0 ? (
        <EmptyState>{EMPTY[filter]}</EmptyState>
      ) : (
        <Table columns={[{ title: 'Lo que escribieron' }, { title: 'Clics', align: 'end' }, { title: 'Veces que apareciste', align: 'end' }, { title: 'Posición', align: 'end' }]}>
          {rows.map((q) => {
            const change = positionChange(q.position, q.previousPosition);
            return (
              <tr key={q.query}>
                <td className={CELL_MAIN}>{q.query}</td>
                <td className={CELL_END}>{formatInteger(q.clicks)}</td>
                <td className={CELL_END}>{formatInteger(q.impressions)}</td>
                <td className={CELL}>
                  <div className="flex items-center justify-end gap-2">
                    <span className="font-medium text-ink dark:text-surface/90">{formatDecimal(q.position)}</span>
                    {change && change.direction !== 'same' && <Comparison change={{ ...change, text: change.text.split(' ')[0] }} against="" />}
                  </div>
                </td>
              </tr>
            );
          })}
        </Table>
      )}
      {!hasComparison && <p className="mt-3 text-xs text-steel dark:text-haze lg:text-xs">En este periodo no hay con qué comparar, así que no se puede ver cuáles suben o bajan.</p>}
    </Card>
  );
};
