import { cn } from '@/utils/cn';
import { Bone } from './Bone';
import { SkeletonHeader } from './SkeletonHeader';
import { SKELETON_CARD, SKELETON_CARD_PADDING } from './styles';

/** Tarjeta con tabla o lista de filas. */
export const RowsSkeleton = ({ className, rows = 6 }: { className?: string; rows?: number }) => (
  <div className={cn(SKELETON_CARD, SKELETON_CARD_PADDING, className)}>
    <SkeletonHeader />
    <div className="divide-y divide-cloud border-t border-cloud dark:divide-ink dark:border-ink">
      {Array.from({ length: rows }, (_, i) => (
        <div key={i} className="flex items-center justify-between gap-4 py-3">
          <Bone className="h-4 w-1/2" />
          <Bone className="h-4 w-12" />
        </div>
      ))}
    </div>
  </div>
);
