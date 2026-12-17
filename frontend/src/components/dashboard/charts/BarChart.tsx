import { useMemo } from 'react';
import type { ApexOptions } from 'apexcharts';
import { formatInteger } from '@/utils/format';
import { ApexChart } from './ApexChart';
import { useChartColors } from './useChartColors';
import { chartTooltip, TOOLTIP_RESET } from './tooltip';

type TBarChartProps = {
  labels: string[];
  series: { name: string; values: number[] }[];
  height?: number;
};

/** Barras apiladas en el tiempo (contactos por canal). */
export const BarChart = ({ labels, series, height = 260 }: TBarChartProps) => {
  const { colors, probe } = useChartColors();

  const options = useMemo<ApexOptions | null>(() => {
    if (!colors) return null;
    const many = labels.length > 12;
    return {
      colors: series.map((_, i) => colors.scale[i % colors.scale.length]),
      chart: { fontFamily: 'inherit', type: 'bar', stacked: true, toolbar: { show: false }, zoom: { enabled: false }, animations: { enabled: false } },
      plotOptions: { bar: { horizontal: false, columnWidth: many ? '60%' : '38%', borderRadius: 4, borderRadiusApplication: 'end', borderRadiusWhenStacked: 'last' } },
      dataLabels: { enabled: false },
      stroke: { show: false },
      legend: { show: false },
      grid: { borderColor: colors.grid, strokeDashArray: 0, yaxis: { lines: { show: true } }, xaxis: { lines: { show: false } } },
      responsive: labels.length > 5 ? [{ breakpoint: 640, options: { xaxis: { tickAmount: 4 } } }] : [],
      xaxis: {
        categories: labels,
        tickAmount: many ? 6 : undefined,
        axisBorder: { show: false },
        axisTicks: { show: false },
        labels: { rotate: 0, hideOverlappingLabels: true, style: { fontSize: '12px', colors: colors.text } },
      },
      yaxis: { forceNiceScale: true, labels: { formatter: (v: number) => formatInteger(v), style: { fontSize: '12px', colors: colors.text } } },
      tooltip: {
        shared: true,
        intersect: false,
        custom: ({ series: values, dataPointIndex }: { series: number[][]; dataPointIndex: number }) =>
          chartTooltip(
            labels[dataPointIndex] ?? '',
            series.map((s, i) => ({ name: s.name, value: formatInteger(values[i]?.[dataPointIndex] ?? 0) })),
          ),
      },
    };
  }, [colors, labels, series]);

  return (
    <div className={TOOLTIP_RESET} style={{ minHeight: height + 15 }}>
      <span ref={probe} hidden />
      {options && <ApexChart type="bar" height={height} options={options} series={series.map((s) => ({ name: s.name, data: s.values }))} />}
    </div>
  );
};
