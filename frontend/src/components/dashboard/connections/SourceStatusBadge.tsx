import { cn } from '@/utils/cn';
import type { TSourceStatus } from '@/types/analytics';
import { IconAlert, IconCheck, IconDisconnected, type TIcon } from '@/components/dashboard/icons/icons';

const STATUS: Record<TSourceStatus, { text: string; className: string; Icon: TIcon }> = {
  ok: { text: 'Conectada', className: 'bg-success-50 text-success-600 dark:bg-success-500/15 dark:text-success-500', Icon: IconCheck },
  error: { text: 'Con problemas', className: 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-400', Icon: IconAlert },
  off: { text: 'Sin conectar', className: 'bg-cloud text-steel-dark dark:bg-surface/5 dark:text-haze', Icon: IconDisconnected },
};

/** Estado de una fuente de datos: conectada, con problemas o sin conectar. */
export const SourceStatusBadge = ({ status }: { status: TSourceStatus }) => {
  const { text, className, Icon } = STATUS[status];
  return (
    <span className={cn('inline-flex h-6 items-center gap-1.5 rounded-lg px-2.5 text-sm font-medium whitespace-nowrap lg:text-sm', className)}>
      <Icon className="size-3.5 lg:size-3.5" />
      {text}
    </span>
  );
};
