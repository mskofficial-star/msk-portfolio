import type { ReactNode } from "react";
import { cn } from "../../lib/cn";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  external?: boolean;
  className?: string;
  download?: boolean;
};

const base =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-[10px] px-5 py-3 text-sm font-semibold tracking-wide transition-all duration-200";

const variants = {
  primary:
    "bg-crimson text-white hover:bg-[#ff574d] active:bg-[#e6342a] shadow-[0_8px_30px_rgba(255,59,48,0.18)]",
  secondary:
    "border border-line-strong bg-transparent text-ink hover:border-crimson/60 hover:bg-crimson/[0.06]",
};

export function Button({
  href,
  children,
  variant = "primary",
  external,
  className,
  download,
}: ButtonProps) {
  return (
    <a
      href={href}
      className={cn(base, variants[variant], className)}
      {...(external ? { target: "_blank", rel: "noreferrer noopener" } : {})}
      {...(download ? { download: "" } : {})}
    >
      {children}
    </a>
  );
}
