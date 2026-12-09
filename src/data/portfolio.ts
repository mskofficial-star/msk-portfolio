import type { PortfolioData } from "../types/portfolio";

/**
 * SINGLE SOURCE OF TRUTH
 * ----------------------
 * Every name, reel, build, skill, and contact detail on the site lives here.
 * Edit this file only — components read from it.
 *
 * • Rename a reel: edit `title` (and `category` if needed).
 * • Swap a project: edit `builds` — keep `preview` as "campus" | "framesync" | "utility"
 *   or remove `links` entries to hide buttons.
 * • Add a social link: fill `email`, `instagram`, `github`, or `linkedin`.
 *   Empty values are hidden automatically (no dead placeholder links).
 */
export const portfolio: PortfolioData = {
  identity: {
    name: "Shaik Masud",
    monogram: "SM",
    role: "CSE Student & CapCut Editor",
    headline: "Crafting High-Impact Edits & Digital Builds.",
    subheadline:
      "CSE Diploma student, CapCut short-form video editor, and builder combining sharp visual pacing with practical web and software projects.",
    availability: "Open to Projects",
    location: "Kodad, Telangana",
    education:
      "2nd-Year Diploma in Computer Science & Engineering · Anurag Engineering College, Kodad",
  },

  nav: [
    { label: "Reels", href: "#reels" },
    { label: "Builds", href: "#builds" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ],

  hero: {
    titleLines: ["CRAFTING", "HIGH-IMPACT", "EDITS & BUILDS."],
    ctas: [
      { label: "Watch My Edits", href: "#reels", variant: "primary" },
      { label: "Explore Builds", href: "#builds", variant: "secondary" },
    ],
    metadata: ["9:16 CapCut Reels", "CSE Builds", "Kodad, Telangana"],
  },

  reels: [
    {
      id: "reel-01",
      index: "01",
      title: "Reel Cut 01 — Rhythm & Pacing",
      category: "Beat-Synced Edits",
      tool: "CapCut",
      url: "https://www.instagram.com/reel/Deb6pGHhGpS/",
      embedUrl: "https://www.instagram.com/reel/Deb6pGHhGpS/embed",
    },
    {
      id: "reel-02",
      index: "02",
      title: "Reel Cut 02 — Motion & Transitions",
      category: "Transitions & Motion",
      tool: "CapCut",
      url: "https://www.instagram.com/reel/DeUZpVThb26/",
      embedUrl: "https://www.instagram.com/reel/DeUZpVThb26/embed",
    },
    {
      id: "reel-03",
      index: "03",
      title: "Reel Cut 03 — Cinematic Visual Cut",
      category: "Visual Storytelling",
      tool: "CapCut",
      url: "https://www.instagram.com/reel/Dd_7se7T_10/",
      embedUrl: "https://www.instagram.com/reel/Dd_7se7T_10/embed",
    },
  ],

  builds: [
    {
      id: "build-01",
      index: "01",
      title: "Campus Hub — Diploma Resource Portal",
      summary:
        "Mobile-first web hub organizing semester study notes, previous exam papers, and internship updates for diploma students in one searchable place.",
      role:
        "Focused on fast navigation, clean card hierarchy, and mobile readability.",
      stack: ["React", "Tailwind CSS", "Vite"],
      links: [],
      preview: "campus",
    },
    {
      id: "build-02",
      index: "02",
      title: "FrameSync — Creator Reel & Cut Board",
      summary:
        "Dark-mode web showcase and pre-production board built for vertical video editors to organize 9:16 clips, beat cues, and visual references.",
      role:
        "Designed with cinematic contrast, smooth micro-interactions, and responsive 9:16 framing.",
      stack: ["TypeScript", "React", "Framer Motion"],
      links: [],
      preview: "framesync",
    },
    {
      id: "build-03",
      index: "03",
      title: "CSE Student Utility Suite",
      summary:
        "Modular C console toolkit for calculating subject-wise attendance percentages, internal marks, and exam prep progress with local file storage.",
      role:
        "Built to apply core C programming, data structures, and file I/O concepts from Diploma CSE coursework.",
      stack: ["C Programming", "File I/O", "CLI"],
      links: [],
      preview: "utility",
    },
  ],

  skills: [
    {
      title: "Post-Production & Visuals",
      caption: "Short-form craft",
      items: [
        "CapCut",
        "9:16 Short-Form Editing",
        "Beat-Synced Cuts",
        "Keyframe Transitions",
        "Motion Effects",
        "Color Grading",
      ],
    },
    {
      title: "CSE & Digital Building",
      caption: "Code & interface",
      items: [
        "C Programming",
        "HTML / CSS / JavaScript",
        "React & Tailwind CSS",
        "Responsive UI Design",
        "Computer Fundamentals",
        "Rapid Prototyping",
      ],
    },
  ],

  about: [
    "I'm Shaik Masud, a 2nd-year Diploma student in Computer Science & Engineering at Anurag Engineering College, Kodad. My work sits between two tracks: short-form video editing in CapCut and building things for the web and the console.",
    "On the editing side, I care about rhythm — cutting to the beat, shaping transitions, and keeping every second of a 9:16 frame intentional. On the build side, I turn what I learn in CSE into practical projects: study portals, creator tools, and small utilities.",
    "I'm open to collaborations, freelance edits, and internships where visual storytelling and technical building meet.",
  ],

  contact: {
    phoneLabel: "+91 93986 58769",
    phoneHref: "tel:+919398658769",
    whatsappHref: "https://wa.me/919398658769",
    // Fill these in when ready — empty values render nothing:
    // email: "you@example.com",
    // instagram: "https://instagram.com/yourhandle",
    // github: "https://github.com/yourhandle",
    // linkedin: "https://linkedin.com/in/yourhandle",
  },

  seo: {
    siteUrl: "https://mskofficial-star.github.io/msk-portfolio",
    title: "Shaik Masud — CSE Student & CapCut Editor",
    description:
      "Portfolio of Shaik Masud — 2nd-year CSE diploma student, CapCut short-form editor, and builder of web and software projects.",
  },
};
