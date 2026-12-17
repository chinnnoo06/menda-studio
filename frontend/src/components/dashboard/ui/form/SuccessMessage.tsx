import type { ReactNode } from 'react';
import { IconCheck } from '@/components/dashboard/icons/icons';

/** Confirmación en verde después de guardar. */
export const SuccessMessage = ({ children }: { children: ReactNode }) => (
  <p role="status" className="flex items-center gap-2 text-sm text-success-600 dark:text-success-500 lg:text-sm">
    <IconCheck className="size-4 lg:size-4" />
    {children}
  </p>
);
