import { useCallback, useEffect, useRef, useState } from "react";

type CopyState = "idle" | "copied" | "failed";

/**
 * Copy-to-clipboard with a graceful fallback for browsers that block the
 * async Clipboard API (common on older mobile browsers / insecure contexts).
 */
export function useCopyToClipboard(resetAfterMs = 2200) {
  const [state, setState] = useState<CopyState>("idle");
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => {
    return () => window.clearTimeout(timer.current);
  }, []);

  const copy = useCallback(
    async (value: string) => {
      window.clearTimeout(timer.current);

      const fallback = () => {
        const textarea = document.createElement("textarea");
        textarea.value = value;
        textarea.setAttribute("readonly", "");
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        textarea.style.pointerEvents = "none";
        document.body.appendChild(textarea);
        textarea.select();
        textarea.setSelectionRange(0, value.length);

        let ok = false;
        try {
          ok = document.execCommand("copy");
        } catch {
          ok = false;
        }
        document.body.removeChild(textarea);
        return ok;
      };

      let ok = false;
      try {
        if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(value);
          ok = true;
        } else {
          ok = fallback();
        }
      } catch {
        ok = fallback();
      }

      setState(ok ? "copied" : "failed");
      timer.current = window.setTimeout(() => setState("idle"), resetAfterMs);
      return ok;
    },
    [resetAfterMs],
  );

  return { state, copy };
}
