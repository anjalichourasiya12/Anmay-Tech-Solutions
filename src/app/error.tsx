"use client";

export default function Error({
  error,
  unstable_retry,
}: {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}) {
  return (
    <main className="flex min-h-svh flex-col items-start justify-center gap-6 px-6 py-16 sm:px-10 lg:px-20">
      <p className="text-sm font-medium uppercase tracking-wider text-zinc-500">
        Error
      </p>
      <div className="max-w-xl space-y-4">
        <h1 className="text-4xl font-semibold tracking-normal text-zinc-950 dark:text-zinc-50">
          Something went wrong
        </h1>
        <p className="text-lg leading-8 text-zinc-600 dark:text-zinc-400">
          {error.message || "Please try again."}
        </p>
      </div>
      <button
        className="rounded-md bg-zinc-950 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-950 dark:hover:bg-zinc-200"
        onClick={() => unstable_retry()}
        type="button"
      >
        Try again
      </button>
    </main>
  );
}
