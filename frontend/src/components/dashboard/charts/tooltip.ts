// Tooltip de las gráficas, armado como HTML (ApexCharts lo pide así), con las clases del dashboard.

const escape = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export const chartTooltip = (title: string, rows: { name: string; value: string }[]) => {
  const items = rows
    .map(
      (r) =>
        `<div class="flex items-center justify-between gap-3"><span class="text-xs text-charcoal dark:text-line-strong lg:text-xs">${escape(r.name)}</span><span class="text-xs font-medium text-ink dark:text-surface/90 lg:text-xs">${escape(r.value)}</span></div>`,
    )
    .join('');
  return `<div class="min-w-36 space-y-1 rounded-lg border border-line bg-surface p-2 shadow-theme-md dark:border-ink dark:bg-night"><p class="mb-1 text-[10px] leading-4 text-steel dark:text-haze lg:text-[10px]">${escape(title)}</p>${items}</div>`;
};

/** Quita el marco propio del tooltip de ApexCharts: el nuestro ya trae borde y fondo. */
export const TOOLTIP_RESET = '[&_.apexcharts-tooltip]:border-0! [&_.apexcharts-tooltip]:bg-transparent! [&_.apexcharts-tooltip]:p-0! [&_.apexcharts-tooltip]:shadow-none!';
