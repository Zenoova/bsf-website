"use client";

import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { Dialog } from "radix-ui";
import { useState } from "react";

import { ProjectMenu } from "@/components/site/project-menu";
import { useProjects } from "@/lib/projects";
import { site } from "@/lib/site";

const below = "fixed inset-x-0 top-[calc(var(--nav)+1px)] z-40 animate-in fade-in-0";

/**
 * The project menu of the navbar, after turborepo.dev: the name of the project leads home, the arrow opens a panel as wide as
 * the window under the navbar, and the page behind it is dimmed.
 */
export function ProjectSwitcher() {
  // Read with the page rather than at the first opening, so that the menu is ready by then.
  const projects = useProjects();
  const [open, setOpen] = useState(false);
  return (
    // Not modal: the navbar stays usable while the menu is open. Escape and a click outside close it.
    <Dialog.Root open={open} onOpenChange={setOpen} modal={false}>
      <div className="flex min-w-0 items-center">
        <Link href="/" onClick={() => setOpen(false)} className="truncate rounded-lg px-2 py-1.5 text-sm font-semibold text-foreground">
          {site.name}
        </Link>
        <Dialog.Trigger className="group grid size-8 shrink-0 place-items-center rounded-lg text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/60">
          <ChevronDown className="size-3.5 transition-transform group-data-[state=open]:rotate-180" aria-hidden="true" />
          <span className="sr-only">Open the project menu</span>
        </Dialog.Trigger>
      </div>
      <Dialog.Portal>
        <div className={`${below} bottom-0 bg-black/60`} aria-hidden="true" />
        <Dialog.Content aria-describedby={undefined} className={`${below} max-h-[calc(100dvh-var(--nav))] overflow-y-auto border-b border-line bg-background outline-none`}>
          <Dialog.Title className="sr-only">Zenoova projects</Dialog.Title>
          <div className="mx-auto max-w-(--page) px-5 pt-4 pb-6 sm:px-7">
            <ProjectMenu projects={projects} wrap={(link) => <Dialog.Close asChild>{link}</Dialog.Close>} />
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
