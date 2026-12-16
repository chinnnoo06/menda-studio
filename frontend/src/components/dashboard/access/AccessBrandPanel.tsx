import lockupDark from '@/assets/media/brand/menda-lockup-oscuro.png';

/**
 * Panel decorativo de las pantallas de acceso (solo en computadora): degradado del color principal
 * al secundario con un toque del acento en la esquina, la M de Menda grande y recortada, y el logo
 * abajo a la izquierda. Toma los colores de la empresa cuando la pantalla ya sabe de quién es.
 */
export const AccessBrandPanel = () => (
  <aside
    aria-hidden="true"
    className="relative hidden overflow-hidden lg:sticky lg:top-0 lg:block lg:h-dvh"
    style={{
      background:
        'linear-gradient(155deg, var(--brand-primary) 0%, color-mix(in oklab, var(--brand-secondary) 70%, var(--brand-primary)) 55%, color-mix(in oklab, var(--brand-accent) 55%, var(--brand-primary)) 100%)',
    }}
  >
    <div className="absolute inset-0" style={{ background: 'radial-gradient(at 0% 0%, var(--brand-primary) 0%, color-mix(in oklab, var(--brand-primary) 40%, transparent) 30%, transparent 60%)' }} />
    <svg viewBox="20 30 132 112" className="absolute -right-[6%] -bottom-[2%] h-[62%] w-auto opacity-20">
      <path d="M30 132 L30 40 L85 102 L140 40 L140 64" fill="none" className="stroke-brand-primary-contrast" strokeWidth="19" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="140" cy="128" r="11.5" className="fill-brand-primary-contrast" />
    </svg>
    <div className="absolute bottom-10 left-10">
      <img src={lockupDark} alt="" width={616} height={160} className="h-9 w-auto opacity-90" />
    </div>
  </aside>
);
