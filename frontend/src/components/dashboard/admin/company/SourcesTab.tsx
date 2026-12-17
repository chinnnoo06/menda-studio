import { useState } from 'react';
import type { TCompanyDetail, TDataSource } from '@/types/admin';
import { SERVICE_ACCOUNT } from '@/utils/data/admin/company';
import { CopyButton } from '@/components/dashboard/ui/buttons/CopyButton';
import { Card } from '@/components/dashboard/ui/Card';
import { SaveFooter } from './SaveFooter';
import { SourceBadge } from './SourceBadge';
import { SourceCard, type TEditableSource } from './SourceCard';
import { useSave } from './useSave';

const identifierError = (type: TEditableSource, value: string): string | undefined => {
  const v = value.trim();
  if (!v) return undefined; // Vacía = sin conectar.
  if (type === 'ga4') return /^\d{6,12}$/.test(v) ? undefined : 'El ID de propiedad son solo números, sin "G-" ni letras.';
  return /^sc-domain:[a-z0-9.-]+\.[a-z]{2,}$/i.test(v) || /^https?:\/\/[^\s]+\/$/i.test(v) ? undefined : 'Usa sc-domain:empresa.com.mx o la URL completa terminada en /.';
};

type TSourcesTabProps = { company: TCompanyDetail; testFails: boolean; saveFails: boolean };

/** Pestaña "Fuentes": de dónde salen los datos del panel. En la fase 1, GA4 y Search Console. */
export const SourcesTab = ({ company, testFails, saveFails }: TSourcesTabProps) => {
  const initial = (type: TEditableSource): TDataSource =>
    company.dataSources.find((s) => s.type === type) ?? { type, identifier: null, status: 'off', lastError: null, lastTestedAt: null };
  const [sources, setSources] = useState<Record<TEditableSource, TDataSource>>({ ga4: initial('ga4'), gsc: initial('gsc') });
  const [values, setValues] = useState<Record<TEditableSource, string>>({ ga4: sources.ga4.identifier ?? '', gsc: sources.gsc.identifier ?? '' });
  const [attempted, setAttempted] = useState(false);
  const { saving, saved, error, save, changed } = useSave(saveFails);

  const errors = { ga4: identifierError('ga4', values.ga4), gsc: identifierError('gsc', values.gsc) };

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setAttempted(true);
    if (errors.ga4 || errors.gsc) return;
    // Aquí irá PUT /admin/companies/:companyId/sources/:type por cada fuente que cambió.
    save(() => undefined);
  };

  return (
    <form noValidate onSubmit={submit} aria-busy={saving} onChange={changed}>
      <div className="grid grid-cols-12 gap-4 md:gap-6">
        <Card
          title="Cuenta de servicio"
          meaning="El panel lee Analytics y Search Console con esta cuenta de Google. Agrégala como Lector en la propiedad de GA4 y como usuario en Search Console antes de probar."
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <code className="min-w-0 flex-1 truncate rounded-[10px] border border-line bg-mist px-4 py-2.5 text-sm text-ink dark:border-ink dark:bg-surface/3 dark:text-surface/90 lg:text-sm">{SERVICE_ACCOUNT}</code>
            <CopyButton text={SERVICE_ACCOUNT} label="Copiar correo" width="responsive" />
          </div>
        </Card>
        {(['ga4', 'gsc'] as const).map((type) => (
          <SourceCard
            key={type}
            type={type}
            source={sources[type]}
            value={values[type]}
            onChange={(v) => setValues((x) => ({ ...x, [type]: v }))}
            error={attempted ? errors[type] : undefined}
            testFails={testFails}
            onTested={(s) => setSources((x) => ({ ...x, [type]: s }))}
          />
        ))}
        <Card title="PostHog" meaning="Qué hacen dentro del sitio. Se conecta en una fase siguiente; por ahora el panel no lo usa." actions={<SourceBadge status="off" />}>
          <p className="text-sm text-steel dark:text-haze lg:text-sm">Cuando se active, aquí irá el ID del proyecto.</p>
        </Card>
      </div>
      <SaveFooter saving={saving} saved={saved} error={error} />
    </form>
  );
};
