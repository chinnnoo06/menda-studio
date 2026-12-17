import { useSearchParams } from 'react-router';
import { readPeriod } from '@/utils/period';
import { LOADING_EXAMPLE, readExample } from './examples';

/** Lo que una pantalla del panel lee de la URL en la fase de diseño: periodo y estado de ejemplo. */
export const usePanelExample = () => {
  const [params] = useSearchParams();
  const example = params.get('ejemplo');
  return { period: readPeriod(params.get('periodo')), example: readExample(example), loading: example === LOADING_EXAMPLE };
};
