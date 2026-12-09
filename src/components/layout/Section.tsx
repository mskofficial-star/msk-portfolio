import type { ReactNode } from "react";
import { cn } from "../../lib/cn";

export function Section({
  id,
  children,
  className,
  labelledBy,
}: {
  id?: string;
  children: ReactNode;
  className?: string;
  labelledBy?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn(
        "relative scroll-mt-24 py-20 sm:py-28 lg:py-32",
        className,
      )}
    >
      {children}
    </section>
  );
}
