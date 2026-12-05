"use client";

import Link from "next/link";
import type { ReactNode } from "react";

import type { Logo, Projects, ZenoovaProject } from "@/lib/projects";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

const underline = "decoration-1 underline-offset-[5px] group-hover:underline group-aria-[current=page]:underline";

function ProjectLogo({ logo }: { logo: Logo }) {
  const className = "max-h-5 max-w-7 object-contain";
  return (
    <span className="flex w-7 shrink-0 justify-center">
      {/* The logos come from the list, at addresses unknown while the site is built. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={logo.light} alt="" className={cn(className, "dark:hidden")} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={logo.dark} alt="" className={cn(className, "hidden dark:block")} />
    </span>
  );
}

function ProjectLink({ project, wrap }: { project: ZenoovaProject; wrap: (link: ReactNode) => ReactNode }) {
  const className = "group inline-flex items-center gap-2.5 text-xl leading-8 text-foreground";
  const content = (
    <>
      {project.logo ? <ProjectLogo logo={project.logo} /> : null}
      <span className={underline}>{project.name}</span>
    </>
  );
  // The current project is this site: stay on it rather than load its public address.
  return wrap(
    project.id === site.projectId ? (
      <Link href="/" aria-current="page" className={className}>
        {content}
      </Link>
    ) : (
      <a href={project.url} className={className}>
        {content}
      </a>
    ),
  );
}

/** The names of the Zenoova projects, one column per section: the content of the menu of the navbar, and of the home page. */
export function ProjectMenu({ projects, wrap = (link) => link }: { projects: Projects; wrap?: (link: ReactNode) => ReactNode }) {
  if (projects.status !== "ready") {
    return (
      <p className="text-sm text-muted-foreground" role="status">
        {projects.status === "loading" ? "Loading…" : "The list of projects could not be loaded."}
      </p>
    );
  }
  return (
    <div className="flex flex-col gap-x-10 gap-y-6 md:flex-row md:flex-wrap">
      {projects.sections.map((section) => (
        <div key={section.id} className="min-w-[180px]">
          <p className="text-sm text-muted-foreground">{section.title}</p>
          <ul className="mt-[5px] flex flex-col items-start">
            {section.projects.map((project) => (
              <li key={project.id} className="flex">
                <ProjectLink project={project} wrap={wrap} />
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
