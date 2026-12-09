import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Loader2, X } from "lucide-react";
import { lazy, Suspense, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import type { Reel } from "../../types/portfolio";
import { EASE } from "../../lib/motion";
import { Badge } from "../ui/Badge";

const InstagramEmbed = lazy(() => import("./InstagramEmbed"));

const FOCUSABLE =
  'a[href], button:not([disabled]), iframe, [tabindex]:not([tabindex="-1"])';

export function ReelLightbox({
  reel,
  onClose,
}: {
  reel: Reel;
  onClose: () => void;
}) {
  const reduce = useReducedMotion();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab") return;

      const nodes = dialogRef.current?.querySelectorAll<HTMLElement>(FOCUSABLE);
      if (!nodes) return;
      const list = Array.from(nodes).filter(
        (el) => !el.hasAttribute("disabled") && el.offsetParent !== null,
      );
      if (list.length === 0) return;

      const first = list[0];
      const last = list[list.length - 1];
      const active = document.activeElement;

      if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus?.();
    };
  }, [onClose]);

  return createPortal(
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduce ? 0.01 : 0.2 }}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className="absolute inset-0 bg-black/[0.82] backdrop-blur-md"
        aria-hidden="true"
      />

      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="reel-dialog-title"
        initial={reduce ? false : { opacity: 0, y: 18, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={reduce ? undefined : { opacity: 0, y: 12, scale: 0.98 }}
        transition={{ duration: reduce ? 0.01 : 0.32, ease: EASE }}
        className="relative z-10 w-full max-w-[440px]"
      >
        <div className="mb-3 flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-crimson">
              Reel {reel.index} / {reel.tool}
            </p>
            <h3
              id="reel-dialog-title"
              className="mt-1 truncate font-display text-base font-bold uppercase tracking-[-0.01em] text-ink"
            >
              {reel.title}
            </h3>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close reel"
            className="flex size-10 shrink-0 items-center justify-center rounded-full border border-line-strong bg-surface text-ink transition-colors hover:border-crimson/60 hover:bg-surface-2"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </div>

        <div className="rounded-2xl border border-line bg-surface p-2.5 shadow-[0_30px_80px_rgba(0,0,0,0.65)]">
          <div className="mx-auto h-[min(62svh,560px)] aspect-[9/16] overflow-hidden rounded-xl border border-line bg-[#0e0e13]">
            <Suspense
              fallback={
                <div className="flex h-full items-center justify-center">
                  <Loader2
                    className="size-6 animate-spin text-muted"
                    aria-hidden="true"
                  />
                  <span className="sr-only">Loading reel</span>
                </div>
              }
            >
              <InstagramEmbed embedUrl={reel.embedUrl} title={reel.title} />
            </Suspense>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 px-1 pb-1 pt-3">
            <Badge>{reel.category}</Badge>
            <a
              href={reel.url}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-crimson px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#ff574d]"
            >
              Open on Instagram
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <p className="mt-3 text-center font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
          If the player is blocked, use the Instagram button above
        </p>
      </motion.div>
    </motion.div>,
    document.body,
  );
}
