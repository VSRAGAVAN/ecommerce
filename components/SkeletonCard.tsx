export default function SkeletonCard() {
  return (
    <div className="animate-pulse rounded-[28px] border border-slate-200 bg-white p-6 shadow-card">
      <div className="mb-4 h-56 rounded-3xl bg-slate-200" />
      <div className="space-y-3">
        <div className="h-5 w-3/4 rounded-full bg-slate-200" />
        <div className="h-4 w-1/2 rounded-full bg-slate-200" />
        <div className="h-10 w-full rounded-2xl bg-slate-200" />
      </div>
    </div>
  );
}
