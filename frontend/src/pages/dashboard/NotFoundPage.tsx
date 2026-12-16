import { GridDecoration } from '@/components/dashboard/errors/GridDecoration';
import { Illustration404 } from '@/components/dashboard/errors/Illustration404';
import { LinkButton } from '@/components/dashboard/ui/buttons/LinkButton';
import { SectionTitle } from '@/components/dashboard/ui/SectionTitle';

/**
 * 404 de toda la app: rutas que no existen y empresas, pantallas o enlaces a los que la
 * persona no tiene acceso. Nunca dice si algo existe o no: solo que no está aquí.
 */
export const NotFoundPage = () => (
  <main className="relative z-1 flex min-h-dvh flex-col items-center justify-center overflow-hidden p-6">
    <title>No encontramos esta página | Menda Panel</title>
    <GridDecoration className="absolute top-0 right-0 -z-1 h-auto w-full max-w-62.5 text-haze xl:max-w-112.5" />
    <GridDecoration className="absolute bottom-0 left-0 -z-1 h-auto w-full max-w-62.5 rotate-180 text-haze xl:max-w-112.5" />
    <div className="mx-auto w-full max-w-60.5 text-center sm:max-w-118">
      <SectionTitle className="mb-8 text-2xl font-bold lg:text-2xl xl:text-[64px]">ERROR</SectionTitle>
      <Illustration404 className="h-auto w-full text-brand-primary dark:text-haze" />
      <p className="mt-10 mb-6 text-base text-charcoal sm:text-lg dark:text-haze">No encontramos la página que buscas. Puede que el enlace esté mal escrito o que ya no exista.</p>
      <LinkButton href="/" variant="secondary" className="bg-surface px-5 py-3.5">
        Volver al inicio
      </LinkButton>
    </div>
    <p className="absolute bottom-6 left-1/2 -translate-x-1/2 text-center text-sm whitespace-nowrap text-steel dark:text-haze lg:text-sm">© 2026 · Menda Studio</p>
  </main>
);
