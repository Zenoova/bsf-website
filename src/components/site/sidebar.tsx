"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import type { MenuLink } from "@/components/site/mobile-menu";
import { cn } from "@/lib/utils";

/** The pages of a documentation, beside the page being read. Small screens find them in the menu of the navbar. */
export function Sidebar({ title, pages }: { title: string; pages: MenuLink[] }) {
  const pathname = usePathname();
  return (
    <nav aria-label="Documentation" className="sticky top-(--nav) max-h-[calc(100dvh-var(--nav))] overflow-y-auto px-3 py-8">
      <p className="mb-3 px-3 font-mono text-xs tracking-widest text-muted-foreground uppercase">{title}</p>
      <ul className="flex flex-col gap-0.5">
        {pages.map((page) => {
          const current = pathname === page.href;
          return (
            <li key={page.href}>
              <Link
                href={page.href}
                aria-current={current ? "page" : undefined}
                className={cn("block rounded-lg px-3 py-1.5 text-sm transition-colors", current ? "bg-muted font-medium text-foreground" : "text-muted-foreground hover:bg-muted/60 hover:text-foreground")}
              >
                {page.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
