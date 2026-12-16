import { cn } from '@/utils/cn';
import type { TSource, TSourcesResponse } from '@/types/analytics';
import { MENDA_WHATSAPP } from '@/utils/data/panel/connections';
import { SOURCE_NAME } from '@/utils/sources';
import { Screen } from '@/components/dashboard/layout/Screen';
import { LinkButton } from '@/components/dashboard/ui/buttons/LinkButton';
import { Card } from '@/components/dashboard/ui/Card';
import { SectionTitle } from '@/components/dashboard/ui/SectionTitle';
import { Table } from '@/components/dashboard/ui/table/Table';
import { CELL, CELL_MAIN } from '@/components/dashboard/ui/table/styles';
import { SourceStatusBadge } from './SourceStatusBadge';

const WHAT_IT_BRINGS: Record<TSource, string> = {
  ga4: 'Visitas, de dónde llegan y contactos.',
  gsc: 'Cómo te encuentran en Google.',
  posthog: 'Qué hacen dentro de tu sitio.',
};

/** "Hoy" de los datos de ejemplo. */
const TODAY = '2026-12-15';

const lastUpdatedText = (iso: string | null): string => {
  if (!iso) return 'Todavía no';
  const date = new Date(iso);
  const options = { timeZone: 'America/Mexico_City' } as const;
  const day = date.toLocaleDateString('en-CA', options);
  const time = date.toLocaleTimeString('es-MX', { ...options, hour: 'numeric', minute: '2-digit' });
  if (day === TODAY) return `Hoy a las ${time}`;
  return `${date.toLocaleDateString('es-MX', { ...options, day: 'numeric', month: 'short' })} a las ${time}`;
};

/** Conexiones: solo lectura, el estado de cada fuente. */
export const Connections = ({ data }: { data: TSourcesResponse }) => {
  const withProblems = data.sources.some((s) => s.status === 'error');

  return (
    <Screen title="Conexiones" subtitle="De dónde salen los datos de tu panel. Menda se encarga de conectarlas.">
      <Card title="Fuentes de datos" meaning="Cada fuente le da al panel una parte de la información. Si una falla, esa parte no se actualiza.">
        {/* En celular cada fuente va apilada; desde tablet, en tabla. */}
        <ul className="divide-y divide-cloud border-t border-cloud md:hidden dark:divide-ink dark:border-ink">
          {data.sources.map((s) => (
            <li key={s.source} className="flex flex-col gap-2 py-3">
              <span className="text-sm font-medium text-ink dark:text-surface/90 lg:text-sm">
                {SOURCE_NAME[s.source]}
                <span className="block text-xs font-normal text-steel dark:text-haze lg:text-xs">{WHAT_IT_BRINGS[s.source]}</span>
              </span>
              <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <SourceStatusBadge status={s.status} />
                <span className="text-xs text-steel dark:text-haze lg:text-xs">Última actualización: {lastUpdatedText(s.lastUpdated).toLowerCase()}</span>
              </span>
            </li>
          ))}
        </ul>
        <div className="hidden md:block">
          <Table minWidth="min-w-0" columns={[{ title: 'Fuente' }, { title: 'Estado' }, { title: 'Última actualización', align: 'end' }]}>
            {data.sources.map((s) => (
              <tr key={s.source}>
                <td className={CELL_MAIN}>
                  {SOURCE_NAME[s.source]}
                  <span className="block text-xs font-normal text-steel dark:text-haze lg:text-xs">{WHAT_IT_BRINGS[s.source]}</span>
                </td>
                <td className={CELL}>
                  <SourceStatusBadge status={s.status} />
                </td>
                <td className={cn(CELL, 'text-end whitespace-nowrap')}>{lastUpdatedText(s.lastUpdated)}</td>
              </tr>
            ))}
          </Table>
        </div>
      </Card>

      <section className="col-span-12 flex flex-col gap-4 rounded-2xl border border-line bg-surface p-5 sm:flex-row sm:items-center sm:justify-between md:p-6 dark:border-ink dark:bg-surface/3">
        <div>
          <SectionTitle as="h2" size="section">
            {withProblems ? 'Una conexión tiene problemas' : '¿Algo no se ve bien?'}
          </SectionTitle>
          <p className="mt-1 text-sm text-steel-dark dark:text-haze lg:text-sm">Si algo no se ve bien, escríbenos por WhatsApp.</p>
        </div>
        <LinkButton href={MENDA_WHATSAPP} width="responsive" className="shrink-0">
          Escríbenos por WhatsApp
        </LinkButton>
      </section>
    </Screen>
  );
};
