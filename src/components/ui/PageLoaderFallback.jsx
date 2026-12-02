export default function PageLoaderFallback() {
  return (
    <div className="bg-[var(--color-bg-dark)] min-h-[60vh] py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6 animate-pulse">
        <div className="h-4 w-48 bg-white/10 rounded-sm" />
        <div className="h-10 w-3/4 max-w-2xl bg-white/10 rounded-sm" />
        <div className="h-5 w-2/3 max-w-xl bg-white/10 rounded-sm" />
      </div>
    </div>
  );
}

