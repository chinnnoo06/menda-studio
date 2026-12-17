import type { TRealtimeResponse, TSourceStatus } from '@/types/analytics';

type TLiveVisitorsProps = { realtime: TRealtimeResponse; status: TSourceStatus };

/** "En vivo: 3 personas en tu sitio ahora." Solo con Google Analytics conectado. */
export const LiveVisitors = ({ realtime, status }: TLiveVisitorsProps) => {
  if (status !== 'ok') return null;
  const n = realtime.activeUsers;
  return (
    <section aria-label="En vivo" className="col-span-12 flex items-center gap-3 rounded-2xl border border-line bg-surface px-5 py-4 md:px-6 dark:border-ink dark:bg-surface/3">
      <span className="relative flex size-2.5 shrink-0">
        {n > 0 && <span className="absolute inline-flex size-full animate-ping rounded-full bg-success-500 opacity-75" />}
        <span className={n > 0 ? 'relative inline-flex size-2.5 rounded-full bg-success-500' : 'relative inline-flex size-2.5 rounded-full bg-line-strong dark:bg-steel-dark'} />
      </span>
      <p className="text-sm text-charcoal dark:text-line-strong lg:text-sm">
        <span className="font-medium text-ink dark:text-surface/90">En vivo:</span>{' '}
        {n === 0 ? (
          'nadie en tu sitio en este momento.'
        ) : (
          <>
            <span className="font-semibold text-ink dark:text-surface/90">{n}</span> {n === 1 ? 'persona' : 'personas'} en tu sitio ahora.
          </>
        )}
      </p>
    </section>
  );
};
