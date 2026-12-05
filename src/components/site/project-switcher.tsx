"use client";

import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { Dialog } from "radix-ui";
import { useEffect, useRef, useState, type MouseEvent, type PointerEvent } from "react";

import { ProjectMenu } from "@/components/site/project-menu";
import { useProjects } from "@/lib/projects";
import { site } from "@/lib/site";

const below = "fixed inset-x-0 top-[calc(var(--nav)+1px)] z-40 animate-in fade-in-0";

/** How long the mouse may be away, on its way from the name to the panel for instance, before the menu closes. */
const CLOSE_DELAY = 200;

/**
 * The project menu of the navbar, after turborepo.dev: pointing at the name of the project or at the arrow opens a panel as
 * wide as the window under the navbar, and the page behind it is dimmed. The name still leads home. Without a mouse, the arrow
 * opens and closes it.
 */
export function ProjectSwitcher() {
  // Read with the page rather than at the first opening, so that the menu is ready by then.
  const projects = useProjects();
  const [open, setOpen] = useState(false);
  const closing = useRef<ReturnType<typeof setTimeout>>(undefined);
  /** A menu opened and closed by the mouse leaves the keyboard focus where it was. */
  const byMouse = useRef(false);
  const lastPointer = useRef("");

  useEffect(() => () => clearTimeout(closing.current), []);

  function enter(event: PointerEvent) {
    if (event.pointerType !== "mouse") return;
    clearTimeout(closing.current);
    if (!open) byMouse.current = true;
    setOpen(true);
  }

  function leave(event: PointerEvent) {
    if (event.pointerType !== "mouse") return;
    clearTimeout(closing.current);
    closing.current = setTimeout(() => {
      byMouse.current = true;
      setOpen(false);
    }, CLOSE_DELAY);
  }

  function change(next: boolean) {
    clearTimeout(closing.current);
    setOpen(next);
  }

  function clickArrow(event: MouseEvent) {
    // `detail` is 0 for a click made with the keyboard.
    const mouse = event.detail > 0 && lastPointer.current === "mouse";
    byMouse.current = mouse;
    // The menu is already open under a mouse: a click must not close it again.
    if (mouse) {
      event.preventDefault();
      change(true);
    }
  }

  const keepFocus = (event: Event) => {
    if (byMouse.current) event.preventDefault();
  };

  return (
    // Not modal: the navbar stays usable while the menu is open. Escape and a click outside close it.
    <Dialog.Root open={open} onOpenChange={change} modal={false}>
      {/* As tall as the navbar, so that the mouse goes from here to the panel without crossing a gap. */}
      <div className="flex h-(--nav) min-w-0 items-center" onPointerEnter={enter} onPointerLeave={leave}>
        <Link href="/" onClick={() => change(false)} className="truncate rounded-lg px-2 py-1.5 text-sm font-semibold text-foreground">
          {site.name}
        </Link>
        <Dialog.Trigger
          onPointerDown={(event) => (lastPointer.current = event.pointerType)}
          onClick={clickArrow}
          className="group grid size-8 shrink-0 place-items-center rounded-lg text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/60"
        >
          <ChevronDown className="size-3.5 transition-transform group-data-[state=open]:rotate-180" aria-hidden="true" />
          <span className="sr-only">Open the project menu</span>
        </Dialog.Trigger>
      </div>
      <Dialog.Portal>
        <div className={`${below} bottom-0 bg-black/60`} aria-hidden="true" />
        <Dialog.Content
          aria-describedby={undefined}
          onPointerEnter={enter}
          onPointerLeave={leave}
          onOpenAutoFocus={keepFocus}
          onCloseAutoFocus={keepFocus}
          onEscapeKeyDown={() => (byMouse.current = false)}
          className={`${below} max-h-[calc(100dvh-var(--nav))] overflow-y-auto border-b border-line bg-background outline-none`}
        >
          <Dialog.Title className="sr-only">Zenoova projects</Dialog.Title>
          <div className="mx-auto max-w-(--page) px-5 pt-4 pb-6 sm:px-7">
            <ProjectMenu projects={projects} wrap={(link) => <Dialog.Close asChild>{link}</Dialog.Close>} />
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
