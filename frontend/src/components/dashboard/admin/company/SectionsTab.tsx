import { useState } from 'react';
import { cn } from '@/utils/cn';
import type { TCompanyDetail, TSiteSection } from '@/types/admin';
import { focusFirstError } from '@/utils/adminValidation';
import { IconPlus } from '@/components/dashboard/icons/icons';
import { ActionButton } from '@/components/dashboard/ui/buttons/ActionButton';
import { BUTTON_ICON } from '@/components/dashboard/ui/buttons/styles';
import { Card } from '@/components/dashboard/ui/Card';
import { EmptyState } from '@/components/dashboard/ui/EmptyState';
import { Checkbox } from '@/components/dashboard/ui/form/Checkbox';
import { SaveFooter } from './SaveFooter';
import { SectionRow } from './SectionRow';
import { sectionErrors } from './sectionRows';
import { useSave } from './useSave';

const NO_ERRORS = { name: undefined, pathPrefix: undefined };

/** Pestaña "Secciones del sitio": cómo se agrupan las rutas y si la empresa tiene la pantalla de Blog. */
export const SectionsTab = ({ company, saveFails }: { company: TCompanyDetail; saveFails: boolean }) => {
  const [sections, setSections] = useState<TSiteSection[]>(() => [...company.siteSections].sort((a, b) => a.sortOrder - b.sortOrder));
  const [hasBlog, setHasBlog] = useState(company.hasBlog);
  const [nextId, setNextId] = useState(-1);
  const [attempted, setAttempted] = useState(false);
  const { saving, saved, error, save, changed } = useSave(saveFails);
  const hasErrors = sections.some((s) => Object.values(sectionErrors(s, sections)).some(Boolean));
  const blogPath = sections.find((s) => s.pathPrefix.startsWith('/blog'))?.pathPrefix ?? '/blog';

  const move = (i: number, d: -1 | 1) => {
    setSections((x) => {
      const y = [...x];
      [y[i], y[i + d]] = [y[i + d], y[i]];
      return y;
    });
    changed();
  };

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setAttempted(true);
    if (hasErrors) {
      focusFirstError();
      return;
    }
    // Aquí irán POST, PATCH y DELETE en /admin/companies/:companyId/sections (sortOrder sale del
    // orden de la lista) y el cambio de hasBlog de la empresa.
    save(() => setSections((x) => x.map((s, i) => ({ ...s, sortOrder: i + 1 }))));
  };

  return (
    <form noValidate onSubmit={submit} aria-busy={saving} onChange={changed}>
      <div className="grid grid-cols-12 gap-4 md:gap-6">
        <Card
          title="Secciones del sitio"
          meaning="Agrupan las páginas para que el cliente vea Productos o Soluciones en lugar de cientos de rutas. Cada página entra en la sección de ruta más larga que coincida: /productos agrupa /productos/… pero no /productos-nuevos."
          actions={
            <ActionButton
              variant="secondary"
              width="responsive"
              onClick={() => {
                setSections((x) => [...x, { id: nextId, name: '', pathPrefix: '/', sortOrder: x.length + 1, countsAsInterest: false }]);
                setNextId((n) => n - 1);
                changed();
              }}
              className="shrink-0"
            >
              <IconPlus className={cn(BUTTON_ICON, 'size-5 lg:size-5')} />
              Agregar sección
            </ActionButton>
          }
        >
          {sections.length === 0 ? (
            <EmptyState>Todavía no hay secciones. Sin ellas, las páginas salen una por una y el embudo no tiene el paso &quot;Se interesó&quot;.</EmptyState>
          ) : (
            <ul className="divide-y divide-cloud border-t border-cloud pt-5 dark:divide-ink dark:border-ink">
              {sections.map((s, i) => (
                <SectionRow
                  key={s.id}
                  section={s}
                  errors={attempted ? sectionErrors(s, sections) : NO_ERRORS}
                  onChange={(n) => setSections((x) => x.map((o) => (o.id === s.id ? n : o)))}
                  onMove={(d) => move(i, d)}
                  onRemove={() => {
                    setSections((x) => x.filter((o) => o.id !== s.id));
                    changed();
                  }}
                  first={i === 0}
                  last={i === sections.length - 1}
                />
              ))}
            </ul>
          )}
        </Card>

        <Card title="Blog" meaning="Muestra la pantalla de Blog en el panel: vistas, artículos más leídos y de dónde llegan.">
          <label className="flex cursor-pointer items-start gap-3 text-sm text-charcoal dark:text-haze lg:text-sm">
            <Checkbox checked={hasBlog} onChange={(e) => setHasBlog(e.target.checked)} />
            <span>
              <span className="block font-medium">Mostrar la pantalla de Blog</span>
              <span className="mt-0.5 block text-xs text-steel dark:text-haze lg:text-xs">
                Cuenta los artículos de las rutas que empiezan con <code className="font-mono">{blogPath}</code>.
              </span>
            </span>
          </label>
        </Card>
      </div>
      <SaveFooter saving={saving} saved={saved} error={error} />
    </form>
  );
};
