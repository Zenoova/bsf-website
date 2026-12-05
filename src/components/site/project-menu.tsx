"use client";

import { Check, ExternalLink } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

import type { Projects, ZenoovaProject } from "@/lib/projects";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

function ProjectLink({ project, wrap }: { project: ZenoovaProject; wrap: (link: ReactNode) => ReactNode }) {
  const current = project.id === site.projectId;
  const className = cn("flex items-center gap-3 rounded-lg px-2.5 py-2 text-sm transition-colors hover:bg-muted/60", current && "bg-muted/40");
  const content = (
    <>
      <span className="grid size-9 shrink-0 place-items-center overflow-hidden rounded-lg border border-line bg-surface">
        {project.logo ? (
          // The logos come from the list, at addresses unknown while the site is built.
          // eslint-disable-next-line @next/next/no-img-element
          <img src={project.logo} alt="" className="size-6 rounded-[5px] object-contain" />
        ) : (
          <span className="font-serif text-lg" aria-hidden="true">
            {project.name.charAt(0)}
          </span>
        )}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-medium text-foreground">{project.name}</span>
        <span className="block truncate text-xs text-muted-foreground">{project.description}</span>
      </span>
      {current ? <Check className="size-4 shrink-0 text-muted-foreground" aria-label="Current project" /> : null}
    </>
  );
  // The current project is this site: stay on it rather than load its public address.
  return wrap(
    current ? (
      <Link href="/" className={className}>
        {content}
      </Link>
    ) : (
      <a href={project.url} className={className}>
        {content}
      </a>
    ),
  );
}

/** The Zenoova projects, one column per section on wide screens: the content of the menu of the navbar, and of the home page. */
export function ProjectMenu({ projects, wrap = (link) => link, surface = "bg-background" }: { projects: Projects; wrap?: (link: ReactNode) => ReactNode; surface?: string }) {
  if (projects.status !== "ready") {
    return (
      <p className="px-5 py-6 text-sm text-muted-foreground" role="status">
        {projects.status === "loading" ? (
          "Loading the projects…"
        ) : (
          <>
            The list of projects could not be loaded.{" "}
            <a href={site.company.url} className="inline-flex items-center gap-1 text-foreground underline underline-offset-4">
              zenoova.com
              <ExternalLink className="size-3" aria-hidden="true" />
            </a>
          </>
        )}
      </p>
    );
  }
  return (
    <div className="grid gap-px bg-line md:grid-cols-3">
      {projects.sections.map((section) => (
        <section key={section.id} className={cn("p-2.5", surface)}>
          <h2 className="px-2.5 pt-1.5 font-mono text-xs tracking-widest text-muted-foreground uppercase">{section.title}</h2>
          <p className="px-2.5 pt-1 pb-2.5 text-xs text-muted-foreground">{section.description}</p>
          <ul className="flex flex-col gap-0.5">
            {section.projects.map((project) => (
              <li key={project.id}>
                <ProjectLink project={project} wrap={wrap} />
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
