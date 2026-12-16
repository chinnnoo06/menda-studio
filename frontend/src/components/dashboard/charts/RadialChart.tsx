import { useMemo } from 'react';
import type { ApexOptions } from 'apexcharts';
import { ApexChart } from './ApexChart';
import { useChartColors } from './useChartColors';

/** Medio círculo con un porcentaje. */
export const RadialChart = ({ value, label }: { value: number; label: string }) => {
  const { colors, probe } = useChartColors();

  const options = useMemo<ApexOptions | null>(() => {
    if (!colors) return null;
    return {
      colors: [colors.series],
      chart: { fontFamily: 'inherit', type: 'radialBar', sparkline: { enabled: true }, animations: { enabled: false } },
      plotOptions: {
        radialBar: {
          startAngle: -90,
          endAngle: 90,
          hollow: { size: '80%' },
          track: { background: colors.grid, strokeWidth: '100%', margin: 5 },
          dataLabels: {
            name: { show: false },
            value: { fontSize: '36px', fontWeight: '600', offsetY: -40, formatter: (v: number) => `${Math.round(v)}%` },
          },
        },
      },
      stroke: { lineCap: 'round' },
      labels: [label],
    };
  }, [colors, label]);

  return (
    <div
      className="max-h-45 overflow-hidden [&_.apexcharts-datalabels-group]:translate-y-0! [&_.apexcharts-datalabels-group_.apexcharts-text]:fill-ink! [&_.apexcharts-datalabels-group_.apexcharts-text]:font-semibold! dark:[&_.apexcharts-datalabels-group_.apexcharts-text]:fill-surface/90!"
      style={{ minHeight: 180 }}
    >
      <span ref={probe} hidden />
      {options && <ApexChart type="radialBar" height={330} options={options} series={[value]} />}
    </div>
  );
};
