import { createRef, useCallback, useEffect, useState } from 'react';

/** Abre y cierra un menú desplegable: se cierra con Escape o al hacer clic fuera. */
export const useDropdown = () => {
  const [open, setOpen] = useState(false);
  // Refs estables creados una vez: así el objeto devuelto no se trata como ref
  // y se puede leer `open`/`toggle` durante el render (regla react-hooks/refs).
  const [{ trigger, root }] = useState(() => ({
    trigger: createRef<HTMLButtonElement>(),
    root: createRef<HTMLDivElement>(),
  }));

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (root.current && !root.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('mousedown', onDown);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      window.removeEventListener('keydown', onKey);
    };
  }, [open, root]);

  const toggle = useCallback(() => setOpen((o) => !o), []);
  return { open, setOpen, toggle, trigger, root };
};
