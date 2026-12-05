import Link from "next/link";

import { GitHubMark, ZenoovaMark } from "@/components/site/logos";
import { MobileMenu } from "@/components/site/mobile-menu";
import { ProjectSwitcher } from "@/components/site/project-switcher";
import { docSets } from "@/lib/docs";
import { site } from "@/lib/site";

/** The navbar of the Zenoova sites: the mark of the company, a slash, the switcher of its projects, then the links. */
export function Navbar() {
  const sets = docSets();
  const links = sets.map((set) => ({ label: sets.length === 1 ? "Documentation" : set.project.name, href: set.href }));
  const pages = sets.flatMap((set) => set.docs.map((doc) => ({ label: doc.title, href: doc.href })));
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-background/70 backdrop-blur-xl has-data-[state=open]:bg-background">
      <div className="mx-auto flex h-(--nav) max-w-(--page) items-center gap-1 px-3 sm:px-5">
        <a href={site.company.url} aria-label={site.company.name} className="grid h-9 shrink-0 place-items-center rounded-lg px-2 text-foreground transition-colors hover:bg-muted/60">
          <ZenoovaMark className="h-[1.15rem] w-auto" />
        </a>
        <span className="text-xl font-light text-line-strong select-none" aria-hidden="true">
          /
        </span>
        <ProjectSwitcher />
        <nav className="ml-3 hidden items-center gap-0.5 md:flex" aria-label="Main">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="rounded-lg px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-muted/60 hover:text-foreground">
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex shrink-0 items-center gap-1.5">
          <a href={site.repoUrl} className="flex h-9 items-center gap-2 rounded-lg px-3 text-sm text-muted-foreground transition-colors hover:bg-muted/60 hover:text-foreground">
            <GitHubMark />
            <span className="max-sm:sr-only">GitHub</span>
          </a>
          <MobileMenu links={links} pages={pages} />
        </div>
      </div>
    </header>
  );
}
