---
title: "Command line"
description: "Use codelapse in a terminal and in scripts, with or without VS Code."
---

## Install

```sh
npm install -g codelapse-cli
codelapse --version
```

You need Node.js 18.15.0 or later. After installing, `cl` is a short name for `codelapse`. In the terminals of VS Code, `codelapse` works without this package, because the extension brings the program with it.

The project is the nearest folder above you with a `.git`, `package.json`, `tsconfig.json`, `.snapshots` or `.vscode/codelapse.json`. `codelapse status` shows which one it is.

## Quick start

```sh
codelapse snapshot create "Before the login change" --tags login,checkpoint
codelapse snapshot list
codelapse snapshot restore <id> --dry-run
codelapse snapshot restore <id>
```

A part of an ID is enough, as long as it fits only one snapshot. `codelapse <command> --help` shows every option, and [HELP.md](https://github.com/YukioTheSage/code-snapshots/blob/main/cli/HELP.md) has them all on one page.

## For agents

| Command | What it does | More |
| --- | --- | --- |
| `agent setup claude` | Save every step from now on | [Save every step](/docs/save-every-step) |
| `agent undo last` | Take back one step, keep the rest | [Undo one step](/docs/save-every-step#undo-one-step) |
| `check npm test` | Run the tests, and say what changed if they fail | [When tests fail](/docs/when-tests-fail) |
| `why src/cart.js:12` | Who wrote a line, and for which request | [Why a line is there](/docs/why-a-line-is-there) |
| `copy add login` | A copy of the project for one agent | [Copies for agents](/docs/copies) |
| `worktree add ../app-login` | A Git worktree, ready at once | [Faster worktrees](/docs/worktrees) |
| `setup "npm ci"` | Run a command in each new worktree and copy | [A command for each](/docs/worktrees#a-command-for-each-new-one) |
| `link create <address>` | Let agents on other computers know | [Several computers](/docs/linked-computers) |

Put `codelapse` in front of each.

## Snapshots

```sh
codelapse snapshot create "Login works" --tags login --notes "With tests" --favorite
codelapse snapshot create "Only auth" --selective --files src/auth.ts,src/login.ts
codelapse snapshot create "Before tests" --if-changed
codelapse snapshot list --tags login --limit 10
codelapse snapshot list --file src/auth.ts
codelapse snapshot show <id> --files
codelapse snapshot compare <id1> <id2>
codelapse snapshot restore <id> --files src/auth.ts,src/session
codelapse snapshot navigate previous
codelapse snapshot edit <id> --description "New name"
codelapse snapshot delete <id>
```

Know this before you use them:

- **A restore makes the folder what it was.** Changed files are replaced and files added since are removed. Ignored files are left alone. With `--files`, only these files are written and nothing is removed.
- **What would be lost is saved first.** If something is in no snapshot, CodeLapse takes a backup snapshot, and `backupSnapshot` in the answer names it. Restore that one to undo the restore.
- **No command asks a question.** `delete` deletes at once, and that can't be undone.
- `create` always makes a snapshot. With `--if-changed`, it makes none when nothing changed, and answers with `"snapshot": null`.
- `list` shows the newest snapshot last.

## Files

```sh
codelapse files history src/app.ts
codelapse files show <id> src/app.ts
codelapse files compare <id1> <id2> src/app.ts
codelapse files restore <id> src/app.ts
codelapse files export <id> src/app.ts old-app.ts
```

`files restore` keeps the file it replaces beside it. Add `--no-backup` to skip that, or `--to <path>` to write somewhere else.

## Find and organize

```sh
codelapse search query "where are old sessions removed"
codelapse filter favorites
codelapse filter date 7d
codelapse filter favorite <id>
codelapse filter edit-tags <id> login,done
```

`filter favorite` turns the mark on or off. A date can be `today`, a time back such as `1h`, `2d` or `1w`, or a day such as `2026-01-31`. [Search](/docs/semantic-search#in-a-terminal) works without VS Code.

## Git

```sh
codelapse git install-hooks
codelapse git commit <id> -m "Add login"
codelapse git compare <id> "$(git rev-parse HEAD)"
```

See [Next to Git](/docs/git-companion).

## Settings and rules

```sh
codelapse config list
codelapse config set maxSnapshots 2000
codelapse rules add "src/**/*.ts" 15
codelapse rules test "src/**/*.ts"
```

They are saved in `.vscode/codelapse.json`, which the extension reads too. Only the extension takes snapshots by these rules, while VS Code is open. See [Settings](/docs/settings#settings-for-the-command-line).

## The store

```sh
codelapse store stats               # how much space it takes
codelapse store verify              # reads every stored byte
codelapse store cleanup --to-limit  # deletes what is above the limits
codelapse diagnostics run           # checks snapshots, settings and Git
```

## JSON for scripts

Every command answers with one JSON object, with or without `--json`. The exceptions are `check`, which shows the output of your tests, and `watch` and `diagnostics logs --follow`, which print one object a line.

- The exit code is 0 when `success` is `true`, and 1 when it is `false`. Then `error` says why. `check` ends with the exit code of the tests.
- An unknown command or option also exits with 1, but prints plain text on standard error and no JSON.
- Files that could not be saved are in `skipped`, with the reason.
- `--silent` prints nothing, also with `--json`.

This saves a snapshot and restores it if the tests fail:

```sh
id=$(codelapse snapshot create "Before the script" | jq -r .snapshot.id)
npm test || codelapse snapshot restore "$id"
```

`codelapse batch <file>` runs a list of calls, and `codelapse serve` stays running and answers one call a line. The [API reference](https://github.com/YukioTheSage/code-snapshots/blob/main/cli/API.md) explains both.

## What needs VS Code

Almost everything works alone. These commands are answered by the extension, so VS Code has to be open on the same folder:

- `analyze` and `chunk`
- `workspace state` and `workspace files`
- options of `search` that judge code, such as `--quality-min`
- `diagnostics logs --follow`

`diagnostics logs` and `diagnostics performance` work without it, but are empty.
