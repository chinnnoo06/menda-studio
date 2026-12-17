import type { TCompanyListItem } from '@/types/admin';
import { CompanyStatusBadge } from './CompanyStatusBadge';

/** Estado de la empresa y, si está suspendida, el motivo. */
export const CompanyStatus = ({ company: c }: { company: TCompanyListItem }) => (
  <div>
    <CompanyStatusBadge suspended={c.isSuspended} />
    {c.isSuspended && c.suspensionReason && <p className="mt-1 max-w-48 text-xs text-steel dark:text-haze lg:text-xs">{c.suspensionReason}</p>}
  </div>
);
