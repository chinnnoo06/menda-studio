import { getContacts } from '@/utils/data/panel/contacts';
import { usePanelExample } from '@/utils/data/panel/useExample';
import { Contacts } from '@/components/dashboard/contacts/Contacts';
import { ContactsScreenSkeleton } from '@/components/dashboard/contacts/ContactsScreenSkeleton';

export const ContactsPage = () => {
  const { period, example, loading } = usePanelExample();
  return (
    <>
      <title>Contactos | Menda Panel</title>
      {loading ? <ContactsScreenSkeleton /> : <Contacts data={getContacts(period, example)} />}
    </>
  );
};
