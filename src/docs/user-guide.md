---
title: "In VS Code"
description: "Take, compare, find and restore snapshots in the CodeLapse panel."
---

Click the history icon in the Activity Bar to open the panel. It has a box to save a snapshot, a filter, and all snapshots with the newest first. **CodeLapse: Get Started** in the Command Palette shows the basics in four short steps.

On a Mac, press <kbd>Cmd</kbd> where this page says <kbd>Ctrl</kbd>.

## Taking snapshots

Type what changed in the box at the top and press <kbd>Enter</kbd>. Or press <kbd>Ctrl+Alt+S</kbd> anywhere, and the same box opens above the editor.

- You can leave it empty. Words with `#` become tags: `Fix the total #cart`. Numbers such as `#42` stay in the text, because they are issues.
- The star makes it a favorite.
- A snapshot has the files as they are on the disk. If open files are not saved yet, the box says so, and a button saves them.
- To save only some files, press <kbd>Ctrl+Alt+S</kbd> and click the list button.

Below the box, the panel says how many files changed since the snapshot your files are at. Open that line to see them.

## The list

A line runs through the snapshots, with a mark for each:

| Mark | Means |
| --- | --- |
| Blue dot, or a blue ring | Your files are at this snapshot |
| Yellow star | A favorite |
| Clock | Taken automatically |
| Empty circle | Any other |

Click a snapshot to open it. It shows its files with the lines that were added and removed, and its notes, task and Git branch if it has them. Click a file to see what changed, or **Open all changes** to see everything in one editor.

Rest the mouse on a row for its main actions. **...** or a right-click has all of them. With the keyboard, the arrow keys go through the list, <kbd>F2</kbd> renames and <kbd>Delete</kbd> deletes.

## Comparing

- **A snapshot with your files of now:** **Compare with Current Files** on the snapshot.
- **What a snapshot changed:** **Show Changes in Snapshot** in its right-click menu.
- **The file you have open:** right-click its tab, choose **CodeLapse**, then **Compare File with Snapshot...**.

To compare two snapshots with each other, use [the command line](/docs/cli#snapshots).

## Restoring safely

Choose **Restore Snapshot...** on a snapshot, or press <kbd>Ctrl+Alt+V</kbd> and pick one. CodeLapse lists the files it will change, and **Review Changes** opens them before you decide.

- **You can always undo it.** If your files are in no snapshot yet, CodeLapse takes one before it changes anything. Click **Undo** in the message afterwards, or run **CodeLapse: Undo Last Restore** later.
- **Unsaved edits are safe.** If a restore would change a file with unsaved edits, CodeLapse asks, and saves them first.
- **Files that you added since are removed**, so that your project matches the snapshot. The snapshot from before the restore has them. Ignored files are left alone.
- <kbd>Ctrl+Z</kbd> is not the undo of a restore. It only changes the text of one open file.

### Previous and next

<kbd>Ctrl+Alt+B</kbd> goes to the previous snapshot and <kbd>Ctrl+Alt+N</kbd> to the next one, without a question. These too save your work in a snapshot first, and can be undone.

### A single file

Choose **Restore File...** on the file in the list, or under **CodeLapse** in the right-click menu of its tab.

## Finding a snapshot

Type in the filter above the list to search in names, tags, notes and tasks. `#cart` finds the tag. The buttons in it show only favorites or hide the automatic ones, and the last one filters by days, tags or a file.

**Show Snapshots That Changed This File**, under **CodeLapse** in the right-click menu of a tab, does that for one file. To search in the code itself, see [Search](/docs/semantic-search).

## Keeping snapshots in order

Right-click a snapshot to rename it, to change its tags, notes or task, or to make it a favorite. <kbd>Ctrl</kbd> and <kbd>Shift</kbd> select more than one, for example to delete them.

### How many are kept

CodeLapse keeps 1,000 snapshots and deletes older ones above that. Automatic ones go first, then those you made. **Favorites are never deleted by a limit.**

Files that didn't change are stored only once, so many snapshots take little space. Large files that change often are stored whole each time. Leave them out, or set `vscode-snapshots.maxSnapshotStoreBytes`.

A save deletes at most three snapshots. If more are above the limit, the limit was probably changed by mistake, for example on another branch. Then all are kept, and CodeLapse asks what to do.

## Automatic snapshots

**Automatic Snapshots...** in the **...** menu of the list has two kinds:

- **All files**, every so many minutes.
- **Some files, when they change.** You give a pattern, such as `src/**/*.ts`, and how many minutes to leave between two snapshots.

Both are off until you turn them on, and nothing is saved when nothing changed. For agents, you don't need them: [saved steps](/docs/save-every-step) cover every change an agent makes.

## In the editor and the status bar

Thin bars next to the line numbers show what changed since the snapshot your files are at: green for new lines, blue for changed ones, and a red mark where lines are gone. `vscode-snapshots.editor.showChanges` turns them off.

The status bar says how long ago the last snapshot was. Rest the mouse on it for the main actions, and click it to open the list.

## Copies and worktrees

Press **+** next to **Copies for Agents** to give an agent [a copy of the project](/docs/copies#in-vs-code). For a folder with a Git branch of its own, run **CodeLapse: New Worktree**. See [Faster worktrees](/docs/worktrees).

The steps of agents, and the request behind a line, are only shown in a terminal for now, with [`codelapse agent steps`](/docs/save-every-step#look-at-the-steps) and [`codelapse why`](/docs/why-a-line-is-there).

## What is in a snapshot

All files of the project folder as they are on the disk, binary ones too. These are left out:

- `.git`, `.snapshots`, `node_modules`, `venv` and `.venv`
- what `.snapshotignore` names. If there is no such file, what Git ignores, also because of `.git/info/exclude` and your own ignore file for all repositories. The two are not combined
- files over 100 MB. `maxFileBytes` in `.vscode/codelapse.json` changes that

A snapshot remembers the rules it was made with. A restore keeps the files that they left out.

The store in `.snapshots` has a `.gitignore` of its own, so it doesn't get into a commit. Exports in `.snapshots/exports` are not ignored. On Windows, links are not saved.

## All commands

Type `CodeLapse` in the Command Palette. The commands about a snapshot let you pick it.

To save without the box, give a shortcut the text in `keybindings.json`:

```json
{
  "key": "ctrl+alt+q",
  "command": "vscode-snapshots.takeSnapshot",
  "args": { "description": "Quick checkpoint", "tags": ["wip"] }
}
```
