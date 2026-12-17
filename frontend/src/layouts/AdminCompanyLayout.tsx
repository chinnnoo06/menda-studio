import { useParams } from 'react-router';
import { companyFromParam } from '@/utils/data/admin/company';
import { NotFoundPage } from '@/pages/dashboard/NotFoundPage';
import { AdminLayout } from './AdminLayout';

/** La configuración de una empresa: si el id no existe, la página 404 completa (sin el marco del admin). */
export const AdminCompanyLayout = () => (companyFromParam(useParams().companyId) ? <AdminLayout /> : <NotFoundPage />);
