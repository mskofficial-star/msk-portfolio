import { Play } from "lucide-react";
import { cn } from "../../../lib/cn";

const BARS = [
  6, 12, 9, 16, 22, 14, 8, 18, 26, 20, 11, 7, 15, 24, 30, 21, 13, 9, 17, 25,
  19, 12, 8, 14, 10, 6,
];

const CLIPS = [
  { index: "01", width: "w-3/4", tone: "bg-crimson/60" },
  { index: "02", width: "w-1/2", tone: "bg-amber/60" },
  { index: "03", width: "w-2/3", tone: "bg-line-strong" },
];

/** FrameSync — dark vertical editing-board mockup. */
export function FrameSyncPreview() {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-lg border border-line bg-[#0a0a0f] p-3">
      <div className="flex items-center justify-between gap-2 border-b border-line/70 pb-2">
        <div className="flex items-center gap-1.5">
          <span className="size-1.5 rounded-full bg-crimson" />
          <span className="font-mono text-[7px] uppercase tracking-[0.22em] text-muted">
            FrameSync
          </span>
        </div>
        <span className="font-mono text-[7px] uppercase tracking-[0.16em] text-muted">
          24 fps
        </span>
      </div>

      <div className="mt-2.5 flex flex-1 gap-2.5">
        <div className="relative flex w-[36%] shrink-0 items-center justify-center overflow-hidden rounded border border-line bg-[linear-gradient(160deg,#1a1a22,#0a0a0f)]">
          <div className="scanlines absolute inset-0 opacity-40" aria-hidden="true" />
          <span className="absolute left-1 top-1 font-mono text-[6px] tracking-widest text-muted">
            9:16
          </span>
          <span className="flex size-7 items-center justify-center rounded-full border border-white/20 bg-white/[0.06]">
            <Play className="ml-0.5 size-3 fill-white text-white" aria-hidden="true" />
          </span>
        </div>

        <div className="flex min-w-0 flex-1 flex-col justify-between gap-1.5">
          {CLIPS.map((clip) => (
            <div
              key={clip.index}
              className="rounded border border-line/70 bg-surface/50 p-1.5"
            >
              <div className="flex items-center gap-1.5">
                <span className="font-mono text-[6px] text-muted">{clip.index}</span>
                <span className={cn("h-1 rounded-full", clip.width, clip.tone)} />
              </div>
              <div className="mt-1 flex gap-0.5">
                {[1, 2, 3, 4, 5, 6].map((beat) => (
                  <span
                    key={beat}
                    className="h-1.5 flex-1 rounded-[1px] bg-line-strong/60"
                  />
                ))}
              </div>
            </div>
          ))}

          <div className="flex h-6 items-end gap-[2px]" aria-hidden="true">
            {BARS.map((height, index) => (
              <span
                key={index}
                className={cn(
                  "flex-1 rounded-[1px]",
                  index % 7 === 0 ? "bg-crimson/70" : "bg-muted/[0.35]",
                )}
                style={{ height: `${Math.max(2, Math.round(height / 2))}px` }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
