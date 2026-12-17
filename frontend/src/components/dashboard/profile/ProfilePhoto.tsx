import { useEffect, useId, useRef, useState } from 'react';
import { cn } from '@/utils/cn';
import { initials } from '@/utils/initials';
import { PHOTO_MAX_MB, PHOTO_TYPES } from '@/utils/data/panel/profile';
import { ActionButton } from '@/components/dashboard/ui/buttons/ActionButton';
import { SuccessMessage } from '@/components/dashboard/ui/form/SuccessMessage';

type TProfilePhotoProps = { name: string; initialPhoto: string | null; fails: boolean };

/** Foto de perfil: se ve de inmediato y se guarda sola (PATCH /owner/avatar, DELETE /owner/avatar). */
export const ProfilePhoto = ({ name, initialPhoto, fails }: TProfilePhotoProps) => {
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const [photo, setPhoto] = useState(initialPhoto);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState<{ tone: 'success' | 'error'; text: string } | null>(null);
  const timer = useRef<number | undefined>(undefined);
  const localUrl = useRef<string | null>(null);
  useEffect(
    () => () => {
      window.clearTimeout(timer.current);
      if (localUrl.current) URL.revokeObjectURL(localUrl.current);
    },
    [],
  );

  const save = (next: string | null, text: string) => {
    const previous = photo;
    setPhoto(next);
    setSaving(true);
    setNotice(null);
    timer.current = window.setTimeout(() => {
      setSaving(false);
      if (fails) {
        setPhoto(previous);
        setNotice({ tone: 'error', text: 'No pudimos guardar tu foto. Vuelve a intentar.' });
      } else setNotice({ tone: 'success', text });
    }, 700);
  };

  const choose = (file: File | undefined) => {
    if (!file) return;
    if (!PHOTO_TYPES.includes(file.type)) {
      setNotice({ tone: 'error', text: 'Usa una foto en JPG, PNG o WebP.' });
      return;
    }
    if (file.size > PHOTO_MAX_MB * 1024 * 1024) {
      setNotice({ tone: 'error', text: `La foto pesa más de ${PHOTO_MAX_MB} MB. Prueba con una más ligera.` });
      return;
    }
    if (localUrl.current) URL.revokeObjectURL(localUrl.current);
    localUrl.current = URL.createObjectURL(file);
    // Aquí irá PATCH /owner/avatar (multipart, campo avatar).
    save(localUrl.current, 'Listo, guardamos tu foto.');
  };

  return (
    <div className="flex items-center gap-5">
      <span className="relative flex size-20 shrink-0 items-center justify-center overflow-hidden rounded-full bg-cloud text-xl font-semibold text-charcoal dark:bg-surface/5 dark:text-line-strong lg:text-xl">
        {photo ? <img src={photo} alt={`Foto de ${name}`} className="absolute inset-0 size-full object-cover" /> : initials(name)}
      </span>
      <div className="min-w-0">
        <div className="flex flex-wrap gap-2">
          <ActionButton variant="secondary" disabled={saving} onClick={() => input.current?.click()}>
            {saving ? 'Guardando…' : photo ? 'Cambiar foto' : 'Subir foto'}
          </ActionButton>
          {photo && !saving && (
            <ActionButton
              variant="secondary"
              onClick={() => {
                // Aquí irá DELETE /owner/avatar.
                save(null, 'Listo, quitamos tu foto.');
              }}
              className="border-transparent bg-transparent shadow-none dark:border-transparent dark:bg-transparent"
            >
              Quitar
            </ActionButton>
          )}
        </div>
        <input
          ref={input}
          id={`${id}-foto`}
          type="file"
          accept={PHOTO_TYPES.join(',')}
          className="sr-only"
          tabIndex={-1}
          aria-label="Elegir foto de perfil"
          onChange={(e) => {
            choose(e.target.files?.[0]);
            e.target.value = '';
          }}
        />
        {notice?.tone === 'success' ? (
          <div className="mt-2">
            <SuccessMessage>{notice.text}</SuccessMessage>
          </div>
        ) : (
          <p role={notice ? 'alert' : undefined} className={cn('mt-2 text-xs lg:text-xs', notice ? 'text-ink dark:text-surface/90' : 'text-steel dark:text-haze')}>
            {notice?.text ?? `JPG, PNG o WebP, hasta ${PHOTO_MAX_MB} MB. Sale en el menú de tu cuenta.`}
          </p>
        )}
      </div>
    </div>
  );
};
