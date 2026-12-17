import type { TLegalDocument } from '@/types/auth';
import { legalDate } from '@/utils/data/access/legal';
import { LegalLink } from './LegalLink';

/** Un documento legal nuevo en la lista de "aceptar términos", con su versión y el enlace para leerlo. */
export const LegalDocumentItem = ({ title, document }: { title: string; document: TLegalDocument }) => (
  <li className="flex items-center justify-between gap-4 rounded-xl border border-line px-4 py-3 dark:border-ink">
    <div className="min-w-0">
      <p className="text-sm font-medium text-ink dark:text-surface/90 lg:text-sm">{title}</p>
      <p className="mt-0.5 text-xs text-steel dark:text-haze lg:text-xs">
        Versión {document.version} · desde el {legalDate.format(new Date(document.publishedAt))}
      </p>
    </div>
    <span className="shrink-0 text-sm lg:text-sm">
      <LegalLink title={title} document={document}>
        Leer
      </LegalLink>
    </span>
  </li>
);
