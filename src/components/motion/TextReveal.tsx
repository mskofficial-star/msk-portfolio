import { motion, useReducedMotion } from "framer-motion";
import { EASE } from "../../lib/motion";
import { cn } from "../../lib/cn";

type TextRevealProps = {
  lines: string[];
  className?: string;
  /** Style the last line in the crimson accent. */
  accentLast?: boolean;
};

/** Hero headline: each line rises out of a mask, staggered. */
export function TextReveal({ lines, className, accentLast }: TextRevealProps) {
  const reduce = useReducedMotion();

  if (reduce) {
    return (
      <h1 className={className}>
        {lines.map((line, index) => (
          <span
            key={line}
            className={cn(
              "block",
              accentLast && index === lines.length - 1 && "text-crimson",
            )}
          >
            {line}
          </span>
        ))}
      </h1>
    );
  }

  return (
    <motion.h1
      className={className}
      initial="hidden"
      animate="show"
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } },
      }}
    >
      {lines.map((line, index) => (
        <span key={line} className="block overflow-hidden pb-[0.08em]">
          <motion.span
            className={cn(
              "block",
              accentLast && index === lines.length - 1 && "text-crimson",
            )}
            variants={{
              hidden: { y: "110%" },
              show: { y: "0%", transition: { duration: 0.85, ease: EASE } },
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </motion.h1>
  );
}
