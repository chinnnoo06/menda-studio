/** Ayuda o error debajo de un campo de la marca (el error en gris oscuro, nunca en rojo). */
export const FieldNote = ({ id, error, help }: { id: string; error?: string; help?: string }) => {
  if (error) {
    return (
      <p id={id} className="mt-1.5 text-xs text-ink dark:text-surface/90 lg:text-xs">
        {error}
      </p>
    );
  }
  return help ? (
    <p id={id} className="mt-1.5 text-xs text-steel dark:text-haze lg:text-xs">
      {help}
    </p>
  ) : null;
};
