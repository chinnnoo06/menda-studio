import { useMemo } from 'react';
import type { ApexOptions } from 'apexcharts';
import { formatDecimal, formatInteger } from '@/utils/format';
import { ApexChart } from './ApexChart';
import { useChartColors } from './useChartColors';
import { chartTooltip, TOOLTIP_RESET } from './tooltip';

const FORMATS = { integer: formatInteger, decimal: formatDecimal, percent: (n: number) => `${formatDecimal(n)}%` };

export type TTimeSeries = { name: string; values: number[]; soft?: boolean };

type TTimeChartProps = {
  labels: string[];
  series: TTimeSeries[];
  format?: keyof typeof FORMATS;
  /** Para la posición en Google: el 1 va arriba. */
  reversed?: boolean;
  height?: number;
};

/** Gráfica de área en el tiempo (Google, Visitas, Blog). */
export const TimeChart = ({ labels, series, format: formatName = 'integer', reversed = false, height = 280 }: TTimeChartProps) => {
  const { colors, probe } = useChartColors();
  const format = FORMATS[formatName];

  const options = useMemo<ApexOptions | null>(() => {
    if (!colors) return null;
    const many = labels.length > 12;
    return {
      colors: series.map((s) => (s.soft ? colors.softSeries : colors.series)),
      legend: { show: false },
      // En pantallas angostas, menos etiquetas en el eje del tiempo para que no se encimen.
      responsive: labels.length > 5 ? [{ breakpoint: 640, options: { xaxis: { tickAmount: 4 } } }] : [],
      chart: { fontFamily: 'inherit', type: 'area', toolbar: { show: false }, zoom: { enabled: false }, animations: { enabled: false } },
      // Con el eje invertido (posición), el relleno quedaría arriba de la línea: solo línea.
      fill: reversed ? { type: 'solid', opacity: 0 } : { type: 'gradient', gradient: { opacityFrom: 0.45, opacityTo: 0 } },
      stroke: { curve: 'straight', width: 2 },
      markers: { size: 0, strokeColors: colors.background, strokeWidth: 2, hover: { size: 6 } },
      grid: { borderColor: colors.grid, strokeDashArray: 0, xaxis: { lines: { show: false } }, yaxis: { lines: { show: true } } },
      dataLabels: { enabled: false },
      tooltip: {
        enabled: true,
        shared: true,
        intersect: false,
        custom: ({ series: values, dataPointIndex }: { series: number[][]; dataPointIndex: number }) =>
          chartTooltip(
            labels[dataPointIndex] ?? '',
            series.map((s, i) => ({ name: s.name, value: format(values[i]?.[dataPointIndex] ?? 0) })),
          ),
      },
      xaxis: {
        type: 'category',
        categories: labels,
        tickAmount: many ? 6 : undefined,
        tickPlacement: 'on',
        axisBorder: { show: false },
        axisTicks: { show: false },
        tooltip: { enabled: false },
        labels: { rotate: 0, hideOverlappingLabels: true, style: { fontSize: '12px', colors: colors.text } },
      },
      yaxis: {
        reversed,
        min: reversed ? 1 : 0,
        forceNiceScale: true,
        labels: { formatter: (v: number) => format(v), style: { fontSize: '12px', colors: colors.text } },
      },
    };
  }, [colors, labels, series, format, reversed]);

  return (
    <div className={TOOLTIP_RESET} style={{ minHeight: height + 15 }}>
      <span ref={probe} hidden />
      {options && <ApexChart type="area" height={height} options={options} series={series.map((s) => ({ name: s.name, data: s.values }))} />}
    </div>
  );
};
