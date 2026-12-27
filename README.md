# CodeLapse docs

The website and documentation of [CodeLapse](https://github.com/YukioTheSage/code-snapshots), which saves local snapshots of a project in VS Code and on the command line. It is made with Next.js and MDX.

## Run it

```bash
npm ci
npm run dev
```

Then open http://localhost:3000. `npm run build` makes the version for production, and fails if a page cannot be compiled.

## Change a page

| To change | Edit |
| --- | --- |
| The text of a docs page | `src/content/docs/<page>.mdx` |
| The order of pages, the sidebar and the overview | `src/lib/docs-nav.ts` |
| The home page | `src/components/home/` |
| Links to GitHub, the Marketplace and npm | `src/lib/site.ts` |

To add a page:

1. Write `src/content/docs/<page>.mdx`, with a `title` and `description` at the top.
2. Copy the folder of another page in `src/app/docs/` and change the name in its `page.tsx`.
3. Add the page to `src/lib/docs-nav.ts`. The sidebar, the previous and next links, the overview and the search use this list.

## Keep the docs true

- Describe only what people can install: check the [Marketplace](https://marketplace.visualstudio.com/items?itemName=YukioTheSage.vscode-snapshots) and [npm](https://www.npmjs.com/package/codelapse-cli), and not only the repository.
- Put what is not released yet on the page Releases and Roadmap, and mark it as "Not released yet" elsewhere.
- After a release, update the versions in `roadmap.mdx`, `getting-started.mdx`, `user-guide.mdx`, `cli.mdx` and `src/app/docs/page.tsx`.
