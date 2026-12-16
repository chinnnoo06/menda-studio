import { createContext, useContext } from 'react';

// Dónde vive el panel. Para el cliente es /panel; en "Ver como cliente" del admin es
// /admin/empresas/:companyId/panel. Las pantallas siempre escriben sus enlaces como /panel/…
// y aquí se llevan a la ruta real. El valor lo da PanelShell.

const BASE = '/panel';

export const PanelBaseContext = createContext(BASE);

export const usePanelRoute = () => {
  const base = useContext(PanelBaseContext);
  return {
    base,
    /** /panel/google → la ruta real de esa pantalla. */
    to: (href: string) => (base === BASE ? href : href.replace(/^\/panel(?=[/?]|$)/, base)),
    /** La ruta real de la página → su forma /panel/…, para saber qué pantalla está activa. */
    relative: (pathname: string) => (base === BASE || !pathname.startsWith(base) ? pathname : `${BASE}${pathname.slice(base.length)}`),
  };
};
