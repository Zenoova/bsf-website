import Image from "next/image";

import type { Project } from "@/lib/site";
import { cn } from "@/lib/utils";

/** The two rings of Zenoova. Drawn inline, so that it takes the colour of the text. */
export function ZenoovaMark({ className = "h-5 w-auto" }: { className?: string }) {
  return (
    <svg viewBox="0 0 179.71 107.26" className={cn("max-w-none shrink-0", className)} fill="currentColor" aria-hidden="true">
      <path d="M86.99,90.34c-8.82,8.03-20.52,12.92-33.36,12.92-27.36,0-49.63-22.26-49.63-49.63S26.27,4,53.63,4c12.84,0,24.54,4.9,33.36,12.92.92-.98,1.88-1.93,2.87-2.84C80.32,5.34,67.6,0,53.63,0,24.01,0,0,24.01,0,53.63s24.01,53.63,53.63,53.63c13.97,0,26.69-5.34,36.23-14.08-.99-.91-1.95-1.86-2.87-2.84Z" />
      <path d="M103.26,53.63c0,14.54-6.28,27.63-16.27,36.71-9.02-9.59-14.54-22.51-14.54-36.71s5.52-27.12,14.54-36.71c9.99,9.09,16.27,22.18,16.27,36.71Z" />
      <path d="M179.71,53.63c0,29.62-24.01,53.63-53.63,53.63-13.96,0-26.68-5.33-36.22-14.08,10.7-9.81,17.4-23.9,17.4-39.55s-6.7-29.74-17.4-39.55C99.4,5.33,112.12,0,126.08,0c29.62,0,53.63,24.01,53.63,53.63Z" />
    </svg>
  );
}

export function GitHubMark({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={cn("shrink-0", className)} fill="currentColor" aria-hidden="true">
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.4 7.4 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
    </svg>
  );
}

/** The logo of a project: its artwork when it has one, else an icon. */
export function ProjectLogo({ logo, className }: { logo: Project["logo"]; className?: string }) {
  if (typeof logo === "object" && "src" in logo) {
    return <Image src={logo} alt="" className={cn("h-3.5 w-auto max-w-none", className)} unoptimized />;
  }
  const Icon = logo;
  return <Icon className={cn("size-4", className)} aria-hidden="true" />;
}
