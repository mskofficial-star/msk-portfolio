import { cn } from "../../lib/cn";

export function Pill({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "min-h-9 rounded-full border px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors duration-200",
        active
          ? "border-crimson bg-crimson text-white"
          : "border-line bg-surface/60 text-muted hover:border-line-strong hover:text-ink",
      )}
    >
      {children}
    </button>
  );
}
