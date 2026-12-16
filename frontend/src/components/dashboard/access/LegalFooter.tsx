import { PRIVACY_NOTICE, TERMS } from '@/utils/data/access/legal';
import { LegalLink } from './LegalLink';

/** Aviso de privacidad y términos en una sola línea chica, al pie del formulario. */
export const LegalFooter = () => (
  <footer className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-xs text-steel dark:text-haze [&_button]:font-normal [&_button]:text-steel [&_button]:no-underline [&_button:hover]:text-ink dark:[&_button]:text-haze dark:[&_button:hover]:text-surface/90 lg:text-xs">
    <LegalLink title="Aviso de privacidad" document={PRIVACY_NOTICE.privacyNotice}>
      Aviso de privacidad
    </LegalLink>
    <span className="h-3 w-px bg-line-strong dark:bg-charcoal" aria-hidden="true" />
    <LegalLink title="Términos y condiciones" document={TERMS.termsOfService}>
      Términos
    </LegalLink>
    <span className="h-3 w-px bg-line-strong dark:bg-charcoal" aria-hidden="true" />
    <span>© 2026 Menda Studio</span>
  </footer>
);
