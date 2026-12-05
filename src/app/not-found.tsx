import Link from "next/link";

import { SectionHeading } from "@/components/site/section";

export default function NotFound() {
  return (
    <div className="rails flex flex-1 flex-col items-center justify-center gap-8 px-6 py-24">
      <SectionHeading label="404" title="Page not found" />
      <Link href="/" className="text-sm underline decoration-line-strong underline-offset-4 hover:decoration-foreground">
        Back to the documentation
      </Link>
    </div>
  );
}
