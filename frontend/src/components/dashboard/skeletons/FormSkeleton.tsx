import { cn } from '@/utils/cn';
import { Bone } from './Bone';
import { SkeletonHeader } from './SkeletonHeader';
import { SKELETON_CARD, SKELETON_CARD_PADDING } from './styles';

/** Tarjeta de formulario (Perfil). */
export const FormSkeleton = ({ className, fields = 2 }: { className?: string; fields?: number }) => (
  <div className={cn(SKELETON_CARD, SKELETON_CARD_PADDING, className)}>
    <SkeletonHeader />
    <div className="flex flex-col gap-5">
      {Array.from({ length: fields }, (_, i) => (
        <div key={i}>
          <Bone className="h-4 w-28" />
          <Bone className="mt-2 h-11 w-full rounded-[10px]" />
        </div>
      ))}
      <Bone className="h-11 w-40 rounded-[10px]" />
    </div>
  </div>
);
