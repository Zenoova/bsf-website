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
2. Add `{ slug: "my-project", name: "My Project" }` to `docProjects` in `src/lib/site.ts`.

## The project menu

The list of projects and their logos are not in this repository: the browser reads them from
`database/` in [Zenoova/zenoova](https://github.com/Zenoova/zenoova). Change them there.

To try a list before publishing it, set `NEXT_PUBLIC_PROJECTS_URL` to its address.

## Run it locally

```bash
npm install
npm run dev
```

Before pushing:

```bash
npm run typecheck && npm run lint && npm run build
```
