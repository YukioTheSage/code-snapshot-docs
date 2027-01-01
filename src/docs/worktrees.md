---
title: "Faster Git worktrees"
description: "Ordinary Git worktrees, ready at once, with your packages in them."
---

A worktree is a second folder of the same repository, on a branch of its own. CodeLapse makes ordinary worktrees that every Git tool knows, only faster. It needs Git 2.36 or newer.

## Make one

```sh
codelapse worktree prepare                          # once: keep one ready
codelapse worktree add ../app-login feature/login   # takes the one that is ready
codelapse worktree list --details                   # size, ignored files, what is merged
codelapse worktree remove ../app-login
```

- Without a branch, `add` uses the name of the folder. A branch that doesn't exist is made.
- Edits that you haven't committed stay where they are.
- In VS Code, the commands are **CodeLapse: New Worktree**, **Open Worktree**, **Remove Worktree** and **Keep Worktrees Ready**.
- For several agents at once, keep several ready with `prepare --count 4`. Each takes as much room as your files.

## Packages and other files

`git worktree add` leaves out `node_modules`, because Git ignores it. CodeLapse copies it, for every part of a monorepo. What you install in one worktree changes no other.

For other ignored files, add `--include .env`, or list them in `.worktreeinclude`. Think before you add secrets.

## A command for each new one

```sh
codelapse setup "npm ci"     # run this in each new worktree and copy
codelapse setup --off        # stop
```

If the lock file asks for the packages that are already there, npm doesn't run at all. The command is kept in your home folder and never read from a repository, so a project that you clone can't run anything this way.

## A port for each

Each worktree and copy gets a port of its own, with the nine numbers after it. The setup command gets it as `PORT`, and it is in the answers of `add` and `list`. CodeLapse only gives out the number, so your server has to use it. Databases are still shared.

## How fast

10,000 files, medians in milliseconds, on Linux with 4 cores and files in memory:

| | ext4 | Btrfs | XFS |
| --- | --- | --- | --- |
| `git worktree add` | 451 | 783 | 643 |
| Git with 4 checkout workers | 196 | 636 | 315 |
| `codelapse worktree add`, nothing ready | 70 | 245 | 159 |
| `codelapse worktree add`, one ready | 11 | 13 | 12 |

With 10,000 more files in `node_modules`, one kept ready took 22 ms on ext4. These are 5 rounds of `native/codelapse/bench/worktree.mjs`, or 3 for XFS, with a build from December 26.

A later build, from December 27, was measured again on another machine, also with Linux and 5 rounds. The race on the home page shows these numbers, because they are the newer and slower ones:

| | Milliseconds |
| --- | --- |
| `git worktree add` | 432 |
| `codelapse worktree add`, one ready | 16 |
| The same, with 10,000 more files in `node_modules` | 27 |

**Windows and macOS are not measured yet.** On Windows, Git writes the files, so only the one kept ready is expected to be faster.

## Not covered

- Databases and global caches are shared between worktrees.
- Git itself advises against several worktrees of a project with submodules.
