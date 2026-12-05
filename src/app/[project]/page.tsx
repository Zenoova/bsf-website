import type { Metadata } from "next";

import { DocPage } from "@/components/site/doc-page";
import { docSet, docSets } from "@/lib/docs";

export const dynamicParams = false;

export function generateStaticParams() {
  return docSets().map((set) => ({ project: set.project.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[project]">): Promise<Metadata> {
  return { title: docSet((await params).project)?.docs.find((doc) => doc.slug === "index")?.title };
}

export default async function Page({ params }: PageProps<"/[project]">) {
  return <DocPage project={(await params).project} slug="index" />;
}
