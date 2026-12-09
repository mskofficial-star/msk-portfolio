import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, Play } from "lucide-react";
import { portfolio } from "../../data/portfolio";
import { EASE } from "../../lib/motion";
import { Container } from "../layout/Container";
import { TextReveal } from "../motion/TextReveal";
import { Button } from "../ui/Button";

export function Hero() {
  const reduce = useReducedMotion();
  const { identity, hero } = portfolio;

  const up = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, ease: EASE, delay },
        };

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative flex min-h-svh items-center overflow-hidden pt-[72px]"
    >
      {/* Accent lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-crimson/[0.07] blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.16] [background-image:linear-gradient(to_right,#22222a_1px,transparent_1px),linear-gradient(to_bottom,#22222a_1px,transparent_1px)] [background-size:80px_80px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)]"
      />

      {/* Vertical rail */}
      <div className="pointer-events-none absolute right-6 top-1/2 hidden -translate-y-1/2 lg:block">
        <span className="block font-mono text-[10px] uppercase tracking-[0.32em] text-muted [writing-mode:vertical-rl]">
          Open to projects — Kodad, Telangana
        </span>
      </div>

      <Container className="relative z-10 py-16 sm:py-20">
        <motion.div {...up(0)} className="flex items-center gap-3">
          <span className="size-1.5 rounded-full bg-crimson" aria-hidden="true" />
          <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-muted sm:text-[11px]">
            {identity.name} / Portfolio 2026
          </span>
        </motion.div>

        <TextReveal
          lines={hero.titleLines}
          accentLast
          className="mt-6 font-display text-[clamp(2.55rem,9vw,7.4rem)] font-extrabold uppercase leading-[0.88] tracking-[-0.035em] text-ink"
        />

        <motion.p
          {...up(0.55)}
          className="mt-7 max-w-xl text-balance text-[15px] leading-relaxed text-muted sm:text-base"
        >
          {identity.subheadline}
        </motion.p>

        <motion.div {...up(0.7)} className="mt-9 flex flex-wrap gap-3">
          {hero.ctas.map((cta) => (
            <Button
              key={cta.href}
              href={cta.href}
              variant={cta.variant}
              className="group"
            >
              {cta.variant === "primary" ? (
                <Play className="size-4 fill-current" aria-hidden="true" />
              ) : (
                <ArrowDownRight className="size-4" aria-hidden="true" />
              )}
              {cta.label}
            </Button>
          ))}
        </motion.div>

        <motion.div
          {...up(0.85)}
          className="mt-14 flex flex-col gap-4 border-t border-line/70 pt-5 sm:mt-20 sm:flex-row sm:items-center sm:justify-between"
        >
          <ul className="flex flex-wrap items-center gap-x-3 gap-y-2">
            {hero.metadata.map((item, index) => (
              <li key={item} className="flex items-center gap-3">
                {index > 0 ? (
                  <span className="font-mono text-[10px] text-crimson" aria-hidden="true">
                    //
                  </span>
                ) : null}
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted sm:text-[11px]">
                  {item}
                </span>
              </li>
            ))}
          </ul>

          <a
            href="#reels"
            className="group inline-flex items-center gap-2 self-start font-mono text-[10px] uppercase tracking-[0.2em] text-muted transition-colors hover:text-ink"
          >
            Scroll
            <span className="flex size-7 items-center justify-center rounded-full border border-line-strong transition-colors group-hover:border-crimson/60">
              <ArrowDownRight className="size-3.5" aria-hidden="true" />
            </span>
          </a>
        </motion.div>
      </Container>
    </section>
  );
}
