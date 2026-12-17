import { useEffect, useRef, useState } from 'react';
import { SAVE_ERROR } from '@/utils/data/admin/company';

/** Guardado simulado de una pestaña: espera y responde bien, o con el error del ejemplo. */
export const useSave = (fails: boolean) => {
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const save = (onSaved: () => void) => {
    setSaving(true);
    setSaved(false);
    setError(null);
    timer.current = window.setTimeout(() => {
      setSaving(false);
      if (fails) setError(SAVE_ERROR);
      else {
        onSaved();
        setSaved(true);
      }
    }, 700);
  };
  return { saving, saved, error, save, changed: () => setSaved(false) };
};
