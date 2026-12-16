import { cn } from '@/utils/cn';
import { Bone } from './Bone';
import { SkeletonHeader } from './SkeletonHeader';
import { SKELETON_CARD, SKELETON_CARD_PADDING } from './styles';

/** Tarjeta con gráfica en el tiempo. */
export const ChartSkeleton = ({ className, height = 'h-72' }: { className?: string; height?: string }) => (
  <div className={cn(SKELETON_CARD, SKELETON_CARD_PADDING, className)}>
    <SkeletonHeader />
    <Bone className={cn('w-full rounded-xl', height)} />
  </div>
);
