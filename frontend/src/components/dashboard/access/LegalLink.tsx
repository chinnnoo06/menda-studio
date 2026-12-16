import { useRef, type ReactNode } from 'react';
import type { TLegalDocument } from '@/types/auth';
import { legalDate } from '@/utils/data/access/legal';
import { SectionTitle } from '@/components/dashboard/ui/SectionTitle';

type TLegalLinkProps = { title: string; document: TLegalDocument; children: ReactNode };

/**
 * Enlace que abre un documento legal (términos o aviso de privacidad) en una ventana,
 * sin salir del formulario. Usa <dialog>: el navegador se encarga del foco y de cerrarla con Esc.
 */
export const LegalLink = ({ title, document, children }: TLegalLinkProps) => {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = `legal-${document.id}-${title}`;
  return (
    <>
      <button type="button" onClick={() => dialog.current?.showModal()} className="font-medium text-ink underline underline-offset-4 hover:text-night dark:text-surface/90 dark:hover:text-surface">
        {children}
      </button>
      <dialog
        ref={dialog}
        aria-labelledby={titleId}
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        className="m-auto max-h-[85dvh] w-[calc(100%-2rem)] max-w-xl rounded-2xl border border-line bg-surface p-0 text-charcoal shadow-theme-xl backdrop:bg-night/50 backdrop:backdrop-blur-xs dark:border-ink dark:bg-night dark:text-haze"
      >
        <div className="flex max-h-[85dvh] flex-col">
          <div className="flex items-start justify-between gap-4 border-b border-cloud px-5 py-4 sm:px-6 dark:border-ink">
            <div>
              <SectionTitle as="h2" size="section" id={titleId}>
                {title}
              </SectionTitle>
              <p className="mt-0.5 text-xs text-steel dark:text-haze lg:text-xs">
                Versión {document.version} · vigente desde el {legalDate.format(new Date(document.publishedAt))}
              </p>
            </div>
            <button
              type="button"
              onClick={() => dialog.current?.close()}
              aria-label="Cerrar"
              className="flex size-9 shrink-0 items-center justify-center rounded-lg text-steel hover:bg-cloud hover:text-ink dark:text-haze dark:hover:bg-surface/5 dark:hover:text-surface/90"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>
          </div>
          <div className="space-y-4 overflow-y-auto px-5 py-5 text-sm leading-6 sm:px-6 lg:text-sm">
            {document.content.split('\n\n').map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>
        </div>
      </dialog>
    </>
  );
};
