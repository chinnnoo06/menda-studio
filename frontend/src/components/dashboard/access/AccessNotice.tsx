import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';
import { IconAlert, IconInfo } from '@/components/dashboard/icons/icons';

const TONE = {
  error: 'border-line-strong bg-mist text-ink dark:border-charcoal dark:bg-surface/3 dark:text-surface/90',
  info: 'border-transparent bg-mist text-charcoal dark:bg-surface/3 dark:text-haze',
} as const;

/** Mensaje arriba del formulario: un error de la API o un aviso. Gris, nunca rojo. */
export const AccessNotice = ({ tone = 'error', children }: { tone?: keyof typeof TONE; children: ReactNode }) => {
  const Icon = tone === 'error' ? IconAlert : IconInfo;
  return (
    <div role={tone === 'error' ? 'alert' : 'status'} className={cn('mb-5 flex items-start gap-2.5 rounded-xl border px-3.5 py-3 text-sm lg:text-sm', TONE[tone])}>
      <span className="mt-px shrink-0">
        <Icon className="size-5 lg:size-5" />
      </span>
      <span>{children}</span>
    </div>
  );
};
