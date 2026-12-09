import { ExternalLink } from "lucide-react";
import type { Build } from "../../types/portfolio";
import { cn } from "../../lib/cn";
import { Badge } from "../ui/Badge";
import { BuildThumbnail } from "./BuildThumbnail";

export function BuildCard({
  build,
  wide,
  className,
}: {
  build: Build;
  wide?: boolean;
  className?: string;
}) {
  return (
    <article
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-colors duration-300 hover:border-line-strong",
        wide && "lg:flex-row",
        className,
      )}
    >
      <div
        className={cn(
          "relative shrink-0 overflow-hidden border-b border-line/80 bg-[radial-gradient(120%_120%_at_20%_0%,#15151c_0%,#0b0b10_60%)] p-3 sm:p-4",
          wide && "lg:w-[50%] lg:border-b-0 lg:border-r",
        )}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-crimson/[0.035] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        />
        <div
          className={cn(
            "relative",
            wide ? "lg:h-full lg:min-h-[240px]" : "h-[210px] sm:h-[240px]",
          )}
        >
          <BuildThumbnail preview={build.preview} />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-crimson">
            {build.index}
          </span>
          <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
            Digital Build
          </span>
        </div>

        <h3 className="mt-3 font-display text-xl font-bold uppercase leading-tight tracking-[-0.015em] text-ink sm:text-2xl">
          {build.title}
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-muted">
          {build.summary}
        </p>

        <div className="mt-5 border-t border-line/70 pt-4">
          <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
            Role &amp; Highlight
          </p>
          <p className="mt-2 text-sm leading-relaxed text-ink/75">
            {build.role}
          </p>
        </div>

        <div className="mt-auto flex flex-wrap items-center gap-1.5 pt-5">
          {build.stack.map((tech) => (
            <Badge key={tech}>{tech}</Badge>
          ))}
        </div>

        {build.links.length > 0 ? (
          <div className="mt-4 flex flex-wrap gap-2">
            {build.links.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-line-strong px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-ink transition-colors hover:border-crimson/60 hover:text-white"
              >
                {link.label}
                <ExternalLink className="size-3" aria-hidden="true" />
              </a>
            ))}
          </div>
        ) : null}
      </div>
    </article>
  );
}
