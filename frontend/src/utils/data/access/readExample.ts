/** Lee un valor de ?ejemplo= si es uno de los permitidos. */
export const readOption = <T extends string>(options: readonly T[], value: string | null): T | null =>
  (options as readonly string[]).includes(value ?? '') ? (value as T) : null;
