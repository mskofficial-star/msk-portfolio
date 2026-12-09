import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useMemo, useState } from "react";
import { portfolio } from "../../data/portfolio";
import type { Reel, ReelCategory } from "../../types/portfolio";
import { EASE } from "../../lib/motion";
import { useBodyScrollLock } from "../../lib/useBodyScrollLock";
import { Container } from "../layout/Container";
import { Section } from "../layout/Section";
import { Reveal } from "../motion/Reveal";
import { SectionHeading } from "../ui/SectionHeading";
import { ReelCard } from "../reels/ReelCard";
import { ReelFilter } from "../reels/ReelFilter";
import { ReelLightbox } from "../reels/ReelLightbox";

type Filter = "All" | ReelCategory;

export function ReelsSection() {
  const [filter, setFilter] = useState<Filter>("All");
  const [activeReel, setActiveReel] = useState<Reel | null>(null);
  const reduce = useReducedMotion();
  useBodyScrollLock(activeReel !== null);

  const categories = useMemo<string[]>(
    () => ["All", ...Array.from(new Set(portfolio.reels.map((reel) => reel.category)))],
    [],
  );

  const reels =
    filter === "All"
      ? portfolio.reels
      : portfolio.reels.filter((reel) => reel.category === filter);

  return (
    <Section id="reels" labelledBy="reels-title" className="border-t border-line/60">
      <Container>
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            id="reels-title"
            eyebrow="The Reel Cut"
            title="Featured Video Edits"
            description="Vertical cuts built for the scroll — paced to the beat, shaped with clean transitions, and graded for a cinematic frame."
          />
          <Reveal className="shrink-0" delay={0.1}>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
              <span className="text-crimson">{String(reels.length).padStart(2, "0")}</span>{" "}
              / {String(portfolio.reels.length).padStart(2, "0")} cuts
            </p>
          </Reveal>
        </div>

        <Reveal className="mt-9" delay={0.05}>
          <ReelFilter
            categories={categories}
            active={filter}
            onChange={(category) => setFilter(category as Filter)}
          />
        </Reveal>

        <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {reels.map((reel) => (
              <motion.div
                key={reel.id}
                layout={!reduce}
                initial={reduce ? false : { opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduce ? undefined : { opacity: 0, scale: 0.98 }}
                transition={{ duration: reduce ? 0 : 0.3, ease: EASE }}
              >
                <ReelCard reel={reel} onOpen={() => setActiveReel(reel)} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </Container>

      <AnimatePresence>
        {activeReel ? (
          <ReelLightbox reel={activeReel} onClose={() => setActiveReel(null)} />
        ) : null}
      </AnimatePresence>
    </Section>
  );
}
