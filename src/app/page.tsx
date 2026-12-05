import { ArrowRight, ExternalLink } from "lucide-react";
import Link from "next/link";

import { ProjectLogo } from "@/components/site/logos";
import { Section, SectionHeading } from "@/components/site/section";
import { docSets } from "@/lib/docs";
import { projects, site } from "@/lib/site";

const card = "group flex flex-col gap-2 bg-background p-6 transition-colors hover:bg-surface";

export default function Home() {
  const sets = docSets();
  return (
    <>
      <Section className="halo border-t-0" innerClassName="px-6 py-20 sm:px-10 sm:py-28">
        <SectionHeading label="Documentation" title={site.name}>
          Reflash and recover electric scooter controllers from a Raspberry Pi&apos;s GPIO pins or with a USB programmer.
        </SectionHeading>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/better-scooterflasher/" className="flex h-10 items-center gap-2 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90">
            Get started
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          <a href={site.repoUrl} className="flex h-10 items-center rounded-lg border border-line-strong px-4 text-sm font-medium transition-colors hover:bg-muted/60">
            Source code
          </a>
        </div>
      </Section>
      {sets.map(({ project, docs }) => (
        <Section key={project.slug}>
          <h2 className="border-b border-line px-6 py-4 font-mono text-xs tracking-widest text-muted-foreground uppercase">{project.name}</h2>
          <ul className="grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-3">
            {docs.map((doc) => (
              <li key={doc.href} className="grid">
                <Link href={doc.href} className={card}>
                  <span className="flex items-center justify-between gap-3 font-medium">
                    {doc.title}
                    <ArrowRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      ))}
      <Section>
        <h2 className="border-b border-line px-6 py-4 font-mono text-xs tracking-widest text-muted-foreground uppercase">Zenoova projects</h2>
        <ul className="grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
          {projects.map((project) => (
            <li key={project.slug} className="grid">
              <Link href={project.href} className={card}>
                <span className="mb-2 flex items-center justify-between text-muted-foreground">
                  <ProjectLogo logo={project.logo} />
                  {project.href.startsWith("http") ? <ExternalLink className="size-3.5" aria-hidden="true" /> : null}
                </span>
                <span className="font-medium">{project.name}</span>
                <span className="text-sm text-muted-foreground">{project.description}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
