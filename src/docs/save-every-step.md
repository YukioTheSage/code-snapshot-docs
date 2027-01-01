---
title: "Save every step of an agent"
description: "One setup command, then every change an agent makes can be undone on its own."
---

CodeLapse can take a snapshot around every step of an agent that changes files. The agent doesn't have to do anything for it, and doesn't have to remember it.

## Set it up

Run this once, in the folder where you start your agents. Name only the ones you use:

```sh
codelapse agent setup claude,codex,copilot,cursor
```

It adds hooks for each agent. Then the agent needs one thing from you:

| Agent | Hooks are in | Before it works |
| --- | --- | --- |
| Claude Code | `.claude/settings.local.json` | Start it again |
| Codex | `.codex/hooks.json` | Trust the hooks with `/hooks` |
| GitHub Copilot CLI | `.github/hooks/codelapse.json` | Trust the folder when it asks |
| Cursor | `.cursor/hooks.json` | Trust the project |

## Look at the steps

```sh
codelapse agent steps               # what the agents did, newest last
codelapse agent steps --file src    # only steps that changed this file or folder
```

A step can be an edit or a command, such as a formatter that rewrites your files.

## Undo one step

```sh
codelapse agent undo last             # take back the last step
codelapse agent undo <id>             # or any other one
codelapse agent undo last --turn      # everything since your last message
codelapse agent undo last --dry-run   # only show what would change
```

An undo takes out what that step changed and leaves the rest. Later edits stay, whether they are yours or an agent's, also in the same file.

- **If the same lines were changed since**, nothing is undone, and `conflicts` names the files. `--skip-conflicts` undoes the other files.
- **An undo is a step too.** Undo it to bring the work back.

## Good to know

- Files that snapshots leave out, such as ignored ones, can't be brought back.
- What you change while an agent's command runs, or waits for your permission, counts as part of that command.
- What a program changes after its step has ended, such as a server in the background, is saved with the next step but belongs to none.
- The text of commands isn't kept, because it can hold a password. The agent's description of the command is, or else the name of the program.
- If a snapshot fails, the agent goes on without it.
- Steps count toward the 1,000 snapshots that are kept. They are deleted before those you took yourself.
- The same setup lets agents [in one folder hear of each other](/docs/one-folder), and tells them what changed [when tests fail](/docs/when-tests-fail). After an update of CodeLapse, run it again to get what is new.

To take the hooks out again, run `codelapse agent remove all`. Other hooks stay.
