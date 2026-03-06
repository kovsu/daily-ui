export const CheckoutPreview = () => (
  <div className="flex h-full w-full items-center justify-center p-6">
    <div className="w-full max-w-[180px] space-y-3">
      {/* Card preview */}
      <div className="h-[72px] w-full rounded-lg bg-gradient-to-br from-zinc-700 to-zinc-900 p-3">
        <div className="flex items-center justify-between">
          <div className="h-4 w-5 rounded-sm bg-amber-400/60" />
          <div className="h-2 w-6 rounded-full bg-white/20" />
        </div>
        <div className="mt-3 h-1.5 w-24 rounded-full bg-white/20" />
        <div className="mt-2 flex justify-between">
          <div className="h-1 w-14 rounded-full bg-white/15" />
          <div className="h-1 w-6 rounded-full bg-white/15" />
        </div>
      </div>

      {/* Form fields */}
      <div className="space-y-1.5">
        <div className="h-5 w-full rounded border border-zinc-200 bg-white dark:border-white/10 dark:bg-white/5" />
        <div className="h-5 w-full rounded border border-zinc-200 bg-white dark:border-white/10 dark:bg-white/5" />
        <div className="flex gap-1.5">
          <div className="h-5 flex-1 rounded border border-zinc-200 bg-white dark:border-white/10 dark:bg-white/5" />
          <div className="h-5 w-10 rounded border border-zinc-200 bg-white dark:border-white/10 dark:bg-white/5" />
        </div>
      </div>

      {/* Button */}
      <div className="h-5 w-full rounded bg-[#1864FF]" />
    </div>
  </div>
);
