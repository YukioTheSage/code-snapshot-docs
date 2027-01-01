---
title: "Getting started"
description: "Set CodeLapse up for your agents, or take your first snapshot by hand."
---

CodeLapse saves your project as snapshots while you and your coding agents work. You can see who changed what, take back a single edit, or return the whole project to an earlier state. Snapshots stay on your computer, and need no account and no Git.

There are two ways in. Both run the same program and share the same snapshots.

| | Good for | Needs |
| --- | --- | --- |
| **Command line** | Agents, terminals and scripts | Node.js 18.15.0 or later |
| **VS Code extension** | Clicking instead of typing | VS Code 1.85.0 or later |

It runs on Windows (x64), macOS (Intel or Apple silicon) and Linux (x64 or ARM64).

## With coding agents

1. Install the command line:

   ```sh
   npm install -g codelapse-cli
   ```

2. In your project, name the agents you use:

   ```sh
   codelapse agent setup claude,codex,copilot,cursor
   ```

3. Start the agent again. [Save every step](/docs/save-every-step#set-it-up) says what each one needs before it works.

From then on, every step that changes files is saved. This takes back the last one and keeps everything else:

```sh
codelapse agent undo last
```

To also see what you had asked for behind each line, turn that on once in each project:

```sh
codelapse config set saveAgentRequests true
```

## By hand, in a terminal

```sh
cd my-project
codelapse snapshot create "Before the login change"
codelapse snapshot list
codelapse snapshot restore <id> --dry-run   # only shows what would change
codelapse snapshot restore <id>
```

If a restore would replace work that is in no snapshot, CodeLapse saves that work first. The [Command line](/docs/cli) page has the rest.

## In VS Code

1. Install **CodeLapse** by **YukioTheSage** from the [Marketplace](https://marketplace.visualstudio.com/items?itemName=YukioTheSage.vscode-snapshots), or run `code --install-extension YukioTheSage.vscode-snapshots`.
2. Open a project folder and click the history icon in the Activity Bar.
3. Type what you are about to do, such as `Before the login change #auth`, and press <kbd>Enter</kbd>. Words with `#` become tags.
4. Change and save some files. The panel lists what is in no snapshot yet.
5. Rest the mouse on a snapshot and choose **Compare with Current Files** or **Restore Snapshot...**.

In the terminals of VS Code, `codelapse` works without installing it. [In VS Code](/docs/user-guide) explains the panel.

## Keyboard shortcuts

On a Mac, press <kbd>Cmd</kbd> for <kbd>Ctrl</kbd>.

| Shortcut | What it does |
| --- | --- |
| <kbd>Ctrl+Alt+S</kbd> | Take a snapshot |
| <kbd>Ctrl+Alt+V</kbd> | Pick a snapshot to restore |
| <kbd>Ctrl+Alt+B</kbd> | Go to the previous snapshot, without a question |
| <kbd>Ctrl+Alt+N</kbd> | Go to the next snapshot, without a question |
| <kbd>Ctrl+Alt+Shift+F</kbd> | Search the code of all snapshots |

Save your files first: a snapshot holds what is on the disk. To go back after a restore, run **CodeLapse: Undo Last Restore**. <kbd>Ctrl+Z</kbd> doesn't do that.

## What is saved, and where

Snapshots are in `.snapshots` in your project, and Git ignores the store in it by itself. Left out are `.git`, `node_modules`, `venv`, `.venv`, files over 100 MB, and what Git ignores. [What is in a snapshot](/docs/user-guide#what-is-in-a-snapshot) has the details.

Snapshots are on the same disk as your project, so they don't replace a backup.

## Coming from an older version

The commands and options are the same as in version 2 of the command line. Snapshots you made before are moved into the new store when it is first used, and the old folders are not changed. If you had installed Git hooks in a folder of a larger repository, install them there again.

Search no longer uses Pinecone, and CodeLapse has forgotten the key. You can delete the index `codelapse-snapshots` in your Pinecone account.
