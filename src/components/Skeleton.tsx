export function SkeletonCard() {
  return (
    <div className="border border-slate-200/70 bg-white p-6 animate-pulse">
      <div className="h-5 bg-slate-200 rounded w-3/4 mb-4" />
      <div className="h-4 bg-slate-200 rounded w-1/2 mb-2" />
      <div className="h-4 bg-slate-200 rounded w-1/3" />
    </div>
  );
}

export function SkeletonCarouselSlide() {
  return (
    <div className="relative min-w-0 flex-[0_0_88%] sm:flex-[0_0_58%] md:flex-[0_0_45%] lg:flex-[0_0_32%]">
      <div className="relative aspect-[3/4] w-full overflow-hidden">
        <div className="absolute inset-0 bg-slate-200 animate-pulse" />
      </div>
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-slate-950/60 to-transparent p-4 md:p-6">
        <div className="h-4 bg-slate-300 rounded w-1/4 animate-pulse" />
      </div>
    </div>
  );
}

export function SkeletonTeacher() {
  return (
    <div className="border border-slate-200/70 bg-white shadow-sm overflow-hidden rounded-2xl flex flex-col animate-pulse">
      <div className="relative aspect-[4/3] w-full bg-slate-200" />
      <div className="p-6 flex flex-col flex-grow space-y-3">
        <div className="h-5 bg-slate-200 rounded w-3/4" />
        <div className="h-4 bg-slate-200 rounded w-1/2" />
        <div className="h-4 bg-slate-200 rounded w-full" />
        <div className="h-4 bg-slate-200 rounded w-5/6" />
      </div>
    </div>
  );
}

export function SkeletonNews() {
  return (
    <div className="group flex gap-4 animate-pulse">
      <div className="relative h-24 w-28 shrink-0 bg-slate-200 rounded" />
      <div className="flex-1 space-y-2">
        <div className="h-5 bg-slate-200 rounded w-1/4" />
        <div className="h-4 bg-slate-200 rounded w-3/4" />
        <div className="h-4 bg-slate-200 rounded w-full" />
        <div className="h-4 bg-slate-200 rounded w-5/6" />
      </div>
    </div>
  );
}

export function SkeletonGallery() {
  return (
    <div className="relative">
      <div className="overflow-hidden border border-slate-200/70">
        <div className="flex">
          {[1, 2, 3].map((i) => (
            <SkeletonCarouselSlide key={i} />
          ))}
        </div>
      </div>
    </div>
  );
}