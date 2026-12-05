/** What the site says about itself, and the projects it documents, in one place. */
export const site = {
  name: "Better ScooterFlasher",
  title: "Better ScooterFlasher documentation",
  description: "Documentation of Better ScooterFlasher: reflash and recover electric scooter controllers from a Raspberry Pi or a USB programmer.",
  repoUrl: "https://github.com/Zenoova/better-scooterflasher",
  company: { name: "Zenoova", url: "https://zenoova.com" },
  /** The id of this project in the list of the Zenoova projects. */
  projectId: "better-scooterflasher",
  /** That list, shared by the sites of Zenoova and read by the browser: https://github.com/Zenoova/zenoova */
  projectsUrl: process.env.NEXT_PUBLIC_PROJECTS_URL ?? "https://zenoova.github.io/zenoova/database/projects.json",
} as const;

export type DocProject = {
  /** Also the name of its folder in `content/`. */
  slug: string;
  name: string;
  /** The repository: links of its pages that leave `docsPath` are sent there. */
  repoUrl?: string;
  /** The folder of the repository the documentation comes from. */
  docsPath?: string;
  /** The order of the pages in the sidebar. Pages left out follow, in alphabetical order. */
  order?: string[];
};

/** The projects documented on this site. */
export const docProjects: DocProject[] = [
  {
    slug: "better-scooterflasher",
    name: "Better ScooterFlasher",
    repoUrl: site.repoUrl,
    docsPath: "docs",
    order: ["index", "support-matrix", "adapters", "backup-and-recovery", "firmware-catalogs", "device-profiles", "architecture", "testing", "migration-from-scooterflasher"],
  },
];
