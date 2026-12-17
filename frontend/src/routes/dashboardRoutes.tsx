import { Navigate, type RouteObject } from 'react-router';
import { AcceptLegalPage } from '@/pages/dashboard/access/AcceptLegalPage';
import { ActivateAccountPage } from '@/pages/dashboard/access/ActivateAccountPage';
import { CompanyPausedPage } from '@/pages/dashboard/access/CompanyPausedPage';
import { ConfirmEmailPage } from '@/pages/dashboard/access/ConfirmEmailPage';
import { ForgotPasswordPage } from '@/pages/dashboard/access/ForgotPasswordPage';
import { LoginPage } from '@/pages/dashboard/access/LoginPage';
import { ResetPasswordPage } from '@/pages/dashboard/access/ResetPasswordPage';
import { AdminCompanyLayout } from '@/layouts/AdminCompanyLayout';
import { AdminLayout } from '@/layouts/AdminLayout';
import { ClientPanelLayout } from '@/layouts/ClientPanelLayout';
import { ClientViewLayout } from '@/layouts/ClientViewLayout';
import { AdminAccountPage } from '@/pages/dashboard/admin/account/AdminAccountPage';
import { ClientViewPage } from '@/pages/dashboard/admin/clientView/ClientViewPage';
import { CompaniesPage } from '@/pages/dashboard/admin/companies/CompaniesPage';
import { CompanyDetailPage } from '@/pages/dashboard/admin/companies/CompanyDetailPage';
import { NewCompanyPage } from '@/pages/dashboard/admin/companies/NewCompanyPage';
import { InvitationsPage } from '@/pages/dashboard/admin/invitations/InvitationsPage';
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
      // Acceso del cliente (sin sesión) y estados de la cuenta y la empresa.
      { path: '/iniciar-sesion', element: <LoginPage account="owner" /> },
      { path: '/activar-cuenta', element: <ActivateAccountPage /> },
      { path: '/verificar-correo', element: <ConfirmEmailPage account="owner" type="verify" /> },
      { path: '/olvide-mi-contrasena', element: <ForgotPasswordPage account="owner" /> },
      { path: '/restablecer-contrasena', element: <ResetPasswordPage account="owner" /> },
      { path: '/confirmar-correo', element: <ConfirmEmailPage account="owner" type="change" /> },
      { path: '/aceptar-terminos', element: <AcceptLegalPage /> },
      { path: '/empresa-en-pausa', element: <CompanyPausedPage /> },
      // Acceso del admin: sin enlace visible desde el del cliente.
      { path: '/admin/iniciar-sesion', element: <LoginPage account="admin" /> },
      { path: '/admin/olvide-mi-contrasena', element: <ForgotPasswordPage account="admin" /> },
      { path: '/admin/restablecer-contrasena', element: <ResetPasswordPage account="admin" /> },
      { path: '/admin/confirmar-correo', element: <ConfirmEmailPage account="admin" type="change" /> },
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
      // Admin: las pantallas con su menú y "Ver como cliente" con el marco del panel.
      {
        path: '/admin',
        element: <AdminLayout />,
        children: [
          { index: true, element: <Navigate to="/admin/empresas" replace /> },
          { path: 'empresas', element: <CompaniesPage /> },
          { path: 'empresas/nueva', element: <NewCompanyPage /> },
          { path: 'invitaciones', element: <InvitationsPage /> },
          { path: 'mi-cuenta', element: <AdminAccountPage /> },
        ],
      },
      {
        path: '/admin/empresas/:companyId',
        element: <AdminCompanyLayout />,
        children: [{ index: true, element: <CompanyDetailPage /> }],
      },
      {
        path: '/admin/empresas/:companyId/panel',
        element: <ClientViewLayout />,
        children: [
          { index: true, element: <Navigate to="resumen" replace /> },
          { path: ':screen', element: <ClientViewPage /> },
        ],
      },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
];
