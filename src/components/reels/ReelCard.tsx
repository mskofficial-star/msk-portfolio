import { motion, useReducedMotion } from "framer-motion";
import { Play } from "lucide-react";
import type { Reel } from "../../types/portfolio";
import { Badge } from "../ui/Badge";

export function ReelCard({
  reel,
  onOpen,
}: {
  reel: Reel;
  onOpen: () => void;
}) {
  const reduce = useReducedMotion();

  return (
    <motion.button
      type="button"
      onClick={onOpen}
      whileHover={reduce ? undefined : { y: -4 }}
      whileTap={reduce ? undefined : { scale: 0.99 }}
      transition={{ duration: 0.25 }}
      aria-label={`Watch reel: ${reel.title}`}
      className="group relative block w-full overflow-hidden rounded-xl border border-line bg-surface text-left transition-colors duration-300 hover:border-crimson/50"
    >
      <div className="relative aspect-[9/16] overflow-hidden">
        {/* Poster frame — CSS only, no images to break */}
        <div className="absolute inset-0 bg-[linear-gradient(160deg,#191920_0%,#101015_45%,#08080b_100%)]" />
        <div className="scanlines absolute inset-0 opacity-40" aria-hidden="true" />
        <div
          className="absolute -right-10 top-10 size-40 rounded-full bg-crimson/10 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
          aria-hidden="true"
        />

        <span
          aria-hidden="true"
          className="absolute -bottom-6 left-1 select-none font-display text-[10rem] font-extrabold leading-none tracking-[-0.06em] text-white/[0.035]"
        >
          {reel.index}
        </span>

        <div className="relative flex h-full flex-col justify-between p-5">
          <div className="flex items-start justify-between gap-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-crimson">
              {reel.index}
            </span>
            <Badge>{reel.tool}</Badge>
          </div>

          <div className="flex items-center justify-center">
            <span className="relative flex size-14 items-center justify-center rounded-full border border-white/20 bg-white/[0.06] backdrop-blur-sm transition-all duration-300 group-hover:scale-105 group-hover:border-crimson/60 group-hover:bg-crimson/[0.15]">
              <Play
                className="ml-0.5 size-5 fill-white text-white"
                aria-hidden="true"
              />
            </span>
          </div>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
              {reel.category}
            </p>
            <h3 className="mt-2 font-display text-lg font-bold uppercase leading-tight tracking-[-0.01em] text-ink">
              {reel.title}
            </h3>
            <p className="mt-3 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-muted transition-colors group-hover:text-ink">
              Watch reel
              <span aria-hidden="true" className="text-crimson">
                ↗
              </span>
            </p>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/[0.04] transition-colors duration-300 group-hover:ring-crimson/20"
        />
      </div>
    </motion.button>
  );
}
