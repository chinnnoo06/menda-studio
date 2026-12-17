import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

const BADGE_TONE = {
  gray: 'bg-cloud text-charcoal dark:bg-surface/5 dark:text-line-strong',
  green: 'bg-success-50 text-success-600 dark:bg-success-500/15 dark:text-success-500',
  amber: 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-400',
} as const;

export type TBadgeTone = keyof typeof BADGE_TONE;

/** Insignia de estado (empresa, fuente, invitación, cuenta). Nunca en rojo. */
export const Badge = ({ tone = 'gray', children }: { tone?: TBadgeTone; children: ReactNode }) => (
  <span className={cn('inline-flex h-6 items-center gap-1.5 rounded-lg px-2.5 text-sm font-medium whitespace-nowrap lg:text-sm', BADGE_TONE[tone])}>{children}</span>
);
