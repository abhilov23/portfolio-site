import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="min-h-screen bg-theme-bg text-theme-text bg-grid-blue flex flex-col items-center justify-center p-6 pb-28 text-center selection:bg-theme-text selection:text-theme-bg">
      <div className="max-w-lg space-y-6">
        <p className="font-pixel text-7xl sm:text-8xl text-theme-brand tracking-tight">404</p>
        <h1 className="font-mondwest text-4xl sm:text-5xl text-theme-text">Page Not Found</h1>
        <p className="font-serif italic text-xl text-theme-text/70">
          Looks like you&apos;ve wandered a bit too far from the camp.
        </p>
        <div className="pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-theme-brand/35 text-theme-brand hover:bg-theme-brand hover:text-theme-bg transition-all font-pixel text-xs uppercase tracking-widest"
          >
            ← Back to Camp
          </Link>
        </div>
      </div>
    </main>
  );
}
