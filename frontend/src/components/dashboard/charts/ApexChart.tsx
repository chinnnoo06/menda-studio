import { lazy, Suspense, type ComponentProps } from 'react';

// ApexCharts pesa: se carga aparte, solo en las pantallas que tienen gráficas.
const ReactApexChart = lazy(() => import('react-apexcharts'));

export const ApexChart = (props: ComponentProps<typeof ReactApexChart>) => (
  <Suspense fallback={null}>
    <ReactApexChart {...props} />
  </Suspense>
);
