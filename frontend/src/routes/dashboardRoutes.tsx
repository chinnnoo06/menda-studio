import { Navigate, type RouteObject } from 'react-router';
import { ClientPanelLayout } from '@/layouts/ClientPanelLayout';
import { DashboardRootLayout } from '@/layouts/DashboardRootLayout';
import { BlogPage } from '@/pages/dashboard/blog/BlogPage';
import { ConnectionsPage } from '@/pages/dashboard/connections/ConnectionsPage';
import { ContactsPage } from '@/pages/dashboard/contacts/ContactsPage';
import { GooglePage } from '@/pages/dashboard/google/GooglePage';
import { NotFoundPage } from '@/pages/dashboard/NotFoundPage';
import { ProfilePage } from '@/pages/dashboard/profile/ProfilePage';
import { SummaryPage } from '@/pages/dashboard/summary/SummaryPage';
import { VisitsPage } from '@/pages/dashboard/visits/VisitsPage';

// Rutas del dashboard (ver ../panel-menda-diseno/referencias/rutas-panel.md).
// Sin protección de sesión todavía: fase de diseño.
export const dashboardRoutes: RouteObject[] = [
  {
    element: <DashboardRootLayout />,
    children: [
      {
        path: '/panel',
        element: <ClientPanelLayout />,
        children: [
          { index: true, element: <Navigate to="/panel/resumen" replace /> },
          { path: 'resumen', element: <SummaryPage /> },
          { path: 'google', element: <GooglePage /> },
          { path: 'visitas', element: <VisitsPage /> },
          { path: 'contactos', element: <ContactsPage /> },
          { path: 'blog', element: <BlogPage /> },
          { path: 'conexiones', element: <ConnectionsPage /> },
          { path: 'perfil', element: <ProfilePage /> },
        ],
      },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
];
