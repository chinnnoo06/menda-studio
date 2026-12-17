import type { TSiteSection } from '@/types/admin';

const PATH = /^\/[a-z0-9\-_/]*$/;

export const sectionErrors = (section: TSiteSection, all: TSiteSection[]) => {
  const path = section.pathPrefix.trim();
  return {
    name: section.name.trim() ? undefined : 'Escribe el nombre que verá el cliente.',
    pathPrefix: !PATH.test(path)
      ? 'Empieza con / y usa minúsculas, números y guiones, por ejemplo /productos.'
      : all.some((o) => o !== section && o.pathPrefix.trim() === path)
        ? 'Esa ruta ya está en otra sección.'
        : undefined,
  };
};

export type TSectionErrors = ReturnType<typeof sectionErrors>;
