# bsf-website

The documentation site of [Better ScooterFlasher](https://github.com/Zenoova/better-scooterflasher),
published with GitHub Pages at <https://bsf.zenoova.com>. Next.js (static export) and Tailwind CSS.

## Edit the documentation

The pages are the Markdown files of `content/<project>/`:

- edit a file to change a page;
- add a `.md` file to add a page: its first `# Title` is its name in the sidebar;
- `index.md` is the first page of a project.

Link pages to each other as in a repository (`[Adapters](adapters.md#clock-speed)`). Pages
appear in the order listed in `src/lib/site.ts`, then alphabetically.

Pushing to `main` publishes the site.

## Add the documentation of another project

1. Create `content/my-project/index.md`.
2. In `src/lib/site.ts`, add the project (or change the existing one) with
   `slug: "my-project"` and `href: "/my-project/"`.

The same list fills the project switcher of the navbar.

## Run it locally

```bash
npm install
npm run dev
```

Before pushing:

```bash
npm run typecheck && npm run lint && npm run build
```
