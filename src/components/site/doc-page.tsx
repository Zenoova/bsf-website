import { notFound } from "next/navigation";

import { Markdown } from "@/components/site/markdown";
import { docSet, resolveLink } from "@/lib/docs";

/** One page of documentation, rendered from its Markdown file. */
export function DocPage({ project, slug }: { project: string; slug: string }) {
  const set = docSet(project);
  const doc = set?.docs.find((entry) => entry.slug === slug);
  if (!set || !doc) notFound();
  return <Markdown resolveLink={(href) => resolveLink(href, set)}>{doc.source}</Markdown>;
}
