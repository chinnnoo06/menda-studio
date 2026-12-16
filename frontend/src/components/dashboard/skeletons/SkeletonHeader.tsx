import { Bone } from './Bone';

/** Título y "qué significa" de una tarjeta mientras carga. */
export const SkeletonHeader = () => (
  <div className="mb-5">
    <Bone className="h-6 w-56 max-w-full" />
    <Bone className="mt-2 h-4 w-80 max-w-full" />
  </div>
);
