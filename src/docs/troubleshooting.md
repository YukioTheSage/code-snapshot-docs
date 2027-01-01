---
title: "Troubleshooting"
description: "Find what you see, and try what is under it."
---

First check these two:

- In VS Code, run **CodeLapse: Check Snapshots for Damage** and **CodeLapse: Show Logs**.
- In a terminal, run `codelapse diagnostics run` in your project folder.

**If you are afraid to lose work:** don't delete or change anything in `.snapshots`. Copy the whole folder somewhere else first, then read on.

## Snapshots

### A file is not in a snapshot

1. Save the file. Snapshots have what is on the disk.
2. See if it is ignored: `git check-ignore -v <file>` names the rule. If your project has a `.snapshotignore`, only that file counts.
3. See if it is larger than 100 MB. `maxFileBytes` in `.vscode/codelapse.json` changes the limit.

`codelapse snapshot create` names files it could not save in `skipped`.

### Older snapshots are gone

CodeLapse keeps 1,000. Above that, a save deletes the oldest: first automatic ones, then those you made. Raise `maxSnapshots`, or make the important ones a favorite.

### "There are far more snapshots than the limit …"

A save deletes at most three. If more are above the limit, it keeps all of them, because the limit may have been changed by mistake. Raise the limit, or delete the oldest with `codelapse store cleanup --to-limit`.

### Snapshots take much space

`codelapse store stats` shows how much. The usual reason is a large file that changes often, such as a database or a video. Add it to your ignore file, or set `maxSnapshotStoreBytes`.

### A snapshot is damaged

`codelapse store verify` reads every stored byte and names what is damaged. The other snapshots can still be used, because none depends on another. Copy `.snapshots` to a safe place, and [report it](#report-a-problem).

### Snapshots of an older version are missing

They are moved in when the store is first used, and the old folders stay as they were. If one could not be read, a warning names it. In VS Code, the warning is in the log.

## Restoring

### I restored the wrong snapshot

Run **CodeLapse: Undo Last Restore**. In a terminal, the answer of the restore names a `backupSnapshot`: restore that one. If there is none, everything you had was already in another snapshot.

### A restore failed or was stopped

What it had changed is put back, at once or by the next command. Files that you edited in between are left as they are. Close programs that hold the files open, and try again.

### An open file still shows the old text

It has unsaved edits, which CodeLapse keeps. Save it, or close it without saving to see the restored version.

## In VS Code

### The panel is empty

- Open a folder, not a single file.
- If the line below the filter says that something is filtered, click **Clear**.
- If you changed `snapshotLocation`, the snapshots are still in the old folder.

### Every command fails and names the CodeLapse program

The package for another system is installed. Install the extension from the Marketplace, which picks the right one.

### A shortcut does nothing

Another extension may use it. Open the Keyboard Shortcuts of VS Code and search for `CodeLapse`.

### Automatic snapshots don't come

They are off until you turn them on with **CodeLapse: Automatic Snapshots...**, and nothing is saved when nothing changed. To see which files a pattern matches, run `codelapse rules test "src/**/*.ts"`.

## In a terminal

### `codelapse` is not found

Run `npm install -g codelapse-cli`. If it is still not found, the folder of npm's programs is not in your `PATH`: it is `$(npm config get prefix)/bin`, or `%APPDATA%\npm` on Windows.

### "The package codelapse-cli-… is missing"

npm was told to leave out optional packages, and the program is in one. Install again with `npm install -g codelapse-cli --include=optional`.

### "This needs VS Code"

Open the same folder in VS Code. If it is open, run **Developer: Reload Window**. [What needs VS Code](/docs/cli#what-needs-vs-code) lists these commands.

### "The snapshot store is busy"

Another command is still running. Wait and try again, or give it more time with `--timeout 60000`, in milliseconds.

### A script can't read the answer

Leave out `--silent`. It prints nothing, also with `--json`. An unknown command or option prints plain text and no JSON, so check the exit code first.

## Agents

### The steps of an agent are not saved

- Start the agent again after `codelapse agent setup`.
- Codex runs hooks only after you trust them: type `/hooks` in it. Copilot and Cursor run them only in a folder that you trust.
- The hooks have to be in the folder where you start the agent. `workspace` in the answer of `codelapse agent setup` shows where they are.
- Steps that change no file, or only files that snapshots leave out, are not listed.
- After a restore to a snapshot from before the setup, run the setup again.

### An agent's edit or command was stopped

It would have written over, or taken along, what another agent did in the meantime. The answer says what and whose. It happens once: if the agent makes the same edit or runs the same command again, it goes through. [Agents in the same folder](/docs/one-folder) has the list.

### No note comes when tests fail, or about other agents

Run `codelapse agent setup` again if you set it up with an older version. Cursor doesn't pass on such notes. `agentAlerts` must not be `false`.

## Git and worktrees

### No snapshot before a pull, merge or rebase

Install the hooks with `codelapse git install-hooks`. [Some operations](/docs/git-companion#before-a-git-operation) run no hook.

### "Refusing to write the snapshot over a dirty working tree"

`codelapse git commit` would touch changes that are not committed. Commit or stash them first.

### "Invalid commit hash"

`codelapse git compare` takes a hash, not a name: `"$(git rev-parse main)"`.

### A worktree can't be removed

The message says what is only there. Commit it first, or use `--force`. For 30 days, `codelapse worktree restore <path>` [brings it back](/docs/clean-up).

### The setup command failed

The worktree or copy is complete, and only your command didn't work. The file in `setup.log` has what it wrote. Solve the problem and run `codelapse setup --run` in that folder.

## Search

### Something is not found

Without a Gemini API key, search only finds words that are in the code or its path. If the index seems wrong, delete `.snapshots/store/search`. The next search makes it again. What an AI model made is deleted too, and it then has to read the code again.

### "Search works by words only for now"

Google did not answer, and the message says why. Results are still shown.

| Code | Do |
| --- | --- |
| 400 or 403 | The key is wrong or not allowed. Enter it again with **CodeLapse: Set AI Search Key...** |
| 404 | The model is retired. Change `semanticSearch.embedding.model` |
| 429 | The limit of your Google account is reached. Wait, or raise it there |

## Report a problem

[Open an issue](https://github.com/YukioTheSage/code-snapshots/issues) with what you did, what you expected and what happened, the versions of CodeLapse, VS Code and your system, and the log. Look through the log before you post it: it can have names of your folders and files.

Report a security problem [in private](https://github.com/YukioTheSage/code-snapshots/security/advisories/new) instead.
