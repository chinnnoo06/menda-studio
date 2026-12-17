import { useState } from 'react';
import type { TCompanyDetail } from '@/types/admin';
import { colorError, domainError, focusFirstError, normalizeDomain } from '@/utils/adminValidation';
import { MENDA_COLORS } from '@/utils/data/admin/newCompany';
import { Card } from '@/components/dashboard/ui/Card';
import type { TBrandErrors, TBrandForm } from '../brand/brandForm';
import { BrandFields } from '../brand/BrandFields';
import { BrandPreview } from '../brand/BrandPreview';
import { CompanyDataFields, type TCompanyData } from '../companies/CompanyDataFields';
import { SaveFooter } from './SaveFooter';
import { Suspension } from './Suspension';
import { useSave } from './useSave';

const fileName = (url: string) => url.split('/').pop() ?? url;

/** Pestaña "Datos y marca": datos, logos y colores con la vista previa, y suspender o reactivar. */
export const DataTab = ({ company, saveFails }: { company: TCompanyDetail; saveFails: boolean }) => {
  const b = company.branding;
  const [data, setData] = useState<TCompanyData>({ name: company.name, domain: company.domain, plan: company.plan });
  const [brand, setBrand] = useState<TBrandForm>({
    logoLight: b.logoLight ? { url: b.logoLight, name: fileName(b.logoLight) } : null,
    logoDark: b.logoDark ? { url: b.logoDark, name: fileName(b.logoDark) } : null,
    primaryColor: b.primaryColor ?? MENDA_COLORS.primaryColor,
    secondaryColor: b.secondaryColor ?? MENDA_COLORS.secondaryColor,
    accentColor: b.accentColor ?? MENDA_COLORS.accentColor,
  });
  const [attempted, setAttempted] = useState(false);
  const { saving, saved, error, save, changed } = useSave(saveFails);

  const errors = { name: data.name.trim() ? undefined : 'Escribe el nombre de la empresa.', domain: domainError(data.domain) };
  const brandErrors: TBrandErrors = { primaryColor: colorError(brand.primaryColor), secondaryColor: colorError(brand.secondaryColor), accentColor: colorError(brand.accentColor) };
  const hasErrors = Object.values({ ...errors, ...brandErrors }).some(Boolean);

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setAttempted(true);
    if (hasErrors) {
      focusFirstError();
      return;
    }
    // Aquí irán PATCH /admin/companies/:companyId (datos) y PATCH /admin/companies/:companyId/branding
    // (logos nuevos como archivos y colores).
    save(() => setData((d) => ({ ...d, domain: normalizeDomain(d.domain) })));
  };

  return (
    <div className="flex flex-col gap-4 md:gap-6">
      <form noValidate onSubmit={submit} aria-busy={saving} onChange={changed}>
        <div className="grid grid-cols-12 gap-4 md:gap-6">
          <div className="col-span-12 flex flex-col gap-4 md:gap-6 xl:col-span-7">
            <Card title="Datos" meaning="Cómo se llama la empresa y qué sitio medimos.">
              <CompanyDataFields value={data} onChange={setData} errors={attempted ? errors : {}} />
            </Card>
            <Card title="Marca" meaning="El panel del cliente usa su logo y sus colores.">
              <BrandFields value={brand} onChange={setBrand} errors={attempted ? brandErrors : {}} />
            </Card>
          </div>
          <div className="col-span-12 xl:col-span-5">
            <Card title="Vista previa" className="xl:sticky xl:top-28">
              <BrandPreview name={data.name} domain={normalizeDomain(data.domain)} brand={brand} />
            </Card>
          </div>
        </div>
        <SaveFooter saving={saving} saved={saved} error={error} />
      </form>
      <Suspension company={company} />
    </div>
  );
};
