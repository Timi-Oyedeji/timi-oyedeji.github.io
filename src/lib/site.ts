// Values derived from the site configuration, shared between components.
// Evaluated at build time (static site generation).
import { existsSync } from "node:fs";
import { join } from "node:path";
import { siteConfig } from "../config";
import type { IconName } from "./icons";

export const displayName = siteConfig.honorific
  ? `${siteConfig.honorific} ${siteConfig.name}`
  : siteConfig.name;

const social = siteConfig.social;

/**
 * Public URL of the CV, or undefined when no PDF is configured or the file is
 * not (yet) present in /public. Checked at build time.
 */
const cvPath = siteConfig.cv.pdf
  ? join(process.cwd(), "public", siteConfig.cv.pdf)
  : undefined;

export const cvUrl =
  cvPath && existsSync(cvPath) ? siteConfig.cv.pdf : undefined;



/** Whether each section has content to show. */
export const hasSection = {
  about: siteConfig.aboutMe.length > 0,
  research: siteConfig.research.groups.some((g) => g.areas.length > 0),
  projects: siteConfig.projects.length > 0,
  publications: siteConfig.publications.length > 0,
  // The CV PDF is offered via the hero button; this section only appears once
  // experience or education entries are added.
  cv: siteConfig.experience.length > 0 || siteConfig.education.length > 0,
  contact: Boolean(social.email || social.linkedin),
};

export type SectionId = keyof typeof hasSection;

const allSections: { id: SectionId; label: string }[] = [
  { id: "about", label: "About" },
  { id: "research", label: "Research" },
  { id: "projects", label: "Projects" },
  { id: "publications", label: "Publications" },
  { id: "cv", label: "CV" },
  { id: "contact", label: "Contact" },
];

/** Sections in page order, limited to those with content. */
export const navSections = allSections.filter((s) => hasSection[s.id]);

export interface SocialLink {
  label: string;
  href: string;
  icon: IconName;
  external: boolean;
}

const socialCandidates: (SocialLink | false)[] = [
  !!social.email && {
    label: "Email",
    href: `mailto:${social.email}`,
    icon: "mail",
    external: false,
  },
  !!social.linkedin && {
    label: "LinkedIn",
    href: social.linkedin,
    icon: "linkedin",
    external: true,
  },
  !!social.github && {
    label: "GitHub",
    href: social.github,
    icon: "github",
    external: true,
  },
  !!social.googleScholar && {
    label: "Google Scholar",
    href: social.googleScholar,
    icon: "scholar",
    external: true,
  },
  !!social.orcid && {
    label: "ORCID",
    href: social.orcid,
    icon: "orcid",
    external: true,
  },
  !!social.twitter && {
    label: "X",
    href: social.twitter,
    icon: "x",
    external: true,
  },
];

/** Social and profile links that have been configured, in display order. */
export const socialLinks = socialCandidates.filter(
  (link): link is SocialLink => Boolean(link),
);

/** Profile links only (everything except email). */
export const profileLinks = socialLinks.filter((link) => link.icon !== "mail");

/** Readable form of a URL for link text: host and path, no protocol. */
export function displayUrl(url: string): string {
  const { host, pathname } = new URL(url);
  return `${host}${pathname}`.replace(/\/$/, "");
}
