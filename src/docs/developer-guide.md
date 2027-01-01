---
title: "Work on CodeLapse"
description: "Build, test and change it, or use it from your own program."
---

CodeLapse is open source under the MIT License. The code is in [YukioTheSage/code-snapshots](https://github.com/YukioTheSage/code-snapshots). For a larger change, open an issue first.

## The parts

One program, written in Rust, does everything that reads or writes snapshots. The extension and the npm package only start it, so they can't disagree about what a snapshot is.

| Folder | What it is | Published as |
| --- | --- | --- |
| `native/codelapse/` | The program | Inside the other two |
| `src/` | The VS Code extension | `YukioTheSage.vscode-snapshots` in the Marketplace |
| `cli/` | The npm package that starts the program | `codelapse-cli` on npm |

The [developer guide in the repository](https://github.com/YukioTheSage/code-snapshots/blob/main/docs/DEVELOPER_GUIDE.md) says which file does what, and [the README of the program](https://github.com/YukioTheSage/code-snapshots/blob/a30d25258062a5b2e045bb9ef9ac378d56c4adbe/native/codelapse/README.md) how snapshots are stored.

## Set up

You need Node.js 22 or higher, Rust 1.95 or higher with a C compiler, VS Code 1.85.0 or higher, and Git.

```sh
git clone https://github.com/YukioTheSage/code-snapshots.git
cd code-snapshots
npm ci
cargo build --release --manifest-path native/codelapse/Cargo.toml
```

Open the folder in VS Code and press `F5`. A second window opens with your version of the extension, which runs the program you have just built. The command line is `native/codelapse/target/release/codelapse`.

## Test

The extension:

```sh
npm run check-types
npm run lint:budget
npm run format:check
npx jest --runInBand --forceExit
npm run test:integration
```

The program and the npm package:

```sh
cd native/codelapse
cargo fmt --check && cargo clippy --all-targets -- -D warnings && cargo test
cargo build --release
node --test test/*.test.mjs
cd ../../cli && npm test
```

## Use it from your own program

For a few calls, run the [commands](/docs/cli#json-for-scripts). For many, start `codelapse serve` and write one call a line:

```text
{"id":1,"method":"getStatus"}
```

It answers each with one line of JSON. `codelapse api --list` shows every method and the data it takes, and the [API reference](https://github.com/YukioTheSage/code-snapshots/blob/main/cli/API.md) explains them.

From another VS Code extension:

```ts
const api = await vscode.commands.executeCommand<any>('vscode-snapshots.getApi');

await api.takeSnapshot({ description: 'Before my change', tags: ['my-extension'] });
const snapshots = await api.getSnapshots();
```

The object also has `restoreSnapshot`, `deleteSnapshot` and `searchSnapshots`. It has no version of its own yet, so it may change between releases.

## Send a change

1. Make a branch, and change one thing, with a test that fails without it.
2. Change the guide that describes it, and add a line under "Unreleased" in `CHANGELOG.md` if users will notice.
3. Open a pull request. Say what changes for users, and what you tested on which system.

Nobody may lose files because of CodeLapse, and nothing may be sent over the network without a clear yes from the user. [CONTRIBUTING.md](https://github.com/YukioTheSage/code-snapshots/blob/main/CONTRIBUTING.md) has the details. Report security problems [in private](https://github.com/YukioTheSage/code-snapshots/security/advisories/new).
