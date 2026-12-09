const LINES = [
  { prompt: "$ ./attendance --sem 3", tone: "text-ink" },
  { prompt: "> DBMS ......... 87%   SAFE", tone: "text-emerald-400/90" },
  { prompt: "> OS ........... 74%   SAFE", tone: "text-emerald-400/90" },
  { prompt: "> C LAB ........ 68%   WATCH", tone: "text-amber/90" },
  { prompt: "> internals .... 24/30", tone: "text-muted" },
];

/** CSE Utility Suite — C console terminal mockup. */
export function UtilitySuitePreview() {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-lg border border-line bg-[#08080c]">
      <div className="flex items-center gap-1.5 border-b border-line/80 px-3 py-2">
        <span className="size-1.5 rounded-full bg-crimson/70" />
        <span className="size-1.5 rounded-full bg-amber/70" />
        <span className="size-1.5 rounded-full bg-emerald-400/60" />
        <span className="ml-2 font-mono text-[7px] uppercase tracking-[0.18em] text-muted">
          cse-utility — bash
        </span>
      </div>

      <div className="flex-1 space-y-1.5 p-3 font-mono text-[8px] leading-relaxed sm:text-[9px]">
        {LINES.map((line) => (
          <p key={line.prompt} className={line.tone}>
            {line.prompt}
          </p>
        ))}
        <p className="text-ink">
          ${" "}
          <span className="inline-block h-2.5 w-1.5 translate-y-[2px] bg-crimson motion-safe:animate-pulse" />
        </p>
      </div>

      <div className="flex items-center justify-between border-t border-line/70 px-3 py-1.5">
        <span className="font-mono text-[6px] uppercase tracking-[0.18em] text-muted">
          file i/o · records
        </span>
        <span className="font-mono text-[6px] uppercase tracking-[0.18em] text-emerald-400/80">
          saved
        </span>
      </div>
    </div>
  );
}
