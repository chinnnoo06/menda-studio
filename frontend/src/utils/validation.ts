// Reglas de los formularios, las mismas que valida el backend. En la fase de diseño solo sirven
// para mostrar los mensajes de ejemplo; la validación de verdad la conecta la fase de lógica.

export const VALID_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const PASSWORD_MIN = 8;
export const PASSWORD_MAX = 72;

export const emailError = (email: string): string | undefined => {
  const e = email.trim();
  if (!e) return 'Escribe tu correo.';
  if (!VALID_EMAIL.test(e)) return 'Revisa el correo: le falta algo.';
  return undefined;
};

export const passwordErrors = (password: string, repeat: string) => ({
  password: !password
    ? 'Escribe una contraseña.'
    : password.length < PASSWORD_MIN
      ? `Usa al menos ${PASSWORD_MIN} caracteres.`
      : password.length > PASSWORD_MAX
        ? `Usa máximo ${PASSWORD_MAX} caracteres.`
        : undefined,
  repeat: !repeat ? 'Vuelve a escribir la contraseña.' : repeat !== password ? 'Las dos contraseñas no coinciden.' : undefined,
});
