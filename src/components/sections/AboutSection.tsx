import { MapPin, Sparkles, GraduationCap } from "lucide-react";
import { portfolio } from "../../data/portfolio";
import { Container } from "../layout/Container";
import { Section } from "../layout/Section";
import { Reveal, Stagger, StaggerItem } from "../motion/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

export function AboutSection() {
  return (
    <Section id="about" labelledBy="about-title" className="border-t border-line/60">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <SectionHeading
              id="about-title"
              eyebrow="About"
              title="Between the Cut and the Code"
            />

            <Reveal delay={0.1} className="mt-8">
              <div className="rounded-2xl border border-line bg-surface p-6">
                <ul className="space-y-5">
                  <li className="flex gap-3">
                    <GraduationCap
                      className="mt-0.5 size-4 shrink-0 text-crimson"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
                        Education
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-ink/[0.85]">
                        {portfolio.identity.education}
                      </p>
                    </div>
                  </li>
                  <li className="flex gap-3">
                    <MapPin
                      className="mt-0.5 size-4 shrink-0 text-crimson"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
                        Based in
                      </p>
                      <p className="mt-1.5 text-sm text-ink/[0.85]">
                        {portfolio.identity.location}
                      </p>
                    </div>
                  </li>
                  <li className="flex gap-3">
                    <Sparkles
                      className="mt-0.5 size-4 shrink-0 text-amber"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
                        Status
                      </p>
                      <p className="mt-1.5 text-sm text-ink/[0.85]">
                        {portfolio.identity.availability} — edits, builds,
                        internships
                      </p>
                    </div>
                  </li>
                </ul>
              </div>
            </Reveal>
          </div>

          <Stagger className="space-y-5">
            {portfolio.about.map((paragraph, index) => (
              <StaggerItem key={paragraph}>
                <p
                  className={
                    index === 0
                      ? "text-balance text-lg leading-relaxed text-ink/90 sm:text-xl"
                      : "text-[15px] leading-relaxed text-muted sm:text-base"
                  }
                >
                  {paragraph}
                </p>
              </StaggerItem>
            ))}

            <StaggerItem>
              <div className="flex items-center gap-3 border-t border-line/70 pt-5">
                <span className="h-px w-10 bg-crimson" aria-hidden="true" />
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                  CapCut · CSE · Builds
                </p>
              </div>
            </StaggerItem>
          </Stagger>
        </div>
      </Container>
    </Section>
  );
}
