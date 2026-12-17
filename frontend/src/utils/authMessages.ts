// Qué texto ve la persona según la respuesta de la API. Los mensajes con `code` los escribe
// el frontend; los que no lo traen se muestran tal cual los manda el backend.

import type { TAccountType, TFailedResponse } from '@/types/auth';

export const errorMessage = (r: TFailedResponse, account: TAccountType): string => {
  switch (r.code) {
    case 'ACCOUNT_DISABLED':
      return account === 'owner'
        ? 'Tu cuenta está desactivada. Habla con Menda para volver a entrar.'
        : 'Esta cuenta está desactivada. Pide a alguien del equipo que la vuelva a activar.';
    case 'COMPANY_SUSPENDED':
      return 'El panel de tu empresa está en pausa. Habla con Menda para volver a activarlo.';
    case 'RATE_LIMIT_EXCEEDED':
      return 'Hiciste muchos intentos seguidos. Espera 15 minutos y vuelve a intentar.';
    default:
      return r.message.endsWith('.') ? r.message : `${r.message}.`;
  }
};
