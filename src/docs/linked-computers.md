---
title: "Agents on several computers"
description: "Link two computers, so that an agent on one hears what an agent on the other changes."
---

> **This has not been tried on two real computers yet**, only on one that played both. Treat it as an experiment.

The computers meet on a small server that you run yourself. What is sent is encrypted before it leaves your computer, and the server doesn't have the key.

## Link them

1. On one computer, start the server and leave it running. It shows its address:

   ```sh
   codelapse link serve
   ```

2. In the project on the first computer, use that address:

   ```sh
   codelapse link create "<address>"
   ```

   The answer has a `code`. Send it like a password: whoever has it can read your project and change what your agents take over.

3. In the same project on the other computer:

   ```sh
   codelapse link join <code>
   ```

4. Run [`codelapse agent setup`](/docs/save-every-step) on both, if you haven't yet.

## Use it

```sh
codelapse link status          # who is there, what they changed, any problem
codelapse link take laptop     # bring what is new on "laptop" into this project
codelapse link leave           # end the link on this computer
```

Nothing in your files changes by itself. Only `link take` does that. It keeps your changes, and if both sides changed the same lines, you get both versions in the file. `codelapse agent undo last` takes it back.

Agents hear of a change after they read a file that is different on the other computer, as in [copies](/docs/copies#agents-that-know-of-each-other). Without a network you just work on, and the rest follows later.

## What is sent

- The names of all files, and the content of those that differ.
- Not sent: what snapshots leave out, files over 10 MB, and files that hold secrets by their name, such as `.env` and private keys. A password inside other code is sent, encrypted.
- The first 300 characters of what you asked your agent. Add `--no-requests` to keep them here.

- What an agent does is sent after each step. What you change yourself is sent with the next snapshot.

**Link only with people you trust** as much as those who can push to your repository. The guide [Run your own server](https://github.com/YukioTheSage/code-snapshots/blob/a30d25258062a5b2e045bb9ef9ac378d56c4adbe/docs/LINK_SERVER.md) has more.

## Good to know

- An agent in a [copy](/docs/copies) doesn't hear of other computers, only one in the project itself. Merge the copy to send its work.
- Git goes on as before. Work on the same branch on both computers, because files of another branch count as changes.
- To shut someone out, all others leave the link and make a new one. The code can't be changed.
- The notes work in Claude Code, Codex and GitHub Copilot CLI, not in Cursor.
