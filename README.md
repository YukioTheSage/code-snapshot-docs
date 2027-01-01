# CodeLapse website

The website of [CodeLapse](https://github.com/YukioTheSage/code-snapshots) with its docs: an animated product page and 19 pages of docs, in one design. It is written as if the version with saved steps, copies and worktrees is out. It has been online since January 1, 2027, before that release.

## Change it

- `src/home.html` has the words of the product page, `src/docs/` the docs, `src/site.css` the look.
- `src/js/`: `engine.js` draws the agents and shapes, `story.js` the six scenes, `toys.js` the "What if" scenes and the end, `site.js` everything you can press.
- `build.mjs` has the menu of the docs (`GROUPS`), the version numbers (`RELEASE`) and the address (`SITE_URL`).

```bash
npm ci
npm run try      # writes dist/, one file for each page, and preview/, the same as a single page
node check.mjs ../code-snapshots   # every command and setting on the site against the program
```

The only package is `marked`, for the docs. The build stops with a list if a link in the docs leads nowhere.

## At the release

1. Fill in `RELEASE` at the top of `build.mjs`: the version of the extension, and the date. The page Releases then shows them, with the version of the command line (3.0.0, as in `cli/package.json`). As long as both are empty, it names no versions and no date.
2. Run `check.mjs` against the released code.
3. Measure the speeds again with the released program, with `native/codelapse/bench/worktree.mjs`. They are in `src/home.html` (the race), `src/docs/worktrees.md` and the end of `src/docs/copies.md`.
4. Go through what has "not been tried", and take out what has been by then: `src/home.html` (under the table of agents, and under the race), and in `src/docs/` ai-agents, copies, faqs, linked-computers, roadmap, one-folder, when-tests-fail, why-a-line-is-there and worktrees. The branch `cursor/native-ci-macos-windows-bef8` of code-snapshots makes the tests run on Windows and macOS; if it is merged by then, those notes change.
5. When the released code is on `main` of code-snapshots, change the links to `docs/LINK_SERVER.md` and `native/codelapse/README.md` in `src/docs/` from `blob/a30d252…` to `blob/main`. They are not on `main` yet.
6. Put it on `main` of this repository. Vercel then builds it with `vercel.json`.

If something is wrong afterwards, choose the last good deployment in Vercel and **Instant Rollback**, or revert the merge.

## Addresses

All addresses of the old docs site still work. `/docs/cli` and the other pages kept theirs. `/docs` and the short ones, such as `/cli`, lead to the right page (see `redirects` in `vercel.json`).

If the site gets an address of its own, change `SITE_URL`.

## Where the claims come from

- **The story:** one recorded run of the new program for the intro video. The agents in it were scripts, not live AI.
- **"Your turn":** the test results are from the same small project, run with Node for all eight combinations of the three requests. CodeLapse itself did not run in those.
- **The note after failed tests:** from a run recorded for the intro video on 1943b73, shortened. The "5 of 5 runs" are from there too: a live Claude model, one small project, one model family. Nobody ran it without the note, so the site claims no comparison.
- **Agents in one folder:** `cli/README.md` ("Agents in the same folder"), the changelog and `native/codelapse/src/cli/agents/here.rs`. The program was tested there with a stand-in for the AI model. The scene is drawn, not recorded.
- **The docs:** the guides, `HELP.md`, settings and code of `code-snapshots` at a30d252.
- **Speeds:** the race shows a run from December 27 on the combined branch (a058221, `--files 10000 --extra 10000 --rounds 5`, Linux): 432, 27 and 16 ms. The table in the docs is the older and faster run from `docs/WORKTREES.md` (11 and 22 ms). The two are from different machines, so don't mix them.

Fonts: Schibsted Grotesk and JetBrains Mono (SIL OFL, see `src/assets/FONT-LICENSES.txt`).
