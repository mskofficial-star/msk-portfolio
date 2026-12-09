import { portfolio } from "../../data/portfolio";
import { Container } from "../layout/Container";
import { Section } from "../layout/Section";
import { Reveal } from "../motion/Reveal";
import { SectionHeading } from "../ui/SectionHeading";
import { BuildCard } from "../builds/BuildCard";

const SPANS = ["lg:col-span-7", "lg:col-span-5", "lg:col-span-12"];

export function BuildsSection() {
  return (
    <Section id="builds" labelledBy="builds-title" className="border-t border-line/60">
      <Container>
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            id="builds-title"
            eyebrow="Digital Builds"
            title="CSE, Web & Creative Tech"
            description="Separate from the edits — practical builds where coursework, interface craft, and rapid prototyping meet."
          />
          <Reveal className="shrink-0" delay={0.1}>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
              <span className="text-crimson">
                {String(portfolio.builds.length).padStart(2, "0")}
              </span>{" "}
              projects
            </p>
          </Reveal>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-12">
          {portfolio.builds.map((build, index) => (
            <Reveal
              key={build.id}
              delay={index * 0.06}
              className={SPANS[index] ?? "lg:col-span-12"}
            >
              <BuildCard build={build} wide={index === 2} />
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
