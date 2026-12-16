import { Link } from 'react-router';
import { cn } from '@/utils/cn';
import { initials } from '@/utils/initials';
import { DropdownPanel } from '@/components/dashboard/ui/dropdown/DropdownPanel';
import { useDropdown } from '@/components/dashboard/ui/dropdown/useDropdown';
import { IconChevron, IconLogout, type TIcon } from '@/components/dashboard/icons/icons';

export type TAccountLink = { href: string; label: string; Icon: TIcon };

type TAccountMenuProps = {
  name: string;
  email: string;
  links: TAccountLink[];
  logoutHref: string;
  logoutText?: string;
  /** Foto de perfil del cliente; sin foto, las iniciales. */
  photo?: string | null;
};

const ITEM =
  'group/dropdown-menu-item relative flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-charcoal outline-hidden transition-colors duration-200 select-none hover:bg-cloud focus:bg-cloud dark:text-line-strong dark:hover:bg-surface/5 dark:focus:bg-surface/5 lg:text-sm';
const ITEM_ICON = 'size-6 lg:size-6 text-steel group-hover/dropdown-menu-item:text-charcoal dark:text-haze dark:group-hover/dropdown-menu-item:text-line-strong';

/** Menú de la cuenta del header, del cliente y del admin. */
export const AccountMenu = ({ name, email, links, logoutHref, logoutText = 'Cerrar sesión', photo = null }: TAccountMenuProps) => {
  const { open, setOpen, toggle, trigger, root } = useDropdown();
  const close = () => setOpen(false);
  return (
    <div className="relative" ref={root}>
      <button type="button" ref={trigger} onClick={toggle} id="menu-cuenta" aria-haspopup="menu" aria-expanded={open} aria-label="Menú de tu cuenta" className="flex items-center text-charcoal dark:text-haze">
        {photo ? (
          <span className="relative size-11 overflow-hidden rounded-full sm:me-3">
            <img src={photo} alt="" className="absolute inset-0 size-full object-cover" />
          </span>
        ) : (
          <span className="flex size-11 items-center justify-center rounded-lg bg-cloud text-sm font-semibold text-charcoal sm:me-3 dark:bg-surface/5 dark:text-line-strong lg:text-sm">{initials(name)}</span>
        )}
        <span className="me-1 hidden text-sm font-medium sm:block lg:text-sm">{name.split(' ')[0]}</span>
        <IconChevron className={cn('hidden size-5 lg:size-5 text-steel transition-transform duration-200 sm:block dark:text-haze', open && 'rotate-180')} />
      </button>
      <DropdownPanel
        open={open}
        anchorRef={trigger}
        role="menu"
        aria-labelledby="menu-cuenta"
        onKeyDown={(e) => e.key === 'Tab' && close()}
        className="fixed z-50 flex w-65 flex-col gap-1 rounded-2xl border border-line bg-surface p-3 shadow-theme-lg outline-none dark:border-ink dark:bg-night"
      >
        <div className="px-3 py-2">
          <span className="block text-sm font-medium text-charcoal dark:text-haze lg:text-sm">{name}</span>
          <span className="mt-0.5 block text-xs text-steel dark:text-haze lg:text-xs">{email}</span>
        </div>
        <div className="-mx-3 my-1.5 h-px bg-cloud dark:bg-ink" />
        {links.map(({ href, label, Icon }) => (
          <Link key={href} to={href} role="menuitem" onClick={close} className={ITEM}>
            <Icon className={ITEM_ICON} />
            {label}
          </Link>
        ))}
        <div className="-mx-3 my-1.5 h-px bg-cloud dark:bg-ink" />
        {/* Aquí irá POST /auth/logout, que borra la cookie, antes de volver al inicio de sesión. */}
        <Link to={logoutHref} role="menuitem" onClick={close} className={ITEM}>
          <IconLogout className={ITEM_ICON} />
          {logoutText}
        </Link>
      </DropdownPanel>
    </div>
  );
};
