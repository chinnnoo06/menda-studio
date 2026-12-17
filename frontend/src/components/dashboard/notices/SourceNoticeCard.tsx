import type { TSource, TSourceStatus } from '@/types/analytics';
import { SourceNotice } from './SourceNotice';

/** Tarjeta que ocupa la pantalla cuando su fuente principal no está conectada o falló. */
export const SourceNoticeCard = ({ source, status }: { source: TSource; status: TSourceStatus }) => (
  <section className="col-span-12 rounded-2xl border border-line bg-surface p-5 md:p-6 dark:border-ink dark:bg-surface/3">
    <SourceNotice source={source} status={status} />
  </section>
);
