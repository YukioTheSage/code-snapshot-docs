---
title: "Why a line is there"
description: "Ask any line which agent wrote it, and what you had asked for."
---

## Turn it on

You need [the hooks for your agents](/docs/save-every-step) and this setting, once in each project:

```sh
codelapse config set saveAgentRequests true
```

From then on, CodeLapse saves what you ask an agent for, and its final answer, whenever files changed.

## Ask

```sh
codelapse why src/cart.js:12       # one line
codelapse why src/cart.js:12-20    # several lines
codelapse why src/cart.js          # the whole file
```

The answer has your request in `requests`, and says in `by` who wrote each part:

| `by` | Who wrote it |
| --- | --- |
| `agent` | An agent. `requestId` leads to your message |
| `copy` | It came with a merge from a copy, and no agent there is known to have written it |
| `other` | You or another program |
| `older` | It is in the oldest snapshot there is |
| `unsaved` | It is in no snapshot yet |

## Undo a whole request

```sh
codelapse agent requests                # what you asked for and what changed
codelapse agent undo <request-id>       # take back everything done for one request
codelapse agent forget <request-id>     # delete its text, or "all"
```

## Good to know

- A line keeps its request when you undo, restore, rename or merge a copy.
- An agent that only changes the indentation of a line counts as the one that wrote it. For a line such as `}`, the answer can be wrong.
- Codex and Claude Code pass on their final answer. GitHub Copilot CLI and Cursor don't, so only your request is saved for them. That was not tried with those two yet.
- The texts stay in `.snapshots`. An agent that runs these commands passes the answer on to its model.
- Of a long message, the first 4,000 characters are kept.
- The setting is in `.vscode/codelapse.json`. If you commit that file, it counts for everyone in the project who ran `agent setup`.
- Passwords and keys that CodeLapse knows by their form are replaced by `[hidden]`. It can't find all of them, so use `agent forget` if you wrote one.
