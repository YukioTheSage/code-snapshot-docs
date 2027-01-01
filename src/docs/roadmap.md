---
title: "Releases"
description: "What is new, what has not been tried yet, and what comes next."
---

## This version

{{versions}}

The extension and the command line now run the same program, written in Rust.

## New for agents

- **[Every step is saved](/docs/save-every-step)**, for Claude Code, Codex, GitHub Copilot CLI and Cursor, and you can take back a single one.
- **[When tests fail](/docs/when-tests-fail)**, you and your agents see what changed since they last passed, and who changed it.
- **[Agents in one folder](/docs/one-folder)** hear what the others change, and are stopped once before they write over it.
- **[Ask a line](/docs/why-a-line-is-there)** which agent wrote it, and what you had asked for.
- **[Copies](/docs/copies)** give each agent a folder of its own, also without Git. They hear of each other, and their work is merged line by line.
- **[Git worktrees](/docs/worktrees)** are ready faster than with Git, with packages, a port and a setup command of their own.
- **[Removed worktrees and copies](/docs/clean-up)** can come back for 30 days, with their ignored files.
- **[Linked computers](/docs/linked-computers)** tell each other's agents what changed.

## New for everyone

- **A new panel in VS Code**, with a box to save a snapshot, the files that are in none yet, and all snapshots by time.
- **Every restore can be undone.** Work that is in no snapshot is saved first, also when you go to the previous or next one.
- **Search runs on your computer**, without an account or a key. Pinecone is no longer used.
- **Images and other binary files** are saved too, up to 100 MB each.
- **1,000 snapshots** are kept by default, not 50, and favorites are never deleted by a limit.
- **Git ignores the snapshots** by itself.
- **Git hooks** take a snapshot before each rebase, merge and push.

The [changelog](https://github.com/YukioTheSage/code-snapshots/blob/main/CHANGELOG.md) has the full list. [Coming from an older version](/docs/getting-started#coming-from-an-older-version) says what changes for you.

## Not tried yet

- Worktrees and copies on Windows and macOS, and how fast they are there
- Agent steps inside Cursor itself, and with all agents on Windows and macOS
- Notes between agents with real AI models inside the agent programs, and in Copilot CLI itself. Six real Claude agents did work together with them, but called CodeLapse through a script
- Linked computers on two real machines

If you try one of these, [tell us how it went](https://github.com/YukioTheSage/code-snapshots/issues).

## What comes next

There are no dates. The [roadmap](https://github.com/YukioTheSage/code-snapshots/blob/main/docs/ROADMAP.md) has the whole list.

- Show the steps of agents in VS Code, and undo them there
- Show the request behind a line in VS Code
- Show linked computers in VS Code
- Compare any two snapshots, or a snapshot with a commit, in VS Code
- Hand a task over to another agent, with what was asked, tried and undone
- Snapshots when you change the Git branch, or after many changed lines
- Read an exported snapshot back in

## Tell us what you need

Open an [issue on GitHub](https://github.com/YukioTheSage/code-snapshots/issues) for bugs and ideas. If CodeLapse helps you, a review in the [Marketplace](https://marketplace.visualstudio.com/items?itemName=YukioTheSage.vscode-snapshots&ssr=false#review-details) helps others find it.
