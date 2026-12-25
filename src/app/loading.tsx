export default function Loading() {
  return (
    <div
      className="flex min-h-[60vh] flex-1 items-center justify-center px-6"
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      <div className="w-full max-w-md space-y-4">
        <div className="h-2 w-24 animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
        <div className="h-8 w-3/4 animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
        <div className="h-4 w-full animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
        <div className="h-4 w-5/6 animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
        <span className="sr-only">Loading content</span>
      </div>
    </div>
  );
}
