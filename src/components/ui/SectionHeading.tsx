import { Reveal } from "../motion/Reveal";
import { cn } from "../../lib/cn";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  id?: string;
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  id,
  className,
}: SectionHeadingProps) {
  return (
    <Reveal className={cn("max-w-3xl", className)}>
      <p className="eyebrow-rule font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
        {eyebrow}
      </p>
      <h2
        id={id}
        className="mt-4 font-display text-3xl font-extrabold uppercase leading-[0.95] tracking-[-0.02em] text-ink sm:text-4xl lg:text-5xl"
      >
        {title}
      </h2>
      {description ? (
        <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-muted sm:text-base">
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}
