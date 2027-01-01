---
title: "Search"
description: "Find code in all your snapshots, also code that was deleted since."
---

Search looks through every snapshot at once. It runs on your computer, without an account or a key.

## In VS Code

1. Press <kbd>Ctrl+Alt+Shift+F</kbd> (<kbd>Cmd+Alt+Shift+F</kbd> on a Mac), or run **CodeLapse: Search Code in Snapshots**.
2. Type a question in your own words, such as `where are old sessions removed`, or a name from the code, such as `computeTotal`.
3. Results come while you type. The arrow keys go through them, and <kbd>Enter</kbd> opens one.

Each result shows the file, the lines, and the newest snapshot that has this code. **Not in the newest version** means that it was changed or deleted later. The buttons on a result open the saved version, compare it with the current file, or restore the file.

The first search prepares an index, which takes about a second for some thousand files.

## In a terminal

```sh
codelapse search query "where are old sessions removed"
codelapse search query computeTotal --languages typescript --limit 5
```

Code that is not in the newest version has `isGone`. Lines count from 1. VS Code doesn't have to be open.

## Search by meaning, if you want it

Words alone don't find code that calls the same thing by another name. An AI model can help with that:

1. Get a Gemini API key from Google, and enter it with **CodeLapse: Set AI Search Key...**.
2. Run **CodeLapse: Prepare Code Search**. The model reads each piece of code once, however many snapshots have it.
3. Type your question and press <kbd>Enter</kbd>. Results while you type still go by words only.

What to know first:

- **The text of your code is sent to Google**, and so is each question you ask after that. Check that this is allowed for the code you work on. Google may charge for it.
- Not sent are files that snapshots leave out, and files that are there to hold secrets, by their names: `.env`, private keys, `credentials.json` and the like. A password inside other code is sent with it.
- If you turn on `semanticSearch.autoIndex`, new code is sent after every snapshot. It is off by default, and only your own settings can turn it on, not those of a project.
- In a terminal, `codelapse search index` sends code too, if there is a key.

To stop, run **CodeLapse: Set AI Search Key...** again and leave the box empty. To remove what the model made, delete the `.vectors` files in `.snapshots/store/search`.

## If something is not found

Without a key, search only finds words that are in the code or its path. Try a name from the code, or remove the language filter. Binary files are not searched. [Troubleshooting](/docs/troubleshooting#search) has more.
