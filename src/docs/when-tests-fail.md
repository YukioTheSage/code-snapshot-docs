---
title: "When tests fail"
description: "See what changed since they last passed, who changed it, and what each one was asked."
---

Tests that passed an hour ago fail now, and three agents have worked since. CodeLapse knows the files as they were at the last pass, so it can say what is different.

## Run your tests through it

```sh
codelapse check npm test
```

This runs the tests and shows their output as always. If they fail, a note follows. It looks like this. The text is from a recorded run:

```text
[CodeLapse] These tests passed at 06:33 and fail now.
Since then, 1 file changed in this project by 3 agent sessions.

1. A Claude Code session, finished. Its last edit here was at 06:33.
   The user asked: "Tidy up the subtotal loop."
   src/cart.js  <step id>
   @@ -2,1 +8,1 @@
   -  return items.reduce((sum, item) => sum + item.price * item.qty, 0);
   +  return items.reduce((sum, i) => sum + i.price * i.quantity, 0);
```

The other two follow in the same way, each with its own lines and its own request. To take one edit back, give its step to [`codelapse agent undo`](/docs/save-every-step#undo-one-step).

## Your agents hear it by themselves

After [`codelapse agent setup`](/docs/save-every-step#set-it-up), you don't need the command. When an agent runs the tests and they fail, Claude Code, Codex and GitHub Copilot CLI get the same note with the answer. It also tells them to:

- repair the code so that every request still holds, and not to undo the work of others
- leave the edits of an agent alone while that agent is still at work
- ask you if two requests contradict each other

Cursor doesn't pass on such notes. An agent there can run `codelapse check`.

## What counts as a pass

- **Only the same tests.** That `npm test cart` passed says nothing about `npm test`. A pass of `npm test` counts for both.
- **Only a run that ended.** One that was stopped, or goes on in the background, doesn't count. For Claude Code, a background run counts once it has ended.
- **A test that never passed is not news.** If the output names the tests, one that is new among those that fail is still found.

If nothing is known of an earlier pass, the note says so. It then names the last edits by agents of the files in the output, if there are any.

## Who is named

Each change is followed from snapshot to snapshot, so everyone is shown with their own lines only. What you or another program changed is shown as that. Files that the tests write themselves are listed apart.

If the files are as they were when the tests passed, the note says that too: look at a flaky test, a package, an `.env` or a service, and don't change good code for it.

## In scripts

- `check` ends with the exit code of the tests, so it can stand in front of them. If they end with 0 although their output says that some failed, it ends with 1.
- `codelapse check --json npm test` answers with JSON, and `--silent` prints nothing. Put options of CodeLapse before the test command.
- The arguments of your tests keep their quoting: `codelapse check npm test -- --grep "gift wrap"`.

## Good to know

- To see what each agent was asked, the note keeps the first 300 characters of your messages in `.snapshots`. An agent that gets the note passes it on to its model.
- `codelapse config set agentAlerts false` turns the notes off, also from `codelapse check`, and the notes between agents [in one folder](/docs/one-folder) and [in copies](/docs/copies#agents-that-know-of-each-other) with them.
- The snapshot of the last pass is kept for as long as it is needed, also above the limit.
- **What was tested:** Claude Code and Codex on Linux, with a stand-in for the AI model. Separately, a live Claude model got this note in a small project with one broken line. It repaired the line in 5 of 5 runs and kept all three requests. Nobody has measured how it does without the note.
