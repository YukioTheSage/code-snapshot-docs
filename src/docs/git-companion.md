---
title: "CodeLapse next to Git"
description: "Commits are the history you share. Snapshots are the steps in between."
---

Snapshots never change your commits, branches or staged files, unless you ask for a commit or a branch. They work without Git, too.

## Which one to use

| You want to | Use |
| --- | --- |
| Let an agent try something | Snapshot |
| Save work that doesn't run yet | Snapshot |
| Have a way back before a merge or rebase | Snapshot |
| Finish a feature or a fix | Commit |
| Share work, or have it on another computer | Commit and push |

## A day with both

1. Start a branch, and take a snapshot: `Start of the widget`.
2. Work, or let your agents work. Take a snapshot when something works, and before you try something you may regret.
3. A try fails? Restore the last good snapshot. The failed try is saved first if it is in no snapshot yet, so you can still look at it.
4. When the change is done, commit it with Git as always. The history has one clean commit.

**Debugging** goes the same way: take a snapshot before you add log lines. When you have found the cause, restore it and write only the fix.

## Before a Git operation

Install the hooks once in each repository:

```sh
codelapse git install-hooks
```

In VS Code, run **CodeLapse: Install Git Hooks**. Git then takes a snapshot itself before each `rebase`, `merge` and `push`, whichever tool starts them.

**Not covered:** a `pull` or `merge` that only moves the branch forward, `--no-verify`, `stash apply`, `reset` and `checkout`. Git has no hook for these, or skips it. Take a snapshot yourself first. This command names it after the operation, but doesn't pull or commit:

```sh
codelapse git auto-commit pull
```

Good to know:

- Hooks you have already are kept. They run first, and if one refuses, Git stops as before.
- If the snapshot fails, Git goes on and one line says so.
- If your project is a folder in a larger repository, install the hooks in that folder.
- The hooks are refused if `core.hooksPath` names a folder outside the repository, as other repositories may use it too.
- `codelapse git uninstall-hooks`, or **CodeLapse: Remove Git Hooks**, puts everything back.

## Make a commit from a snapshot

In VS Code, right-click a snapshot and choose **Commit Snapshot to Git...**. It restores the snapshot, after the usual question, and commits its files. If some are new to Git, CodeLapse names them and offers to commit them too.

In a terminal:

```sh
codelapse git commit <id> -m "Add the widget"
```

| Option | What it does |
| --- | --- |
| `-m, --message` | The commit message |
| `-b, --branch` | Make a new branch for the commit |
| `-u, --include-untracked` | Also commit files that are new to Git |
| `-p, --push` | Push the commit |

Only files of the snapshot are in the commit. Other changes stay as they were, also staged ones. In a terminal, it refuses if you have changes that are not committed, unless your files are already as in the snapshot.

## Compare a snapshot with a commit

```sh
codelapse git compare <id> "$(git rev-parse HEAD)" --files
```

It takes the hash of a commit, not a name such as `HEAD` or `main`.

## Work on two branches at once

`codelapse worktree add ../my-project-fix fix/login` makes a second folder on a branch of its own. See [Faster worktrees](/docs/worktrees).

## What Git sees of CodeLapse

- **The snapshots:** nothing. The store in `.snapshots` has its own `.gitignore`.
- **Exports:** files in `.snapshots/exports` are not ignored. Add the folder to your `.gitignore` if you use it.
- **`.vscode/codelapse.json`:** the settings of the project. Commit it if your team should share them.
- **`.vscode/codelapse-connection.json`:** never commit this. It has a key to your running VS Code. Add it to your `.gitignore`.
