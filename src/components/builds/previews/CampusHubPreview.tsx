import { cn } from "../../../lib/cn";

/** Campus Hub — browser UI mockup, pure CSS. */
export function CampusHubPreview() {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-lg border border-line bg-[#0a0a0f]">
      <div className="flex items-center gap-1.5 border-b border-line/80 px-3 py-2">
        <span className="size-1.5 rounded-full bg-crimson/70" />
        <span className="size-1.5 rounded-full bg-amber/70" />
        <span className="size-1.5 rounded-full bg-emerald-400/60" />
        <div className="ml-2 flex-1 rounded-sm bg-surface px-2 py-1 font-mono text-[7px] tracking-wider text-muted">
          campushub.diploma
        </div>
      </div>

      <div className="grid flex-1 grid-cols-[48px_1fr] gap-2.5 p-2.5">
        <div className="rounded-md border border-line/70 bg-surface/60 p-1.5">
          <div className="mx-auto flex size-5 items-center justify-center rounded bg-crimson font-display text-[8px] font-extrabold text-white">
            CH
          </div>
          <div className="mt-2 space-y-1.5">
            {[0, 1, 2, 3].map((i) => (
              <div
                key={i}
                className={cn(
                  "h-1 rounded-full",
                  i === 0 ? "bg-crimson/60" : "bg-line-strong/70",
                )}
              />
            ))}
          </div>
        </div>

        <div className="flex min-w-0 flex-col gap-2">
          <div className="flex items-center justify-between gap-2 rounded-md border border-line/70 bg-surface/60 px-2 py-1">
            <span className="h-1 w-16 rounded-full bg-line-strong/80" />
            <span className="font-mono text-[6px] uppercase tracking-[0.2em] text-muted">
              search
            </span>
          </div>

          <div>
            <div className="h-1.5 w-24 rounded-full bg-ink/70" />
            <div className="mt-1 h-1 w-16 rounded-full bg-line-strong" />
          </div>

          <div className="grid flex-1 grid-cols-2 gap-1.5">
            {[0, 1, 2, 3].map((i) => (
              <div
                key={i}
                className="rounded border border-line/70 bg-surface/50 p-1.5"
              >
                <div
                  className={cn(
                    "h-1 w-6 rounded-full",
                    i % 2 === 0 ? "bg-crimson/70" : "bg-amber/70",
                  )}
                />
                <div className="mt-1.5 h-1 w-full rounded-full bg-line-strong/70" />
                <div className="mt-1 h-1 w-2/3 rounded-full bg-line-strong/50" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
