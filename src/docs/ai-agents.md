---
title: "Working with agents"
description: "What CodeLapse does for coding agents, and which part you need."
---

An agent can change many files in one go, long before you make a commit. CodeLapse saves each of those changes, so that you can find the one that went wrong and take back only that.

## Start here

```sh
codelapse agent setup claude,codex,copilot,cursor   # or only those you use
codelapse config set saveAgentRequests true         # keep what you ask for, too
```

Then start the agent again. It doesn't have to do anything for it, and doesn't have to remember it.

## Which part you need

| You want to | Use |
| --- | --- |
| Take back one edit and keep the rest | [Save every step](/docs/save-every-step) |
| Know which change broke the tests | [When tests fail](/docs/when-tests-fail) |
| Know why a line is there | [Why a line is there](/docs/why-a-line-is-there) |
| Let several agents share one folder | [Agents in the same folder](/docs/one-folder) |
| Give each agent a folder of its own | [Copies for agents](/docs/copies) |
| Give each agent a Git branch | [Faster worktrees](/docs/worktrees) |
| Remove their folders without losing work | [Clean up safely](/docs/clean-up) |
| Work together with another computer | [Several computers](/docs/linked-computers) |

## What works with which agent

| | Claude Code | Codex | Copilot CLI | Cursor |
| --- | --- | --- | --- | --- |
| Every step saved | Yes | Yes | Yes | Yes |
| Your request saved | Yes, and its answer | Yes, and its answer | Yes | Yes |
| [Hears what other agents change](/docs/one-folder) | Yes | Yes | Yes | No |
| [Hears what broke the tests](/docs/when-tests-fail) | Yes | Yes | Yes | No |

For any other agent, use the prompt below. It works with everything that can run a command.

## A prompt for other agents

Paste this into the file your agent reads, such as `AGENTS.md` or `CLAUDE.md`:

```text
## Snapshots with CodeLapse

Use `codelapse` in the project folder to make your changes easy to undo.

- Before you change files, run
  `codelapse snapshot create "Before: <task>" --tags agent --if-changed` and keep
  `snapshot.id` from the answer. If `snapshot` is null, nothing changed since the
  last one: keep `currentSnapshot` from `codelapse status`.
- Go on only if the command exits with 0. If it does not, tell me what it printed.
- When the task is done and tested, run
  `codelapse snapshot create "After: <task>" --tags agent --if-changed`.
- To undo, run `codelapse snapshot restore <id> --dry-run` first. It lists what
  would change. If files are in it that you did not touch, they may be my edits:
  ask me. Otherwise run it again without `--dry-run`.
- To find old or deleted code, run `codelapse search query "<question>"`.
- Ask me before you delete snapshots, change settings, use `--force`, or run
  `codelapse search index`, which can send code to Google.
- `codelapse <command> --help` shows the options. Do not guess them.
```

The [guide for AI agents](https://github.com/YukioTheSage/code-snapshots/blob/main/cli/AI_GUIDE.md) on GitHub is written for the agent itself. It has the full rules, also for work in copies.

## Good to know

- Ignored files are in no snapshot, so changes to them can't be taken back.
- `snapshot delete` doesn't ask first.
- Snapshots stay on your computer. An agent that reads them passes what it reads on to its model, as with any other file.
- **Tested on Linux so far.** The steps have not been tried inside Cursor itself yet, or on Windows and macOS.
