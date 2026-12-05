import Link from "next/link";
import ReactMarkdown, { type Components } from "react-markdown";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";

const linkClass = "text-foreground underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-foreground";

const components: Components = {
  h1: ({ node: _node, ...props }) => <h1 className="mb-6 font-serif text-4xl tracking-tight text-balance sm:text-5xl" {...props} />,
  h2: ({ node: _node, ...props }) => <h2 className="mt-12 mb-4 text-2xl font-medium tracking-tight" {...props} />,
  h3: ({ node: _node, ...props }) => <h3 className="mt-8 mb-3 text-lg font-medium tracking-tight" {...props} />,
  p: ({ node: _node, ...props }) => <p className="my-4 leading-relaxed text-foreground/80" {...props} />,
  ul: ({ node: _node, ...props }) => <ul className="my-4 list-disc space-y-2 pl-6 leading-relaxed text-foreground/80 marker:text-muted-foreground" {...props} />,
  ol: ({ node: _node, ...props }) => <ol className="my-4 list-decimal space-y-2 pl-6 leading-relaxed text-foreground/80 marker:text-muted-foreground" {...props} />,
  li: ({ node: _node, ...props }) => <li className="pl-1" {...props} />,
  // `next/link` adds the base path of the site to internal addresses, which a plain anchor would miss.
  a: ({ node: _node, href = "", children, ...props }) =>
    href.startsWith("/") ? (
      <Link href={href} className={linkClass}>
        {children}
      </Link>
    ) : (
      <a href={href} className={linkClass} {...props}>
        {children}
      </a>
    ),
  strong: ({ node: _node, ...props }) => <strong className="font-medium text-foreground" {...props} />,
  hr: () => <hr className="my-10 border-line" />,
  blockquote: ({ node: _node, ...props }) => <blockquote className="my-6 border-l-2 border-line-strong pl-4 text-muted-foreground" {...props} />,
  code: ({ node: _node, ...props }) => <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[0.85em] break-words" {...props} />,
  pre: ({ node: _node, ...props }) => (
    <pre className="my-5 overflow-x-auto rounded-xl border border-line-strong bg-black/40 p-4 font-mono text-sm [&_code]:bg-transparent [&_code]:p-0 [&_code]:break-normal" {...props} />
  ),
  table: ({ node: _node, ...props }) => (
    <div className="my-6 overflow-x-auto rounded-xl border border-line">
      <table className="w-full border-collapse text-left text-sm" {...props} />
    </div>
  ),
  th: ({ node: _node, ...props }) => <th className="border-b border-line bg-surface px-4 py-2.5 font-medium" {...props} />,
  td: ({ node: _node, ...props }) => <td className="border-b border-line px-4 py-2.5 align-top text-foreground/80" {...props} />,
};

/** Markdown with the type of the site: serif titles, quiet body text, hairline tables. */
export function Markdown({ children, resolveLink }: { children: string; resolveLink: (href: string) => string }) {
  return (
    <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeSlug]} urlTransform={(url, key) => (key === "href" ? resolveLink(url) : url)} components={components}>
      {children}
    </ReactMarkdown>
  );
}
