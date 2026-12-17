import { Outlet } from 'react-router';
import { ADMIN } from '@/utils/data/admin/account';
import { AdminShell } from '@/components/dashboard/admin/layout/AdminShell';

/** Las pantallas del admin con su menú. "Ver como cliente" queda fuera: usa el marco del panel. */
export const AdminLayout = () => (
  <AdminShell admin={ADMIN}>
    <Outlet />
  </AdminShell>
);
