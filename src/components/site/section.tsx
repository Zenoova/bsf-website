import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/** A little cross, at the place where a hairline meets a rail: the "+" of the frame, as on harness.io. */
export function Cross({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 12 12" aria-hidden="true" className={cn("pointer-events-none absolute z-10 size-3 text-line-strong", className)} fill="none" stroke="currentColor" strokeWidth="1">
      <path d="M6 0v12M0 6h12" />
    </svg>
  );
}

/**
 * A band of the page. Its top hairline runs edge to edge; the two rails of the column run through it, and a cross marks each
 * corner where they meet. The crosses stick out of the column by half their size: when the window is as narrow as the column they
 * would reach past the edge of the page and make it scroll sideways, so they are hidden then.
 */
export function Section({ id, className, innerClassName, children, crosses = true }: { id?: string; className?: string; innerClassName?: string; children: ReactNode; crosses?: boolean }) {
  return (
    <section id={id} className={cn("relative border-t border-line", className)}>
      <div className={cn("rails", innerClassName)}>
        {crosses ? (
          <>
            <Cross className="-top-1.5 -left-1.5 max-[77rem]:hidden" />
            <Cross className="-top-1.5 -right-1.5 max-[77rem]:hidden" />
          </>
        ) : null}
        {children}
      </div>
    </section>
  );
}

/** The heading of a section: a small label, a serif title, a sentence. */
export function SectionHeading({ label, title, children, align = "center", className }: { label?: string; title: ReactNode; children?: ReactNode; align?: "center" | "left"; className?: string }) {
  return (
    <div className={cn("flex flex-col gap-4", align === "center" ? "items-center text-center" : "items-start text-left", className)}>
      {label ? <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase">{label}</p> : null}
      <h2 className="max-w-3xl font-serif text-4xl leading-[1.05] tracking-tight text-balance sm:text-5xl md:text-6xl">{title}</h2>
      {children ? <p className="max-w-2xl text-base leading-relaxed text-muted-foreground text-pretty sm:text-lg">{children}</p> : null}
    </div>
  );
}
