import type { Metadata } from "next";

import { DocPage } from "@/components/site/doc-page";
import { docSet, docSets } from "@/lib/docs";

export const dynamicParams = false;

export function generateStaticParams() {
  return docSets().flatMap((set) => set.docs.filter((doc) => doc.slug !== "index").map((doc) => ({ project: set.project.slug, doc: doc.slug })));
}

export async function generateMetadata({ params }: PageProps<"/[project]/[doc]">): Promise<Metadata> {
  const { project, doc } = await params;
  return { title: docSet(project)?.docs.find((entry) => entry.slug === doc)?.title };
}

export default async function Page({ params }: PageProps<"/[project]/[doc]">) {
  const { project, doc } = await params;
  return <DocPage project={project} slug={doc} />;
}
