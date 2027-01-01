---
title: "Agents in the same folder"
description: "Agents that share a folder hear what the others do there, as soon as it matters to them."
---

Two agents in one folder can write over each other without noticing. With CodeLapse, each one hears who else is there, on what, and which lines are new. Nothing is ever locked, so an agent that crashed or thinks for long stops nobody.

## Set it up

There is nothing extra to do. It comes with the setup that [saves every step](/docs/save-every-step):

```sh
codelapse agent setup claude,codex,copilot,cursor
```

If you ran it with an older version, run it again.

## What an agent hears

- **When it gets a task:** who else is at work, what they were asked, and which files they have changed.
- **When it comes to a file** that another agent is changing: who that is, what it was asked, and which lines are new. This goes for reading, editing, and commands such as `cat`.
- **After a command of its own took out the work of others**, such as a script with old text: which lines are gone, and how to take back its step.

Each thing is told once. An agent doesn't hear of its own changes, or of what it has read since.

## When an edit is held

An edit is stopped once, before it is made, if the agent can't know what it would change:

- another agent changed the same lines since this one last saw them
- a whole file would be written over with an old version
- the old text, or the file, is gone
- the new code uses a name that another agent has renamed or removed

The answer shows what is new, so the agent can build on it. If it makes the same edit again, it goes through.

## When a command is held

Some commands would take the work of others with them. They are stopped once as well:

- `git stash`, `git reset --hard`, `git checkout -- <file>`, `git restore` and `git clean`
- `git add -A` and `git commit -a`, and a plain `git commit` while another agent's files are staged
- changing the branch, and deleting or replacing files that others are working on

If the agent means it, it runs the same command again. Commands that you run yourself are never stopped.

## One folder, or a copy for each?

One folder is fine for small jobs side by side. For work that takes long or goes in different directions, [a copy for each agent](/docs/copies) is still better, because their tests then don't see each other's half-done work.

## Good to know

- It works in Claude Code, Codex and GitHub Copilot CLI. An agent in Cursor hears nothing, but the others hear of its work.
- What you change in your editor counts too. An agent that would write a whole file over it is held.
- If two edits of one file begin at the same moment, the second one waits up to 0.6 seconds for the first.
- An agent counts as at work until it gives its answer, or does nothing for 10 minutes. If one of its commands is still running, it is 30 minutes.
- Helpers of Claude Code are told apart. Those of Codex count as one agent.
- Names are found by reading the lines, not by understanding the language. So a clash can be missed, and now and then an edit is held for nothing.
- The first 300 characters of your messages are kept for this in `.snapshots`. `codelapse agent forget all` deletes them, and an agent that gets a note passes it on to its model.
- `codelapse config set agentAlerts false` turns all of this off, together with the notes [when tests fail](/docs/when-tests-fail).
- With 10 other agents and 10,000 files on Linux, each step took 0.3 to 1.2 ms longer.
- **What was tested:** Claude Code and Codex on Linux, with a stand-in for the AI model. Not tried yet with real models, in Copilot CLI itself, or on Windows and macOS.
