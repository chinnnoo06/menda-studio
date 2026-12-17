import { cn } from '@/utils/cn';
import { Bone } from './Bone';
import { SKELETON_CARD } from './styles';

/** Tira delgada (En vivo, aviso de WhatsApp). */
export const StripSkeleton = () => (
  <div className={cn(SKELETON_CARD, 'flex items-center gap-3 px-5 py-4 md:px-6')}>
    <Bone className="size-3 rounded-full" />
    <Bone className="h-4 w-64 max-w-full" />
  </div>
);
