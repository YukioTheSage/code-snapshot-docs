---
title: "Copies for several agents"
description: "Give each agent its own folder with your project in it, then merge the work line by line."
---

Agents in [one folder](/docs/one-folder) hear of each other, but their tests still see each other's half-done work. For a longer job, give each one a copy. It is an ordinary folder next to your project, with the files as they are now. It works without Git.

## From start to finish

```sh
codelapse copy add login        # makes ../<project>-copies/login
codelapse copy list             # what was done in each, and files that several changed
codelapse copy compare login    # what changed in one, and by which agent
codelapse copy merge login      # bring the work into the project
codelapse copy remove login     # when you are done with it
```

Start one agent in each folder.

**Run your tests after a merge.** Lines can fit together and still be wrong, for example when one agent renames a function that another one calls.

## In VS Code

1. Press **+** next to **Copies for Agents** in the CodeLapse panel and name the task.
2. Choose **Open Terminal** and start the agent there, or open the copy in a new window.
3. Click the copy to see which files were changed in it, and by which agent if they [save their steps](/docs/save-every-step). **also in ...** marks a file that was changed in another copy too.
4. Press the merge button of the copy. The message afterwards has **Undo** and **Run Tests**.
5. Remove the copy with **...** or a right-click.

You are asked before a merge if an agent may still be working in the copy.

## When two changes clash

`merge` keeps what was changed in the project meanwhile, also in the same file. If both sides changed the same or neighboring lines, it changes nothing and names the files in `conflicts`. Then:

1. Run `codelapse copy update login`. It puts both versions into the copy, between `<<<<<<<` and `>>>>>>>`.
2. Choose what counts, by hand or with an agent. To take one side for a whole file, run `codelapse copy settle <file> --keep copy`, or `--keep project`.
3. Run `codelapse copy merge login` again.

In VS Code, **Solve Conflicts** does the first step, and the panel lists what is left to choose.

If one side renamed a file and the other changed it, the changes go into the renamed file, as long as half of its lines are still the same.

Your project never gets a file with two versions in it. To take a merge back, run `codelapse agent undo` with the `snapshot.id` from its answer.

## Agents that know of each other

If you ran [`codelapse agent setup`](/docs/save-every-step), agents in different copies hear of each other while they work, much like [in one folder](/docs/one-folder):

- **After an agent reads a file** that another one changed, it gets a note with the change and what the other one was asked to do.
- **Before an agent makes an edit that won't fit**, the edit is held and the agent hears why. If it makes the same edit again, it goes through. Nothing is ever locked.
- **To build on the other work**, the agent runs `codelapse copy take <name>` in its own copy.

This works in Claude Code, Codex and GitHub Copilot CLI. Cursor doesn't pass on such notes, so an agent there hears nothing, but the others hear of its work. Names are found by reading the lines, not by understanding the language, so now and then a clash is missed or an edit is held for nothing. To turn it off, run `codelapse config set agentAlerts false`.

## What comes along

- **Packages** in `node_modules` do, unless you add `--no-packages`.
- **Other ignored files**, such as `.env`, don't. Name them with `--include .env`, or list them in a file called `.worktreeinclude`. Changes to ignored files are not merged.
- **A copy has no `.git`.** Commit in the project after a merge. If you want a branch for each agent, use [worktrees](/docs/worktrees).
- **A port of its own** comes with each copy, and [a command can run](/docs/worktrees#a-command-for-each-new-one) in each new one.

What is only in a copy is [kept for 30 days](/docs/clean-up) when you remove it.

`codelapse copy prepare` keeps a copy ready, so that the next one takes almost no time. It takes as much room as your files.

With 10,000 small files on Linux, a new copy took 177 ms, or 23 ms with one kept ready (medians of 11). Copies have not been run on Windows and macOS yet.
