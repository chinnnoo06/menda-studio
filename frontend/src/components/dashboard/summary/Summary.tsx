import type { TRealtimeResponse, TSummaryResponse } from '@/types/analytics';
import { calculateChange, formatInteger, formatRate } from '@/utils/format';
import { MEANING } from '@/utils/meanings';
import { PERIOD_COMPARISON, PERIOD_PHRASE, PERIODS_WITH_GSC_DELAY, withPeriod } from '@/utils/period';
import { IconEye, IconGoogle, IconVisits } from '@/components/dashboard/icons/icons';
import { Screen } from '@/components/dashboard/layout/Screen';
import { ContactsCard } from './ContactsCard';
import { LiveVisitors } from './LiveVisitors';
import { QuestionCard, type TQuestion } from './QuestionCard';

type TSummaryProps = { summary: TSummaryResponse; realtime: TRealtimeResponse };

/** Resumen: las 4 preguntas, con los contactos arriba y "En vivo" abajo. */
export const Summary = ({ summary, realtime }: TSummaryProps) => {
  const { period, sources } = summary;
  const against = PERIOD_COMPARISON[period];
  const isEmpty = (v: number) => v === 0;

  const questions: TQuestion[] = [
    {
      question: '¿Te encuentran en Google?',
      Icon: IconGoogle,
      label: 'Clics desde Google',
      value: formatInteger(summary.search.clicks.value),
      change: calculateChange(summary.search.clicks.value, summary.search.clicks.previous),
      meaning: MEANING.clicks,
      source: 'gsc',
      status: sources.gsc,
      noActivity: isEmpty(summary.search.clicks.value),
      delayed: PERIODS_WITH_GSC_DELAY.includes(period),
      href: withPeriod('/panel/google', period),
      linkText: 'Ver cómo te encuentran',
    },
    {
      question: '¿Quién llega?',
      Icon: IconVisits,
      label: 'Visitas',
      value: formatInteger(summary.visits.sessions.value),
      change: calculateChange(summary.visits.sessions.value, summary.visits.sessions.previous),
      meaning: MEANING.visits,
      source: 'ga4',
      status: sources.ga4,
      noActivity: isEmpty(summary.visits.sessions.value),
      href: withPeriod('/panel/visitas', period),
      linkText: 'Ver quién llega',
    },
    {
      question: '¿Le interesa lo que ve?',
      Icon: IconEye,
      label: 'Tasa de interacción',
      value: formatRate(summary.engagement.rate.value),
      change: calculateChange(summary.engagement.rate.value, summary.engagement.rate.previous, 'rate'),
      meaning: MEANING.engagement,
      source: 'ga4',
      status: sources.ga4,
      noActivity: isEmpty(summary.visits.sessions.value),
      href: withPeriod('/panel/visitas', period),
      linkText: 'Ver qué les interesa',
    },
  ];

  return (
    <Screen title="Resumen" subtitle={`Cómo le fue a tu sitio ${PERIOD_PHRASE[period]}.`}>
      <ContactsCard contacts={summary.contacts} status={sources.ga4} against={against} href={withPeriod('/panel/contactos', period)} />
      {questions.map((q) => (
        <QuestionCard key={q.label} question={q} against={against} />
      ))}
      <LiveVisitors realtime={realtime} status={sources.ga4} />
    </Screen>
  );
};
