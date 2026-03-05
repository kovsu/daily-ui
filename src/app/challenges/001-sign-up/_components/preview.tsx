// Static, non-interactive preview optimized for card thumbnails
export const SignUpPreview = () => (
  <div className="flex h-full w-full items-center justify-center p-6">
    <div className="w-full max-w-[160px] space-y-3">
      {/* Brand icon */}
      <div className="mx-auto h-6 w-6 rounded border border-zinc-200 dark:border-white/10" />

      {/* Heading skeleton */}
      <div className="space-y-1.5 text-center">
        <div className="mx-auto h-2.5 w-20 rounded-full bg-zinc-200 dark:bg-white/10" />
        <div className="mx-auto h-2 w-24 rounded-full bg-zinc-100 dark:bg-white/5" />
      </div>

      {/* Form fields */}
      <div className="space-y-1.5 pt-1">
        <div className="h-6 w-full rounded border border-zinc-200 dark:border-white/10 bg-white dark:bg-white/5" />
        <div className="h-6 w-full rounded border border-zinc-200 dark:border-white/10 bg-white dark:bg-white/5" />
        <div className="h-6 w-full rounded border border-zinc-200 dark:border-white/10 bg-white dark:bg-white/5" />
        {/* Strength bar */}
        <div className="flex gap-0.5 pt-0.5">
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              className={`h-0.5 flex-1 rounded-full ${
                i === 0 ? "bg-emerald-400" : "bg-zinc-100 dark:bg-white/10"
              }`}
            />
          ))}
        </div>
        {/* Button */}
        <div className="h-6 w-full rounded bg-[#1864FF]" />
      </div>

      {/* Sign in link */}
      <div className="mx-auto h-1.5 w-20 rounded-full bg-zinc-100 dark:bg-white/5" />
    </div>
  </div>
);
