/** Display categories for the reel filter. Keep in sync with `reels` in portfolio.ts. */
export type ReelCategory =
  | "Beat-Synced Edits"
  | "Transitions & Motion"
  | "Visual Storytelling";

export interface Reel {
  id: string;
  /** Two-digit display index, e.g. "01". */
  index: string;
  title: string;
  category: ReelCategory;
  tool: string;
  /** Public reel URL used by the fallback button. */
  url: string;
  /** Instagram embed URL used inside the lightbox iframe. */
  embedUrl: string;
}

export interface BuildLink {
  label: string;
  url: string;
}

export interface Build {
  id: string;
  index: string;
  title: string;
  summary: string;
  role: string;
  stack: string[];
  /** Optional. Empty arrays render no buttons. */
  links: BuildLink[];
  /** Selects the CSS/SVG preview mockup. */
  preview: "campus" | "framesync" | "utility";
}

export interface SkillTrack {
  title: string;
  caption: string;
  items: string[];
}

export interface NavLink {
  label: string;
  href: string;
}

export interface Identity {
  name: string;
  monogram: string;
  role: string;
  headline: string;
  subheadline: string;
  availability: string;
  location: string;
  education: string;
}

export interface HeroCta {
  label: string;
  href: string;
  variant: "primary" | "secondary";
}

export interface Hero {
  /** Rendered one line at a time with a staggered reveal. */
  titleLines: string[];
  ctas: HeroCta[];
  metadata: string[];
}

export interface Contact {
  phoneLabel: string;
  /** Full tel: href, digits only after the scheme. */
  phoneHref: string;
  whatsappHref: string;
  /** Optional. Empty/undefined fields are hidden automatically. */
  email?: string;
  instagram?: string;
  github?: string;
  linkedin?: string;
}

export interface Seo {
  siteUrl: string;
  title: string;
  description: string;
}

export interface PortfolioData {
  identity: Identity;
  nav: NavLink[];
  hero: Hero;
  reels: Reel[];
  builds: Build[];
  skills: SkillTrack[];
  about: string[];
  contact: Contact;
  seo: Seo;
}
