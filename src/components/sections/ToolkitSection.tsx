import { portfolio } from "../../data/portfolio";
import { Container } from "../layout/Container";
import { Section } from "../layout/Section";
import { Reveal } from "../motion/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

export function ToolkitSection() {
  return (
    <Section id="toolkit" labelledBy="toolkit-title" className="border-t border-line/60">
      <Container>
        <SectionHeading
          id="toolkit-title"
          eyebrow="The Toolkit"
          title="Two Tracks, One Craft"
          description="Editing and engineering reinforce each other — pacing, structure, and a bias toward shipping something real."
        />

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 sm:gap-5">
          {portfolio.skills.map((track, trackIndex) => (
            <Reveal key={track.title} delay={trackIndex * 0.08}>
              <div className="h-full rounded-2xl border border-line bg-surface p-6 sm:p-7">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                  {track.caption}
                </p>
                <h3 className="mt-3 font-display text-xl font-bold uppercase tracking-[-0.01em] text-ink sm:text-2xl">
                  {track.title}
                </h3>

                <ul className="mt-6">
                  {track.items.map((item, index) => (
                    <li
                      key={item}
                      className="group flex items-center gap-4 border-t border-line/70 py-3 last:border-b"
                    >
                      <span className="font-mono text-[10px] text-crimson/80 transition-colors group-hover:text-crimson">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="text-sm text-ink/[0.85] transition-colors group-hover:text-ink">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
