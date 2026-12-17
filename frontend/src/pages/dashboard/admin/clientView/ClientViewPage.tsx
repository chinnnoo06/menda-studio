import { useOutletContext, useParams } from 'react-router';
import type { TCompanyDetail } from '@/types/admin';
import { CLIENT_VIEW_TITLES, readClientViewScreen } from '@/utils/data/admin/clientView';
import { getBlog } from '@/utils/data/panel/blog';
import { getContacts } from '@/utils/data/panel/contacts';
import { readExample } from '@/utils/data/panel/examples';
import { getGoogle } from '@/utils/data/panel/google';
import { getRealtime, getSummary } from '@/utils/data/panel/summary';
import { usePanelExample } from '@/utils/data/panel/useExample';
import { getVisits } from '@/utils/data/panel/visits';
import { Blog } from '@/components/dashboard/blog/Blog';
import { BlogSkeleton } from '@/components/dashboard/blog/BlogSkeleton';
import { Contacts } from '@/components/dashboard/contacts/Contacts';
import { ContactsScreenSkeleton } from '@/components/dashboard/contacts/ContactsScreenSkeleton';
import { Google } from '@/components/dashboard/google/Google';
import { GoogleSkeleton } from '@/components/dashboard/google/GoogleSkeleton';
import { Summary } from '@/components/dashboard/summary/Summary';
import { SummarySkeleton } from '@/components/dashboard/summary/SummarySkeleton';
import { Visits } from '@/components/dashboard/visits/Visits';
import { VisitsSkeleton } from '@/components/dashboard/visits/VisitsSkeleton';

/** "Ver como cliente": las mismas pantallas del panel con los datos de esa empresa. */
export const ClientViewPage = () => {
  const company = useOutletContext<TCompanyDetail>();
  const screen = readClientViewScreen(useParams().screen, company.hasBlog) ?? 'resumen';
  const { period, example: requested, loading } = usePanelExample();
  // Aquí irán las rutas de analítica del admin (GET /admin/companies/:companyId/analytics/…). Mientras,
  // los datos son los de ejemplo del panel; sin ninguna fuente conectada se ve como la vería el cliente: sin datos.
  const noSources = company.dataSources.every((s) => s.status === 'off');
  const example = requested ?? (noSources ? readExample('sin-conectar') : null);

  const content = () => {
    switch (screen) {
      case 'resumen':
        return loading ? <SummarySkeleton /> : <Summary summary={getSummary(period, example)} realtime={getRealtime(example)} />;
      case 'google':
        return loading ? <GoogleSkeleton /> : <Google data={getGoogle(period, example)} />;
      case 'visitas':
        return loading ? <VisitsSkeleton /> : <Visits data={getVisits(period, example)} />;
      case 'contactos':
        return loading ? <ContactsScreenSkeleton /> : <Contacts data={getContacts(period, example)} />;
      case 'blog':
        return loading ? <BlogSkeleton /> : <Blog data={getBlog(period, example)} />;
    }
  };

  return (
    <>
      <title>{`${CLIENT_VIEW_TITLES[screen]} de ${company.name} | Admin de Menda`}</title>
      {content()}
    </>
  );
};
