import { ArrowUp } from "lucide-react";
import { portfolio } from "../../data/portfolio";
import { Container } from "./Container";

export function Footer() {
  const year = new Date().getFullYear();
  const { identity, contact } = portfolio;

  return (
    <footer className="relative z-10 border-t border-line/60">
      <Container className="py-10">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <a href="#top" className="group inline-flex items-center gap-3">
              <span className="flex size-9 items-center justify-center rounded-md border border-line-strong bg-surface font-display text-sm font-extrabold text-ink transition-colors group-hover:border-crimson/60">
                {identity.monogram}
              </span>
              <span>
                <span className="block font-display text-sm font-bold uppercase tracking-[0.06em] text-ink">
                  {identity.name}
                </span>
                <span className="block font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
                  {identity.role}
                </span>
              </span>
            </a>
          </div>

          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {portfolio.nav.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted transition-colors hover:text-ink"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <a
            href="#top"
            className="inline-flex min-h-9 items-center gap-2 self-start rounded-full border border-line-strong px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-muted transition-colors hover:border-crimson/60 hover:text-ink"
          >
            Back to top
            <ArrowUp className="size-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-line/60 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
            © {year} {identity.name} · {identity.location}
          </p>
          <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
            <a
              href={contact.phoneHref}
              className="transition-colors hover:text-ink"
            >
              {contact.phoneLabel}
            </a>{" "}
            · Designed &amp; built by {identity.name}
          </p>
        </div>
      </Container>
    </footer>
  );
}
