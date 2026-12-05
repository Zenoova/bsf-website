"use client";

import { useEffect, useState } from "react";

import { site } from "@/lib/site";

// The list of the Zenoova projects lives in its own repository, so that a project added there shows up on every site without
// rebuilding it. It is read by the browser, once per visit.

/** The logo of a project for light and for dark pages. */
export type Logo = { light: string; dark: string };
export type ZenoovaProject = { id: string; name: string; url: string; logo?: Logo };
export type ProjectSection = { id: string; title: string; projects: ZenoovaProject[] };

export type Projects = { status: "loading" } | { status: "error" } | { status: "ready"; sections: ProjectSection[] };

const text = (value: unknown) => (typeof value === "string" ? value : "");

/** An absolute web address, or nothing: the list must not be able to put a `javascript:` link on the page. */
function webAddress(value: unknown, base?: string): string | undefined {
  if (typeof value !== "string" || !value) return undefined;
  try {
    const url = new URL(value, base);
    return url.protocol === "https:" || url.protocol === "http:" ? url.href : undefined;
  } catch {
    return undefined;
  }
}

/** Both versions of a logo, or none: one drawn for the other mode could not be seen. */
function logo(value: unknown, listUrl: string): Logo | undefined {
  const light = webAddress((value as Partial<Logo> | undefined)?.light, listUrl);
  const dark = webAddress((value as Partial<Logo> | undefined)?.dark, listUrl);
  return light && dark ? { light, dark } : undefined;
}

/** Reads the list, leaving out the entries without a name or an address. Logos are relative to the list. */
function parse(data: unknown, listUrl: string): ProjectSection[] {
  const sections = (data as { sections?: unknown })?.sections;
  if (!Array.isArray(sections)) throw new Error("not a project list");
  return sections.map((section) => ({
    id: text(section.id),
    title: text(section.title),
    projects: (Array.isArray(section.projects) ? section.projects : []).flatMap((project: Record<string, unknown>) => {
      const url = webAddress(project.url);
      if (!url || !text(project.name)) return [];
      return [{ id: text(project.id), name: text(project.name), url, logo: logo(project.logo, listUrl) }];
    }),
  }));
}

let request: Promise<ProjectSection[]> | undefined;

function load(): Promise<ProjectSection[]> {
  request ??= (async () => {
    const listUrl = new URL(site.projectsUrl, window.location.href).href;
    const response = await fetch(listUrl);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return parse(await response.json(), listUrl);
  })().catch((error) => {
    request = undefined; // try again next time
    throw error;
  });
  return request;
}

export function useProjects(): Projects {
  const [projects, setProjects] = useState<Projects>({ status: "loading" });
  useEffect(() => {
    let mounted = true;
    load().then(
      (sections) => mounted && setProjects({ status: "ready", sections }),
      () => mounted && setProjects({ status: "error" }),
    );
    return () => {
      mounted = false;
    };
  }, []);
  return projects;
}
