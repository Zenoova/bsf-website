import { ZenoovaMark } from "@/components/site/logos";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-(--page) flex-wrap items-center justify-between gap-3 px-6 py-5 text-xs text-muted-foreground sm:px-10">
        <a href={site.company.url} className="flex items-center gap-2 transition-colors hover:text-foreground">
          <ZenoovaMark className="h-3 w-auto" />© 2026 {site.company.name}
        </a>
        <span>Flashing can permanently brick your scooter. Use at your own risk.</span>
      </div>
    </footer>
  );
}
