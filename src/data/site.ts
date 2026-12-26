export const SITE = {
  name: "Poojil Tripathi",
  title: "Poojil Tripathi",
  titleTemplate: "%s — Poojil Tripathi",
  url: "https://putrip.blog",
  description:
    "Poojil Tripathi, Solutions Architect at AWS working in technical sales on security and AI.",
  repoUrl: "https://github.com/putr1p/portfolio",
} as const;

export const HOME = {
  eyebrow: "Solutions Architect · AWS",
  title: "Poojil Tripathi",
  bio: "I work in technical sales as a Solutions Architect at AWS, helping customers with security and AI across pre-sales and post-sales. Outside of work, I've mostly been playing with AI agents.",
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
