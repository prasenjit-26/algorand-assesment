export default function RepoCardSkeleton() {
  return (
    <div className="animate-pulse rounded-2xl border border-slate-800 bg-slate-900/50 p-5">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 space-y-3">
          <div className="h-5 w-2/3 rounded-lg bg-slate-800" />
          <div className="h-4 w-full rounded-lg bg-slate-800/60" />
          <div className="h-4 w-4/5 rounded-lg bg-slate-800/60" />
        </div>
        <div className="h-9 w-9 rounded-lg bg-slate-800" />
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <div className="h-6 w-20 rounded-full bg-slate-800/50" />
        <div className="h-6 w-16 rounded-full bg-slate-800/50" />
        <div className="h-6 w-14 rounded-full bg-slate-800/50" />
        <div className="h-6 w-24 rounded-full bg-slate-800/50" />
      </div>
    </div>
  )
}
