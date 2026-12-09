import type { ReactNode } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MessageCircle,
  Phone,
} from "lucide-react";
import { GithubIcon, InstagramIcon, LinkedinIcon } from "../ui/BrandIcons";
import { portfolio } from "../../data/portfolio";
import { useCopyToClipboard } from "../../lib/useCopyToClipboard";
import { Toast } from "../ui/Toast";

const actionBase =
  "flex min-h-14 w-full items-center justify-between gap-3 rounded-xl px-5 py-4 text-left transition-colors duration-200";

export function ContactPanel() {
  const { contact } = portfolio;
  const { state, copy } = useCopyToClipboard();
  const digits = contact.phoneHref.replace(/^tel:/, "");

  const socials: Array<{ label: string; href: string; icon: ReactNode }> = [];
  if (contact.email) {
    socials.push({
      label: "Email",
      href: `mailto:${contact.email}`,
      icon: <Mail className="size-4" aria-hidden="true" />,
    });
  }
  if (contact.instagram) {
    socials.push({
      label: "Instagram",
      href: contact.instagram,
      icon: <InstagramIcon className="size-4" />,
    });
  }
  if (contact.github) {
    socials.push({
      label: "GitHub",
      href: contact.github,
      icon: <GithubIcon className="size-4" />,
    });
  }
  if (contact.linkedin) {
    socials.push({
      label: "LinkedIn",
      href: contact.linkedin,
      icon: <LinkedinIcon className="size-4" />,
    });
  }

  return (
    <div>
      <div className="space-y-3">
        <a
          href={contact.phoneHref}
          className={`${actionBase} bg-crimson text-white hover:bg-[#ff574d]`}
        >
          <span className="flex items-center gap-3">
            <Phone className="size-5" aria-hidden="true" />
            <span>
              <span className="block text-sm font-semibold">Call now</span>
              <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-white/75">
                {contact.phoneLabel}
              </span>
            </span>
          </span>
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </a>

        <a
          href={contact.whatsappHref}
          target="_blank"
          rel="noreferrer noopener"
          className={`${actionBase} border border-line-strong bg-canvas/40 text-ink hover:border-emerald-400/50 hover:bg-emerald-400/[0.06]`}
        >
          <span className="flex items-center gap-3">
            <MessageCircle
              className="size-5 text-emerald-400"
              aria-hidden="true"
            />
            <span>
              <span className="block text-sm font-semibold">WhatsApp</span>
              <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                Quick chat
              </span>
            </span>
          </span>
          <ArrowUpRight className="size-4 text-muted" aria-hidden="true" />
        </a>

        <button
          type="button"
          onClick={() => void copy(digits)}
          className={`${actionBase} border border-line-strong bg-canvas/40 text-ink hover:border-crimson/50 hover:bg-crimson/[0.05]`}
        >
          <span className="flex items-center gap-3">
            {state === "copied" ? (
              <Check className="size-5 text-emerald-400" aria-hidden="true" />
            ) : (
              <Copy className="size-5 text-muted" aria-hidden="true" />
            )}
            <span>
              <span className="block text-sm font-semibold">
                {state === "copied" ? "Copied" : "Copy number"}
              </span>
              <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                {state === "copied" ? "Ready to paste" : "One click"}
              </span>
            </span>
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
            {state === "copied" ? "done" : "copy"}
          </span>
        </button>
      </div>

      {socials.length > 0 ? (
        <div className="mt-5 flex flex-wrap items-center gap-2">
          {socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target={social.href.startsWith("mailto:") ? undefined : "_blank"}
              rel="noreferrer noopener"
              className="inline-flex min-h-9 items-center gap-2 rounded-full border border-line-strong px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted transition-colors hover:border-crimson/50 hover:text-ink"
            >
              {social.icon}
              {social.label}
            </a>
          ))}
        </div>
      ) : null}

      <Toast visible={state === "copied"} message="Number copied to clipboard" />
    </div>
  );
}
