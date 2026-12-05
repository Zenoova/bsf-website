"use client";

import { Check, ChevronDown, ExternalLink } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { Popover, PopoverClose, PopoverContent, PopoverTrigger } from "@/components/arc/popover/popover";
import { ProjectLogo } from "@/components/site/logos";
import { projects, site } from "@/lib/site";

/** The project switcher of the navbar, next to the Zenoova mark: the current project, and the way to the others. */
export function ProjectSwitcher() {
  const slug = usePathname().split("/")[1];
  const current = projects.find((project) => project.slug === slug) ?? projects[0];
  return (
    <Popover>
      <PopoverTrigger asChild>
        <button
          type="button"
          className="group flex h-9 min-w-0 items-center gap-2 rounded-lg px-2 text-sm font-medium text-foreground outline-none transition-colors hover:bg-muted/60 focus-visible:ring-2 focus-visible:ring-ring/60 data-[state=open]:bg-muted/60"
        >
          <ProjectLogo logo={current.logo} />
          <span className="truncate">{current.name}</span>
          <ChevronDown className="size-3.5 shrink-0 text-muted-foreground transition-transform group-data-[state=open]:rotate-180" aria-hidden="true" />
          <span className="sr-only">Switch project</span>
        </button>
      </PopoverTrigger>
      <PopoverContent align="start" className="w-72 p-1.5">
        <p className="px-2.5 pt-1.5 pb-1 text-xs font-medium tracking-wide text-muted-foreground uppercase">Zenoova projects</p>
        {projects.map((project) => (
          <PopoverClose asChild key={project.slug}>
            <Link href={project.href} className="flex items-center gap-3 rounded-lg px-2.5 py-2 text-sm transition-colors hover:bg-muted/60">
              <span className="grid h-8 w-11 shrink-0 place-items-center rounded-md border border-line bg-surface">
                <ProjectLogo logo={project.logo} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-medium">{project.name}</span>
                <span className="block truncate text-xs text-muted-foreground">{project.description}</span>
              </span>
              {project === current ? <Check className="size-4 text-muted-foreground" aria-label="Current project" /> : null}
              {project.href.startsWith("http") ? <ExternalLink className="size-3.5 text-muted-foreground" aria-hidden="true" /> : null}
            </Link>
          </PopoverClose>
        ))}
        <div className="my-1.5 h-px bg-line" />
        <a
          href={site.company.url}
          className="flex items-center justify-between rounded-lg px-2.5 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted/60 hover:text-foreground"
        >
          All projects at zenoova.com
          <ExternalLink className="size-3.5" aria-hidden="true" />
        </a>
      </PopoverContent>
    </Popover>
  );
}
