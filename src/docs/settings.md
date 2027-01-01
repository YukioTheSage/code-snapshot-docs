---
title: "Settings"
description: "Every setting of the extension and the command line, with its default."
---

In VS Code, choose **Open Settings** in the **...** menu of the panel. All names below start with `vscode-snapshots.`

## Snapshots

| Setting | Default | What it does |
| --- | --- | --- |
| `maxSnapshots` | `1000` | How many to keep. Automatic ones go first, favorites always stay |
| `maxSnapshotStoreBytes` | `0` | Most bytes they may take together. `0` means no limit |
| `snapshotLocation` | `.snapshots` | Their folder, seen from the project. It must be new or empty |
| `showOnlyChangedFiles` | `true` | List only the files that changed in a snapshot |
| `editor.showChanges` | `true` | Mark changed lines in the editor |
| `ux.confirmRestoreOperations` | `true` | Ask before a restore. Unsaved edits are always asked about |

## Automatic snapshots

| Setting | Default | What it does |
| --- | --- | --- |
| `autoSnapshotInterval` | `0` | Minutes between snapshots of all files. `0` is off |
| `autoSnapshot.rules` | `[]` | Snapshots of some files when they change |

**CodeLapse: Automatic Snapshots...** is the easy way to set these. In `settings.json`, a rule looks like this:

```json
{
  "vscode-snapshots.autoSnapshot.rules": [
    { "pattern": "src/**/*.{ts,tsx}", "intervalMinutes": 15 }
  ]
}
```

## Copies and Git

| Setting | Default | What it does |
| --- | --- | --- |
| `copies.include` | `["node_modules"]` | Ignored files and folders that a new copy for an agent gets as well |
| `git.addCommitInfo` | `true` | Save the Git branch and commit with a snapshot |
| `git.commitFromSnapshotEnabled` | `true` | Offer to commit a snapshot |

## Search

| Setting | Default | What it does |
| --- | --- | --- |
| `semanticSearch.enabled` | `true` | Search the code of all snapshots |
| `semanticSearch.autoIndex` | `false` | Prepare new snapshots in the background. With a Gemini key, this sends new code to Google |
| `semanticSearch.embedding.model` | `gemini-embedding-2` | The Gemini model that reads the code. Only used with a key |
| `semanticSearch.embedding.dimension` | `768` | How many numbers it describes a piece of code with |
| `semanticSearch.chunkSize` | `200` | Most lines in a chunk, for the chunk commands |
| `semanticSearch.chunkOverlap` | `50` | Lines that two chunks share |

After a change of the model or the dimension, it reads all code again. The API key is not a setting. It is in the secret storage of VS Code. See [Search by meaning](/docs/semantic-search#search-by-meaning-if-you-want-it).

## Log

| Setting | Default | What it does |
| --- | --- | --- |
| `loggingEnabled` | `true` | Write a log, which **CodeLapse: Show Logs** opens |
| `verboseLogging` | `false` | Write more into it |

## Settings for the command line

The command line keeps its settings in `.vscode/codelapse.json` in the project. If you commit that file, they count for everyone.

```sh
codelapse config list
codelapse config get maxSnapshots
codelapse config set maxSnapshots 2000
codelapse config reset maxSnapshots
```

Besides `snapshotLocation`, `maxSnapshots`, `maxSnapshotStoreBytes`, `autoSnapshot.rules` and `git.addCommitInfo`, it has these:

| Key | Default | What it does |
| --- | --- | --- |
| `saveAgentRequests` | `false` | Keep what you ask agents for. See [Why a line is there](/docs/why-a-line-is-there) |
| `agentAlerts` | `true` | Tell agents [what others change](/docs/one-folder), and [what broke the tests](/docs/when-tests-fail) |
| `copyPackages` | `true` | Bring installed packages into new worktrees and copies |
| `maxFileBytes` | `104857600` | Larger files are left out of snapshots |

The extension reads this file too. What is set in VS Code wins over it, and `codelapse` in a terminal doesn't see the settings of VS Code. If you change `snapshotLocation`, change it in both places.

The [setup command](/docs/worktrees#a-command-for-each-new-one) for new worktrees is not in this file, so that a project you clone can't run anything.
