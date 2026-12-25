"use client";

import { useEffect } from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-zinc-950 antialiased dark:bg-black dark:text-zinc-50">
        <main className="flex min-h-screen items-center justify-center px-6">
          <div
            role="alert"
            aria-live="assertive"
            className="max-w-md space-y-4 text-center"
          >
            <p className="text-sm font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
              Application error
            </p>
            <h1 className="text-3xl font-semibold tracking-tight">
              Something went wrong
            </h1>
            <p className="text-base leading-7 text-zinc-600 dark:text-zinc-400">
              The application encountered an unexpected error.
            </p>
            <button
              type="button"
              onClick={reset}
              className="inline-flex h-11 items-center justify-center rounded-full bg-zinc-950 px-5 text-sm font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-950 dark:hover:bg-zinc-200"
            >
              Try again
            </button>
          </div>
        </main>
      </body>
    </html>
  );
}
