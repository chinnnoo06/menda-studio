// Forma de la marca mientras se edita (alta y pestaña "Datos y marca").

/** Un logo elegido en el formulario (con su archivo) o el que ya está guardado (solo la URL). */
export type TLogo = { url: string; name: string; file?: File };

export type TBrandForm = {
  logoLight: TLogo | null;
  logoDark: TLogo | null;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
};

export type TBrandErrors = Partial<Record<keyof TBrandForm, string>>;
