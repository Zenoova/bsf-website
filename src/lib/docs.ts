import fs from "node:fs";
import path from "node:path";

import { docProjects, type DocProject } from "@/lib/site";

// The documentation is plain Markdown: `content/<project slug>/<page>.md`, `index.md` being the first page of a project. A new
// file is a new page; nothing else has to be declared. This module reads the files while the site is built.

const root = path.join(process.cwd(), "content");

export type Doc = { slug: string; title: string; href: string; source: string };
export type DocSet = { project: DocProject; href: string; docs: Doc[] };

function readDocs(project: DocProject): Doc[] {
  const folder = path.join(root, project.slug);
  if (!fs.existsSync(folder)) return [];
  const rank = (slug: string) => {
    const index = project.order?.indexOf(slug) ?? -1;
    return index === -1 ? Number.MAX_SAFE_INTEGER : index;
  };
  return fs
    .readdirSync(folder)
    .filter((file) => file.endsWith(".md"))
    .map((file) => {
      const slug = file.slice(0, -3);
      const source = fs.readFileSync(path.join(folder, file), "utf8");
      const title = /^# (.+)$/m.exec(source)?.[1].replaceAll("`", "") ?? slug;
      const href = slug === "index" ? `/${project.slug}/` : `/${project.slug}/${slug}/`;
      return { slug, title, href, source };
    })
    .sort((a, b) => rank(a.slug) - rank(b.slug) || a.slug.localeCompare(b.slug));
}

/** Every project that has documentation here. */
export function docSets(): DocSet[] {
  return docProjects.map((project) => ({ project, href: `/${project.slug}/`, docs: readDocs(project) })).filter((set) => set.docs.length > 0);
}

export function docSet(slug: string): DocSet | undefined {
  return docSets().find((set) => set.project.slug === slug);
}

/**
 * Turns a link written for the repository into a link of the site: `other.md#part` leads to that page, and a file which is not
 * documentation (`../src/...`) is opened on GitHub. Anything else is left alone.
 */
export function resolveLink(href: string, { project, docs }: DocSet): string {
  if (/^([a-z]+:|#|\/)/i.test(href)) return href;
  const [target, anchor] = href.split("#");
  const page = docs.find((doc) => target.replace(/^\.\//, "") === `${doc.slug}.md`);
  if (page) return anchor ? `${page.href}#${anchor}` : page.href;
  if (!project.repoUrl) return href;
  return `${project.repoUrl}/blob/main/${path.posix.join(project.docsPath ?? "", href)}`;
}
