import { Bot, MapPin, Zap, type LucideIcon } from "lucide-react";

import zephoneIcon from "../../public/logos/zephone-icon.svg";

/** What the site says about itself, and the projects it lists, in one place. */
export const site = {
  name: "Better ScooterFlasher",
  title: "Better ScooterFlasher documentation",
  description: "Documentation of Better ScooterFlasher: reflash and recover electric scooter controllers from a Raspberry Pi or a USB programmer.",
  repoUrl: "https://github.com/Zenoova/better-scooterflasher",
  company: { name: "Zenoova", url: "https://zenoova.com" },
} as const;

export type Project = {
  /** Also the name of its folder in `content/`, when it has documentation here. */
  slug: string;
  name: string;
  description: string;
  /** `/<slug>/` for a project documented here, else the address of the project. */
  href: string;
  logo: typeof zephoneIcon | LucideIcon;
  /** The repository of a documented project: links of its pages that leave `docsPath` are sent there. */
  repoUrl?: string;
  /** The folder of the repository the documentation comes from. */
  docsPath?: string;
  /** The order of the pages in the sidebar. Pages left out follow, in alphabetical order. */
  order?: string[];
};

/** The projects of the dropdown of the navbar. */
export const projects: Project[] = [
  {
    slug: "better-scooterflasher",
    name: "Better ScooterFlasher",
    description: "Scooter controller flashing",
    href: "/better-scooterflasher/",
    logo: Zap,
    repoUrl: site.repoUrl,
    docsPath: "docs",
    order: ["index", "support-matrix", "adapters", "backup-and-recovery", "firmware-catalogs", "device-profiles", "architecture", "testing", "migration-from-scooterflasher"],
  },
  { slug: "zephone", name: "ZePhone", description: "SIP softphone for every device", href: "https://zephone.zenoova.com", logo: zephoneIcon },
  { slug: "deaddrops", name: "DeadDrops", description: "A map of USB dead drops", href: "https://deaddrops.me", logo: MapPin },
  { slug: "better-vigiclient", name: "Better VigiClient", description: "Raspberry Pi robot client", href: "https://github.com/Zenoova/better-vigiclient", logo: Bot },
];
