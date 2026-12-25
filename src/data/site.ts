export const SITE = {
  name: "Poojil Tripathi",
  title: "Poojil Tripathi",
  titleTemplate: "%s — Poojil Tripathi",
  url: "https://putrip.blog",
  description:
    "Solutions Architect at AWS and computer engineer focused on cloud architecture, cybersecurity, data protection, and embedded AI.",
  repoUrl: "https://github.com/putr1p/portfolio",
} as const;

export const HOME = {
  eyebrow: "Solutions Architect · AWS",
  title: "Poojil Tripathi",
  bio: "Solutions Architect at AWS and computer engineer focused on cloud architecture, cybersecurity, and data protection. Lately exploring how to run AI models on resource-constrained embedded hardware.",
} as const;

export const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about/" },
  { label: "Experiences", href: "/experiences/" },
  { label: "Projects", href: "/projects/" },
  { label: "Blog", href: "/blog/" },
  { label: "Contact", href: "/contact/" },
] as const;

export interface SocialLink {
  name: "GitHub" | "LinkedIn" | "Twitter";
  url: string;
}

export const SOCIALS: readonly SocialLink[] = [
  { name: "GitHub", url: "https://github.com/putr1p" },
  { name: "LinkedIn", url: "" },
  { name: "Twitter", url: "" },
];

export function getActiveSocials(): SocialLink[] {
  return SOCIALS.filter((s) => Boolean(s.url.trim()));
}
