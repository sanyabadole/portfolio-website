export default function Loading() {
  return (
    <div className="min-h-screen bg-navy">
      <div className="h-0.5 w-full bg-white/10" />
      <div className="mx-auto max-w-6xl animate-pulse px-4 py-24">
        <div className="mb-16 h-12 w-48 rounded bg-white/10" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="rounded-xl border border-white/10 bg-white/5 p-6"
            >
              <div className="mb-3 h-5 w-3/4 rounded bg-white/10" />
              <div className="mb-4 h-4 w-full rounded bg-white/10" />
              <div className="mb-4 h-4 w-1/2 rounded bg-white/10" />
              <div className="flex gap-2">
                <div className="h-6 w-16 rounded bg-white/10" />
                <div className="h-6 w-16 rounded bg-white/10" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
