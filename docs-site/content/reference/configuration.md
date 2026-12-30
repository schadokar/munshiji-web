---
title: Configuration
weight: 3
description: Munshiji's environment variables, commands, data folder and custom account kinds.
---

Munshiji works without any configuration. These settings are there if you need them.

## Environment variables

| Variable | Default | What it does |
|---|---|---|
| `MUNSHIJI_DATA_DIR` | Your system's data folder | Where the database and backups live. Created if missing |
| `MUNSHIJI_ADDR` | `127.0.0.1:7070` | The address to listen on. Read [Security](../security/#if-you-open-it-to-your-network) before you change the host |
| `MUNSHIJI_NO_BROWSER` | not set | Set to `1` to stop Munshiji from opening the browser |

The default data folders are listed under
[Where your data lives](../../getting-started/install/#where-your-data-lives).

## Commands

| Command | What it does |
|---|---|
| `munshiji` | Starts the app. `munshiji serve` does the same |
| `munshiji demo` | Starts a separate copy with sample data on port 7071. It resets at every start |
| `munshiji reset-password <login>` | Sets a new password and signs that login out everywhere |
| `munshiji version` | Shows the version |

## Move the data folder

The owner can move it in **Settings > Backup & data > Data folder**. If `MUNSHIJI_DATA_DIR` is set,
change it there instead.

{{< callout type="warning" >}}
Do not put the data folder in iCloud, Dropbox, Google Drive or OneDrive. Syncing can corrupt a live
database. Putting the **backup** folder there is fine.
{{< /callout >}}

## Your own account kinds

If the built-in kinds do not cover something you own or owe, the owner can add one in
**Settings > Account kinds**. Choose whether it is an asset or a liability, and its class: cash,
investment, loan or receivable. The class decides how it counts in the
[monthly figures](../how-the-numbers-work/).

Once an account uses the kind, only its name can change.
