import { cn } from '@/utils/cn';
import { Bone } from './Bone';
import { SKELETON_CARD } from './styles';

/** Como StatCard: icono, etiqueta, cifra, comparación y "qué significa". */
export const StatSkeleton = ({ className }: { className?: string }) => (
  <div className={cn(SKELETON_CARD, 'flex flex-col p-5 md:p-6', className)}>
    <Bone className="size-12 rounded-xl" />
    <Bone className="mt-5 h-4 w-24" />
    <Bone className="mt-3 h-7 w-20" />
    <Bone className="mt-3 h-6 w-40 rounded-lg" />
    <Bone className="mt-4 h-4 w-full" />
    <Bone className="mt-2 h-4 w-3/4" />
  </div>
);
