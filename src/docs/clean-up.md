---
title: "Clean up without losing work"
description: "What exists only in a worktree or copy is kept for 30 days after you remove it."
---

`git worktree remove` deletes ignored files without a word, such as an `.env` that you edited or a local database. CodeLapse looks first, and keeps what is nowhere else.

## Remove and bring back

```sh
codelapse worktree remove ../app-login
codelapse worktree restore ../app-login

codelapse copy remove login
codelapse copy restore login
```

In VS Code, the message after removing one has **Undo**, and there are **CodeLapse: Restore Removed Worktree** and **Restore Removed Copy**.

The answer of `remove` names what it kept in `kept`. After 30 days, the next command deletes it.

A worktree comes back with its branch, its staged and unstaged changes, and its new and ignored files. What can surely be made again, such as packages as they were installed, is not kept. `missing` names it.

## When it refuses

`remove` stops if there is work that is nowhere else:

- changed or new files, or commits in no branch
- a rebase, merge or bisect that isn't finished
- for a copy, work that isn't in the project yet

`--force` removes it anyway, and it can still come back for 30 days. `--no-backup` deletes it for good.

## See before you remove

```sh
codelapse worktree list --details
```

It shows the size, whether the work is merged, also after a squash or rebase, and which ignored files are only there.

## Good to know

- Only `codelapse worktree remove` keeps things. `git worktree remove` still doesn't.
- What is kept takes room. To delete it now, use `codelapse worktree forget <path>` or `codelapse copy forget <name>`.
- A file that you put into a folder that a tool marks as a cache goes with that cache.
