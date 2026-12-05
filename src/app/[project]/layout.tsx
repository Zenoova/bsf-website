import { notFound } from "next/navigation";

import { Sidebar } from "@/components/site/sidebar";
import { docSet } from "@/lib/docs";

export default async function DocsLayout({ children, params }: LayoutProps<"/[project]">) {
  const set = docSet((await params).project);
  if (!set) notFound();
  return (
    <div className="rails flex-1 md:grid md:grid-cols-[16rem_minmax(0,1fr)]">
      <aside className="border-r border-line max-md:hidden">
        <Sidebar title={set.project.name} pages={set.docs.map((doc) => ({ label: doc.title, href: doc.href }))} />
      </aside>
      <article className="min-w-0 px-6 py-10 sm:px-10">
        <div className="mx-auto max-w-3xl">{children}</div>
      </article>
    </div>
  );
}
