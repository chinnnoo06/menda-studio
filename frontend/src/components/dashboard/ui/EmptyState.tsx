import type { ReactNode } from 'react';

/** Texto centrado cuando una lista o tabla no tiene filas. */
export const EmptyState = ({ children }: { children: ReactNode }) => <p className="py-8 text-center text-sm text-steel dark:text-haze lg:text-sm">{children}</p>;
