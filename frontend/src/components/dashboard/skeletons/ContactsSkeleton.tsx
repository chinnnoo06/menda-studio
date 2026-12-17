import { Bone } from './Bone';

/** La tarjeta de contactos, sobre el color principal (Resumen y Contactos). */
export const ContactsSkeleton = ({ withBars = true }: { withBars?: boolean }) => (
  <div className="col-span-12 rounded-2xl bg-brand-primary p-5 md:p-6 dark:ring-1 dark:ring-surface/10">
    <div className="flex items-center gap-3">
      <Bone onBrand className="size-12 rounded-xl" />
      <Bone onBrand className="h-4 w-32" />
    </div>
    <div className="mt-5 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
      <div className="flex-1">
        <Bone onBrand className="h-4 w-24" />
        <Bone onBrand className="mt-3 h-10 w-20" />
        <Bone onBrand className="mt-3 h-6 w-48 rounded-lg" />
        <Bone onBrand className="mt-4 h-4 w-full max-w-md" />
      </div>
      {withBars ? (
        <div className="flex h-32 w-full items-end gap-2 lg:w-96">
          {[45, 70, 90, 70, 35].map((height, i) => (
            <span key={i} className="flex h-full flex-1 items-end">
              <span className="block w-full" style={{ height: `${height}%` }}>
                <Bone onBrand className="h-full w-full rounded-t-lg rounded-b-none" />
              </span>
            </span>
          ))}
        </div>
      ) : (
        <div className="flex-1">
          <Bone onBrand className="h-4 w-48" />
          <Bone onBrand className="mt-3 h-10 w-20" />
          <Bone onBrand className="mt-3 h-6 w-48 rounded-lg" />
          <Bone onBrand className="mt-4 h-4 w-full max-w-md" />
        </div>
      )}
    </div>
  </div>
);
