import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check } from "lucide-react";
import { EASE } from "../../lib/motion";

/** Small bottom-center confirmation toast. Announced politely for a11y. */
export function Toast({
  visible,
  message,
}: {
  visible: boolean;
  message: string;
}) {
  const reduce = useReducedMotion();

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 bottom-6 z-[90] flex justify-center px-4"
    >
      <AnimatePresence>
        {visible ? (
          <motion.div
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: reduce ? 0.01 : 0.25, ease: EASE }}
            className="flex items-center gap-2 rounded-full border border-line-strong bg-surface-2 px-4 py-2.5 text-sm text-ink shadow-[0_12px_40px_rgba(0,0,0,0.55)]"
          >
            <span className="flex size-5 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-400">
              <Check className="size-3.5" aria-hidden="true" />
            </span>
            {message}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
