"use client";

import { ProjectMenu } from "@/components/site/project-menu";
import { useProjects } from "@/lib/projects";

/** The Zenoova projects at the bottom of the home page: the same list as the menu of the navbar. */
export function HomeProjects() {
  return <ProjectMenu projects={useProjects()} />;
}
