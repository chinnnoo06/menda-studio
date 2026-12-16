import { cn } from '@/utils/cn';
import { useDashboardTheme } from './dashboardTheme';
import { HEADER_BUTTON } from './styles';

/** Cambia entre modo claro y oscuro (se guarda en el navegador). */
export const DarkModeButton = ({ className }: { className?: string }) => {
  const { darkMode, toggleDarkMode } = useDashboardTheme();
  return (
    <button type="button" className={cn(HEADER_BUTTON, className)} aria-label={darkMode ? 'Usar modo claro' : 'Usar modo oscuro'} onClick={toggleDarkMode}>
      <svg className={cn('size-auto!', !darkMode && 'hidden')} width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.5" />
        <path d="M12 2v2m0 16v2M4.22 4.22l1.42 1.42m12.72 12.72l1.42 1.42M2 12h2m16 0h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
      <svg className={cn('size-auto!', darkMode && 'hidden')} width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path d="M6.247 6.668a6.668 6.668 0 0011.207 4.885A7.708 7.708 0 118.03 2.129a6.645 6.645 0 00-1.783 4.54z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );
};
