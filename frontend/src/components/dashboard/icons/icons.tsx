import type { ReactElement, ReactNode } from 'react';

// Iconos del dashboard: los SVG propios del diseño aprobado (excepción a Heroicons, ver CLAUDE.md),
// todos en este archivo como un set. Trazo de 1.5 px sobre lienzo de 24 px, como los del menú del clon.

export type TIconProps = { className?: string };

/** Un icono del dashboard como componente (p. ej. en el menú y en las tarjetas de cifras). */
export type TIcon = (props: TIconProps) => ReactElement;

const IconBase = ({ className, children }: TIconProps & { children: ReactNode }) => (
    <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {children}
    </svg>
);

export const IconSummary = (p: TIconProps) => (
  <IconBase {...p}>
    <path d="M5.5 3.25h4a2.25 2.25 0 012.25 2.25v4a2.25 2.25 0 01-2.25 2.25h-4A2.25 2.25 0 013.25 9.5v-4A2.25 2.25 0 015.5 3.25zM14.5 3.25h4a2.25 2.25 0 012.25 2.25v4a2.25 2.25 0 01-2.25 2.25h-4a2.25 2.25 0 01-2.25-2.25v-4a2.25 2.25 0 012.25-2.25zM5.5 12.25h4a2.25 2.25 0 012.25 2.25v4a2.25 2.25 0 01-2.25 2.25h-4a2.25 2.25 0 01-2.25-2.25v-4a2.25 2.25 0 012.25-2.25zM14.5 12.25h4a2.25 2.25 0 012.25 2.25v4a2.25 2.25 0 01-2.25 2.25h-4a2.25 2.25 0 01-2.25-2.25v-4a2.25 2.25 0 012.25-2.25z" />
  </IconBase>
);

export const IconGoogle = (p: TIconProps) => (
  <IconBase {...p}>
    <path d="M16.25 16.25l4.5 4.5M18.5 10.75a7.75 7.75 0 11-15.5 0 7.75 7.75 0 0115.5 0z" />
  </IconBase>
);

export const IconVisits = (p: TIconProps) => (
  <IconBase {...p}>
    <path d="M14.11 5.1a2.95 2.95 0 110 5.39m1.69 2.73c3.8.22 5.02 2.79 5.42 4.47.18.8-.47 1.46-1.29 1.46h-2.34M11.75 7.8a2.95 2.95 0 11-5.9 0 2.95 2.95 0 015.9 0zM8.75 13.2c4.23 0 5.55 2.73 5.96 4.49.19.8-.47 1.46-1.29 1.46H4.08c-.82 0-1.48-.66-1.29-1.46.41-1.76 1.73-4.49 5.96-4.49z" />
  </IconBase>
);

export const IconContacts = (p: TIconProps) => (
  <IconBase {...p}>
    <path d="M8 9.75h8M8 13.25h5M20.75 11.5c0 4.56-3.92 8.25-8.75 8.25-1.27 0-2.47-.25-3.56-.71L3.25 20.75l1.5-4.12A7.95 7.95 0 013.25 11.5C3.25 6.94 7.17 3.25 12 3.25s8.75 3.69 8.75 8.25z" />
  </IconBase>
);

export const IconBlog = (p: TIconProps) => (
  <IconBase {...p}>
    <path d="M8.5 8.25h7M8.5 12h7M8.5 15.75h4M6.75 3.25h10.5a2 2 0 012 2v13.5a2 2 0 01-2 2H6.75a2 2 0 01-2-2V5.25a2 2 0 012-2z" />
  </IconBase>
);

export const IconConnections = (p: TIconProps) => (
  <IconBase {...p}>
    <path d="M9.75 14.25l4.5-4.5M10.3 6.2l1.06-1.06a4.5 4.5 0 016.36 6.36l-1.06 1.06M13.7 17.8l-1.06 1.06a4.5 4.5 0 01-6.36-6.36l1.06-1.06" />
  </IconBase>
);

export const IconProfile = (p: TIconProps) => (
  <IconBase {...p}>
    <path d="M17.78 19.11v-.26a4.5 4.5 0 00-4.5-4.5h-2.56a4.5 4.5 0 00-4.5 4.5v.26M21.25 12a9.25 9.25 0 11-18.5 0 9.25 9.25 0 0118.5 0zm-6.48-2.73a2.77 2.77 0 11-5.54 0 2.77 2.77 0 015.54 0z" />
  </IconBase>
);

export const IconLogout = (p: TIconProps) => (
  <IconBase {...p}>
    <path d="M15.1 19.25H17a2.25 2.25 0 002.25-2.25V7A2.25 2.25 0 0017 4.75h-1.9M10.25 8.25L6.5 12m0 0l3.75 3.75M6.5 12h9.25" />
  </IconBase>
);

export const IconCalendar = (p: TIconProps) => (
  <IconBase {...p}>
    <path d="M8 3.25v3M16 3.25v3M3.75 9.75h16.5M5.75 5.25h12.5a2 2 0 012 2v11.5a2 2 0 01-2 2H5.75a2 2 0 01-2-2V7.25a2 2 0 012-2z" />
  </IconBase>
);

export const IconArrow = (p: TIconProps) => (
  <IconBase {...p}>
    <path d="M5 12h14m0 0l-5-5m5 5l-5 5" />
  </IconBase>
);

export const IconInfo = (p: TIconProps) => (
  <IconBase {...p}>
    <path d="M12 16.25v-4.5M12 8.25h.01M21.25 12a9.25 9.25 0 11-18.5 0 9.25 9.25 0 0118.5 0z" />
  </IconBase>
);

export const IconAlert = (p: TIconProps) => (
  <IconBase {...p}>
    <path d="M12 8.75v4M12 16.25h.01M10.29 4.1L2.98 16.75A2 2 0 004.7 19.75h14.6a2 2 0 001.72-3L13.71 4.1a2 2 0 00-3.42 0z" />
  </IconBase>
);

export const IconDisconnected = (p: TIconProps) => (
  <IconBase {...p}>
    <path d="M3.75 3.75l16.5 16.5M10.3 6.2l1.06-1.06a4.5 4.5 0 016.36 6.36l-1.06 1.06M13.7 17.8l-1.06 1.06a4.5 4.5 0 01-6.36-6.36l1.06-1.06" />
  </IconBase>
);

export const IconCheck = (p: TIconProps) => (
  <IconBase {...p}>
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </IconBase>
);

export const IconChevron = (p: TIconProps) => (
  <svg className={p.className} width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <path d="M4.792 7.396L10 12.604l5.208-5.208" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const IconEye = (p: TIconProps) => (
  <IconBase {...p}>
    <path d="M2.75 12S6.11 5.25 12 5.25 21.25 12 21.25 12 17.89 18.75 12 18.75 2.75 12 2.75 12z" />
    <path d="M14.75 12a2.75 2.75 0 11-5.5 0 2.75 2.75 0 015.5 0z" />
  </IconBase>
);

export const IconClick = (p: TIconProps) => (
  <IconBase {...p}>
    <path d="M9.5 9.5l10.25 4-4.5 1.75-1.75 4.5-4-10.25zM9 3.25v2.5M3.25 9h2.5M4.93 4.93l1.77 1.77M13.07 4.93L11.3 6.7M4.93 13.07l1.77-1.77" />
  </IconBase>
);

export const IconPercent = (p: TIconProps) => (
  <IconBase {...p}>
    <path d="M18.75 5.25L5.25 18.75M9.25 7a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zM19.25 17a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
  </IconBase>
);

export const IconPosition = (p: TIconProps) => (
  <IconBase {...p}>
    <path d="M9 20.75V10.25a1 1 0 011-1h4a1 1 0 011 1v10.5M9 20.75H4.25a1 1 0 01-1-1v-5.5a1 1 0 011-1H9M15 20.75h4.75a1 1 0 001-1v-3.5a1 1 0 00-1-1H15M9 20.75h6M12 3.25v2.5" />
  </IconBase>
);

export const IconCompany = (p: TIconProps) => (
  <IconBase {...p}>
    <path d="M3.75 20.25h16.5M5.25 20.25V5.25a1.5 1.5 0 011.5-1.5h6.5a1.5 1.5 0 011.5 1.5v15M14.75 9.75h3a1.5 1.5 0 011.5 1.5v9M8.25 7.75h3M8.25 11.25h3M8.25 14.75h3" />
  </IconBase>
);

export const IconPlus = (p: TIconProps) => (
  <IconBase {...p}>
    <path d="M12 5.75v12.5M5.75 12h12.5" />
  </IconBase>
);

export const IconMail = (p: TIconProps) => (
  <IconBase {...p}>
    <path d="M3.75 7.5A1.75 1.75 0 015.5 5.75h13a1.75 1.75 0 011.75 1.75v9a1.75 1.75 0 01-1.75 1.75h-13a1.75 1.75 0 01-1.75-1.75v-9z" />
    <path d="M4.25 6.75L12 12.5l7.75-5.75" />
  </IconBase>
);

export const IconClock = (p: TIconProps) => (
  <IconBase {...p}>
    <path d="M12 7.25V12l3 2M21.25 12a9.25 9.25 0 11-18.5 0 9.25 9.25 0 0118.5 0z" />
  </IconBase>
);
