import { useEffect, useId, useRef, useState } from 'react';
import { useNavigate } from 'react-router';
import type { TBrandColors } from '@/types/analytics';
import { colorError, domainError, focusFirstError, normalizeDomain } from '@/utils/adminValidation';
import { COMPANY_CREATED, CREATE_ERROR, DOMAIN_IN_USE, MENDA_COLORS, type TNewCompanyExample } from '@/utils/data/admin/newCompany';
import { AccessNotice } from '@/components/dashboard/access/AccessNotice';
import { Screen } from '@/components/dashboard/layout/Screen';
import { ActionButton } from '@/components/dashboard/ui/buttons/ActionButton';
import { LinkButton } from '@/components/dashboard/ui/buttons/LinkButton';
import { Card } from '@/components/dashboard/ui/Card';
import type { TBrandErrors, TBrandForm } from '../brand/brandForm';
import { BrandFields } from '../brand/BrandFields';
import { BrandPreview } from '../brand/BrandPreview';
import { CompanyDataFields, type TCompanyData } from './CompanyDataFields';

/** Los colores que no se cambiaron van en null: así el backend pone los suyos por defecto. */
const brandColors = (b: TBrandForm): TBrandColors => {
  const c = (k: keyof TBrandColors) => (b[k].trim().toUpperCase() === MENDA_COLORS[k] ? null : b[k].trim().toUpperCase());
  return { primaryColor: c('primaryColor'), secondaryColor: c('secondaryColor'), accentColor: c('accentColor') };
};

/**
 * Alta de empresa: datos, logos y colores, con la vista previa del panel en vivo. La API no
 * devuelve el id de la empresa creada, así que al crearla regresa a la lista con un aviso.
 */
export const NewCompanyForm = ({ example }: { example: TNewCompanyExample | null }) => {
  const id = useId();
  const navigate = useNavigate();
  const [data, setData] = useState<TCompanyData>({ name: '', domain: '', plan: 'panel' });
  const [hasBlog, setHasBlog] = useState(false);
  const [brand, setBrand] = useState<TBrandForm>({ logoLight: null, logoDark: null, ...MENDA_COLORS });
  const [attempted, setAttempted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [apiDomainError, setApiDomainError] = useState<string | null>(null);
  const notice = useRef<HTMLDivElement>(null);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  // El aviso va arriba del formulario y el botón abajo: se lleva a la vista al aparecer.
  useEffect(() => {
    if (error) notice.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, [error]);

  const errors = { name: data.name.trim() ? undefined : 'Escribe el nombre de la empresa.', domain: domainError(data.domain) };
  const brandErrors: TBrandErrors = { primaryColor: colorError(brand.primaryColor), secondaryColor: colorError(brand.secondaryColor), accentColor: colorError(brand.accentColor) };
  const hasErrors = Object.values({ ...errors, ...brandErrors }).some(Boolean);

  function create(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setAttempted(true);
    if (hasErrors) {
      focusFirstError();
      return;
    }
    setSending(true);
    setError(null);
    setApiDomainError(null);
    // Aquí irá POST /admin/companies en multipart/form-data: estos datos como texto, los logos
    // (brand.logoLight.file y brand.logoDark.file) y dataSources, conversionDefinitions y siteSections vacíos.
    console.info('POST /admin/companies', { name: data.name.trim(), domain: normalizeDomain(data.domain), plan: data.plan, hasBlog, branding: brandColors(brand) });
    timer.current = window.setTimeout(() => {
      if (example === 'dominio-en-uso') {
        setSending(false);
        setApiDomainError(`${DOMAIN_IN_USE.message}.`);
        document.getElementById(`${id}-form`)?.querySelectorAll<HTMLInputElement>('input')[1]?.focus();
      } else if (example === 'error') {
        setSending(false);
        setError(`${CREATE_ERROR.message}. Revisa tu conexión y vuelve a intentar; no se guardó nada.`);
      } else {
        navigate('/admin/empresas', { state: { notice: COMPANY_CREATED.message } });
      }
    }, 700);
  }

  return (
    <Screen title="Agregar empresa" subtitle="Sus datos y su marca. Las fuentes, los contactos y el acceso del cliente se configuran después." withoutBottomNav>
      <form id={`${id}-form`} noValidate onSubmit={create} aria-busy={sending} className="col-span-12">
        <div ref={notice}>{error && <AccessNotice>{error}</AccessNotice>}</div>
        <div className="grid grid-cols-12 gap-4 md:gap-6">
          <div className="col-span-12 flex flex-col gap-4 md:gap-6 xl:col-span-7">
            <Card title="Datos" meaning="Cómo se llama la empresa y qué sitio medimos.">
              <CompanyDataFields
                value={data}
                onChange={(v) => {
                  if (v.domain !== data.domain) setApiDomainError(null);
                  setData(v);
                }}
                errors={{ name: attempted ? errors.name : undefined, domain: apiDomainError ?? (attempted ? errors.domain : undefined) }}
                blog={{ value: hasBlog, onChange: setHasBlog }}
              />
            </Card>
            <Card title="Marca" meaning="El panel del cliente usa su logo y sus colores. Si no los cambias, se queda con los de Menda.">
              <BrandFields value={brand} onChange={setBrand} errors={attempted ? brandErrors : {}} />
            </Card>
          </div>
          <div className="col-span-12 xl:col-span-5">
            <Card title="Vista previa" className="xl:sticky xl:top-28">
              <BrandPreview name={data.name} domain={normalizeDomain(data.domain)} brand={brand} />
            </Card>
          </div>
        </div>

        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <LinkButton href="/admin/empresas" variant="secondary" width="responsive">
            Cancelar
          </LinkButton>
          <ActionButton type="submit" width="responsive" loading={sending} loadingText="Creando…">
            Crear empresa
          </ActionButton>
        </div>
      </form>
    </Screen>
  );
};
