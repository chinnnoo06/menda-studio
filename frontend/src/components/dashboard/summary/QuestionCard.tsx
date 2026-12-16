import type { TSource, TSourceStatus } from '@/types/analytics';
import type { TChange } from '@/utils/format';
import { IconArrow, type TIcon } from '@/components/dashboard/icons/icons';
import { PanelLink } from '@/components/dashboard/layout/PanelLink';
import { Comparison } from '@/components/dashboard/metrics/Comparison';
import { GoogleDelayNotice } from '@/components/dashboard/notices/GoogleDelayNotice';
import { NoActivity } from '@/components/dashboard/notices/NoActivity';
import { SourceNotice } from '@/components/dashboard/notices/SourceNotice';
import { SectionTitle } from '@/components/dashboard/ui/SectionTitle';

export type TQuestion = {
  question: string;
  Icon: TIcon;
  label: string;
  value: string;
  change: TChange | null;
  meaning: string;
  source: TSource;
  status: TSourceStatus;
  noActivity: boolean;
  delayed?: boolean;
  href: string;
  linkText: string;
};

/** Tarjeta de una pregunta del resumen: cifra, comparación, qué significa y enlace a su pantalla. */
export const QuestionCard = ({ question: q, against }: { question: TQuestion; against: string | null }) => {
  const { Icon } = q;
  const hasData = q.status === 'ok';
  return (
    <section className="col-span-12 flex flex-col rounded-2xl border border-line bg-surface p-5 md:col-span-4 md:p-6 dark:border-ink dark:bg-surface/3">
      <div className="flex items-center gap-3">
        <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-brand-accent/12 text-brand-primary dark:bg-ink dark:text-surface/90">
          <Icon className="size-6 lg:size-6" />
        </span>
        <SectionTitle as="h2" size="question">
          {q.question}
        </SectionTitle>
      </div>

      <div className="mt-5">
        <span className="text-sm text-steel dark:text-haze lg:text-sm">{q.label}</span>
        {hasData ? (
          <>
            <p className="mt-2 text-title-sm font-bold text-ink dark:text-surface/90 lg:text-title-sm">{q.value}</p>
            {q.noActivity ? <NoActivity className="mt-3" /> : <Comparison change={q.change} against={against} className="mt-3" />}
          </>
        ) : (
          <SourceNotice source={q.source} status={q.status} className="mt-3" />
        )}
        <p className="mt-4 text-sm text-steel-dark dark:text-haze lg:text-sm">{q.meaning}</p>
        {hasData && q.delayed && <GoogleDelayNotice className="mt-4" />}
      </div>

      <PanelLink href={q.href} className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-medium text-charcoal underline-offset-4 hover:text-ink hover:underline dark:text-line-strong dark:hover:text-surface/90 lg:text-sm">
        {q.linkText}
        <IconArrow className="size-4 lg:size-4" />
      </PanelLink>
    </section>
  );
};
