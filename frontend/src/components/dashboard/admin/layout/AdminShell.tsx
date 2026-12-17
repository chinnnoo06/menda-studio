import type { ReactNode } from 'react';
import type { TAdminMe } from '@/types/admin';
import { SidebarBackdrop } from '@/components/dashboard/layout/SidebarBackdrop';
import { AdminHeader } from './AdminHeader';
import { AdminSidebar } from './AdminSidebar';

/** Marco del admin de Menda: el mismo menú lateral y header del panel, con los colores de Menda. */
export const AdminShell = ({ admin, children }: { admin: TAdminMe; children: ReactNode }) => (
  <div className="flex h-screen overflow-hidden">
    <a href="#contenido" className="sr-only focus:not-sr-only">
      Ir al contenido
    </a>
    <SidebarBackdrop />
    <AdminSidebar />
    <div className="relative flex flex-1 flex-col overflow-x-hidden overflow-y-auto">
      <AdminHeader admin={admin} />
      <main id="contenido" className="flex-1">
        {children}
      </main>
    </div>
  </div>
);
