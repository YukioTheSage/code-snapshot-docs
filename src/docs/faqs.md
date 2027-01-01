---
title: "Questions"
description: "Short answers to common questions about CodeLapse."
---

### Does CodeLapse replace Git?

No. Git is for the history you share, and snapshots are for the steps in between. See [Next to Git](/docs/git-companion).

### Do I need Git, or an account?

Neither. Only the Git commands and worktrees need Git. Nothing needs an account, unless you want [search by meaning](/docs/semantic-search#search-by-meaning-if-you-want-it).

### Which agents does it work with?

Claude Code, Codex, GitHub Copilot CLI and Cursor. [Working with agents](/docs/ai-agents#what-works-with-which-agent) says what works with which.

### Does my code leave my computer?

Not unless you turn it on. Two things use the network: search by meaning sends code to Google, and [linked computers](/docs/linked-computers) send files, encrypted, over a server that you run yourself. There is no telemetry.

### Is anything encrypted on my disk?

No. Snapshots are compressed, not encrypted. Who can read the project folder can read them. If a secret got into a snapshot, delete the snapshot and change the secret.

### Where are my snapshots?

In `.snapshots` in your project. Git ignores the store in it by itself.

### Are snapshots a backup?

No. They are on the same disk as your project. Keep pushing to Git, or use a backup program as well.

### How many are kept?

1,000, unless you change `maxSnapshots`. Automatic ones are deleted first, and favorites never.

### How much space do they take?

Files that didn't change are stored once. As an example, the last 1,000 commits of Django take 70 MB.

### Are unsaved changes in a snapshot?

No. Snapshots hold what is on the disk, so save your files first.

### Can I undo a restore?

Yes. Work that is in no snapshot is saved before anything is replaced. Run **CodeLapse: Undo Last Restore**, or restore the `backupSnapshot` that the command line names.

### Are images and other binary files saved?

Yes, up to 100 MB each.

### Can several agents share one folder?

Yes. After the setup they [hear of each other](/docs/one-folder), and an edit that would write over something new is stopped once. For longer work, a copy for each is better.

### Copies or worktrees?

A [copy](/docs/copies) needs no Git, starts with your files as they are now, and is merged back line by line. A [worktree](/docs/worktrees) has a Git branch of its own, and you merge it with Git.

### Can I use the command line without VS Code?

Yes. Only [a few commands](/docs/cli#what-needs-vs-code) need it.

### Does it work on Windows and macOS?

Both are supported. Most of the agent features and all speed measurements are from Linux so far. The pages say where something has not been tried yet.

### What does it cost?

Nothing. CodeLapse is open source under the [MIT License](https://github.com/YukioTheSage/code-snapshots/blob/main/LICENSE). If you add a Gemini key, Google may charge you.

### Is this the same as "Code Snapshots"?

Yes. Code Snapshots is the old name. The ID in the Marketplace is still `YukioTheSage.vscode-snapshots`, and all settings still start with `vscode-snapshots`.
