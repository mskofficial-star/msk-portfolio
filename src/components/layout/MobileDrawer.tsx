import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { useEffect, useRef } from "react";
import { portfolio } from "../../data/portfolio";
import { EASE } from "../../lib/motion";
import { cn } from "../../lib/cn";

export function MobileDrawer({ onClose }: { onClose: () => void }) {
  const reduce = useReducedMotion();
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeRef.current?.focus();
  }, []);

  return (
    <motion.div
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduce ? 0.01 : 0.25, ease: EASE }}
      className="fixed inset-0 z-[80] flex flex-col bg-canvas/[0.98] backdrop-blur-xl md:hidden"
    >
      <div className="flex h-[72px] shrink-0 items-center justify-between border-b border-line/70 px-5">
        <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
          Menu
        </span>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close menu"
          className="flex size-11 items-center justify-center rounded-md border border-line-strong text-ink transition-colors hover:border-crimson/60"
        >
          <X className="size-5" aria-hidden="true" />
        </button>
      </div>

      <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-5 py-6">
        <ul>
          {portfolio.nav.map((link, index) => (
            <motion.li
              key={link.href}
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reduce ? 0 : 0.45,
                ease: EASE,
                delay: reduce ? 0 : 0.06 * index,
              }}
              className="border-b border-line/70"
            >
              <a
                href={link.href}
                onClick={onClose}
                className="flex items-center justify-between gap-4 py-5"
              >
                <span className="flex items-baseline gap-3">
                  <span className="font-mono text-[11px] text-crimson">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="font-display text-3xl font-extrabold uppercase tracking-[-0.01em] text-ink">
                    {link.label}
                  </span>
                </span>
                <ArrowUpRight
                  className="size-5 text-muted"
                  aria-hidden="true"
                />
              </a>
            </motion.li>
          ))}
        </ul>
      </nav>

      <div className="shrink-0 border-t border-line/70 px-5 py-6">
        <div className="flex items-center gap-2">
          <span className="size-2 rounded-full bg-amber" aria-hidden="true" />
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
            {portfolio.identity.availability}
          </span>
        </div>
        <a
          href={portfolio.contact.whatsappHref}
          target="_blank"
          rel="noreferrer noopener"
          className={cn(
            "mt-4 flex min-h-11 items-center justify-center gap-2 rounded-[10px] bg-crimson px-5 py-3 text-sm font-semibold text-white",
            "transition-colors hover:bg-[#ff574d]",
          )}
        >
          Start a conversation
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </a>
        <p className="mt-4 text-center font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
          {portfolio.identity.location}
        </p>
      </div>
    </motion.div>
  );
}
