import type { TGooglePage } from '@/types/analytics';
import { formatDecimal, formatInteger } from '@/utils/format';
import { Card } from '@/components/dashboard/ui/Card';
import { EmptyState } from '@/components/dashboard/ui/EmptyState';
import { Table } from '@/components/dashboard/ui/table/Table';
import { CELL_END, CELL_MAIN } from '@/components/dashboard/ui/table/styles';

/** Páginas del sitio a las que más se entra desde Google. */
export const GooglePagesTable = ({ pages }: { pages: TGooglePage[] }) => (
  <Card title="Páginas que más entran desde Google" meaning="Las páginas de tu sitio a las que llega la gente después de verte en Google." className="2xl:col-span-5">
    {pages.length === 0 ? (
      <EmptyState>No hubo actividad en este periodo.</EmptyState>
    ) : (
      <Table minWidth="min-w-0" columns={[{ title: 'Página' }, { title: 'Clics', align: 'end' }, { title: 'Posición', align: 'end' }]}>
        {pages.map((p) => (
          <tr key={p.path}>
            <td className={CELL_MAIN}>
              {p.title}
              <span className="block text-xs font-normal text-steel dark:text-haze lg:text-xs">{p.path}</span>
            </td>
            <td className={CELL_END}>{formatInteger(p.clicks)}</td>
            <td className={CELL_END}>{formatDecimal(p.position)}</td>
          </tr>
        ))}
      </Table>
    )}
  </Card>
);
