import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

// Une clases de Tailwind: las del componente y las que llegan por `className` (la última gana).
export const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));
