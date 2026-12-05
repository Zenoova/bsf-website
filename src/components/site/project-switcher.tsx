"use client";

import { ChevronDown, Zap } from "lucide-react";

import { Popover, PopoverClose, PopoverContent, PopoverTrigger } from "@/components/arc/popover/popover";
import { ProjectMenu } from "@/components/site/project-menu";
import { useProjects } from "@/lib/projects";
import { site } from "@/lib/site";

/** The project menu of the navbar, next to the Zenoova mark: the current project, and every other one by section. */
export function ProjectSwitcher() {
  // Read with the page rather than at the first opening, so that the menu is ready by then.
  const projects = useProjects();
  return (
    <Popover>
      <PopoverTrigger asChild>
        <button
          type="button"
          className="group flex h-9 min-w-0 items-center gap-2 rounded-lg px-2 text-sm font-medium text-foreground outline-none transition-colors hover:bg-muted/60 focus-visible:ring-2 focus-visible:ring-ring/60 data-[state=open]:bg-muted/60"
        >
          <Zap className="size-4 shrink-0" aria-hidden="true" />
          <span className="truncate">{site.name}</span>
          <ChevronDown className="size-3.5 shrink-0 text-muted-foreground transition-transform group-data-[state=open]:rotate-180" aria-hidden="true" />
          <span className="sr-only">Switch project</span>
        </button>
      </PopoverTrigger>
      <PopoverContent align="start" className="max-h-[calc(100dvh-var(--nav)-1rem)] w-[min(54rem,calc(100vw-20px))] max-w-none! overflow-y-auto p-0!">
        <ProjectMenu projects={projects} surface="bg-(--arc-surface-raised)" wrap={(link) => <PopoverClose asChild>{link}</PopoverClose>} />
        <a
          href={site.company.url}
          className="flex items-center justify-between border-t border-line px-5 py-3 text-sm text-muted-foreground transition-colors hover:bg-muted/60 hover:text-foreground"
        >
          All projects at zenoova.com
        </a>
      </PopoverContent>
    </Popover>
  );
}
