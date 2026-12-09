import { AnimatePresence } from "framer-motion";
import { Menu } from "lucide-react";
import { useEffect, useState } from "react";
import { portfolio } from "../../data/portfolio";
import { useBodyScrollLock } from "../../lib/useBodyScrollLock";
import { Container } from "./Container";
import { MobileDrawer } from "./MobileDrawer";

export function Navbar() {
  const [open, setOpen] = useState(false);
  useBodyScrollLock(open);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-[70] border-b border-line/70 bg-canvas/80 backdrop-blur-xl">
        <Container className="flex h-[72px] items-center justify-between gap-4">
          <div className="flex min-w-0 items-center gap-3">
            <a
              href="#top"
              className="group flex items-center gap-3"
              aria-label={`${portfolio.identity.name} — back to top`}
            >
              <span className="flex size-9 shrink-0 items-center justify-center rounded-md border border-line-strong bg-surface font-display text-sm font-extrabold tracking-tight text-ink transition-colors duration-200 group-hover:border-crimson/60">
                {portfolio.identity.monogram}
              </span>
              <span className="hidden font-display text-sm font-bold uppercase tracking-[0.08em] text-ink sm:block">
                {portfolio.identity.name}
              </span>
            </a>

            <span className="hidden items-center gap-2 rounded-full border border-line bg-surface/60 py-1 pl-2 pr-3 lg:flex">
              <span className="relative flex size-2" aria-hidden="true">
                <span className="absolute inline-flex size-full rounded-full bg-amber/60 motion-safe:animate-ping" />
                <span className="relative inline-flex size-2 rounded-full bg-amber" />
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                {portfolio.identity.availability}
              </span>
            </span>
          </div>

          <nav aria-label="Primary" className="hidden md:block">
            <ul className="flex items-center gap-7">
              {portfolio.nav.map((link, index) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="group flex items-center gap-2 text-[13px] font-medium text-muted transition-colors duration-200 hover:text-ink"
                  >
                    <span className="font-mono text-[10px] text-crimson/80 transition-colors group-hover:text-crimson">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label="Open menu"
            className="flex size-11 items-center justify-center rounded-md border border-line-strong text-ink transition-colors hover:border-crimson/60 md:hidden"
          >
            <Menu className="size-5" aria-hidden="true" />
          </button>
        </Container>
      </header>

      <AnimatePresence>
        {open ? <MobileDrawer onClose={() => setOpen(false)} /> : null}
      </AnimatePresence>
    </>
  );
}
