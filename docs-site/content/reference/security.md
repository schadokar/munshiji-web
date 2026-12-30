---
title: Security
weight: 2
description: How Munshiji protects your financial data, what it does not cover, and how to check the no-network claim yourself.
---

Munshiji runs on your own computer and makes no network requests. There is no Munshiji server, no
online account and no analytics in the app. This page says how that works, and what it does not
protect you from.

## Nothing leaves your computer

- Munshiji listens only on `127.0.0.1` unless you change it. Other devices on your network cannot reach it.
- Every script, font, style and fund list is inside the program. It works with the internet off.
- A browser policy (Content Security Policy) blocks the pages from loading scripts from anywhere else.

**Check it yourself:** turn off your Wi-Fi and use the app, or open your browser's developer tools
and watch the Network tab. Every request goes to `127.0.0.1`.

The website you are reading is separate. It counts visits with GoatCounter, without cookies.

## Logins

| Topic | How it works |
|---|---|
| Passwords | 8 to 128 characters, stored only as an argon2id hash |
| Sign-up | None. The owner creates each login |
| Sessions | End after 7 days without use. Only a hash of the session token is stored |
| Failed sign-ins | 5 in a minute block that username until the minute has passed |
| Changing a password | Signs that login out of its other sessions |

Every login sees every profile. Only the owner can manage logins, account kinds, and backup and
restore. See [Profiles and logins](../../getting-started/profiles-and-logins/).

## What is not protected

{{< callout type="warning" >}}
The database and the backup files are **not encrypted**. The login protects the app, not the files.
Anyone who can open your files can read them.
{{< /callout >}}

- Turn on your computer's disk encryption: FileVault on macOS, BitLocker on Windows, LUKS on Linux.
- If you keep backups in a cloud folder, the cloud provider holds a readable copy.
- Anyone who can use your computer account can reset the owner password from the terminal.
- Programs are not code-signed yet. The install script checks each download against the published
  SHA-256 checksums.

## If you open it to your network

Setting `MUNSHIJI_ADDR` to another address lets other devices reach Munshiji. It does not provide
HTTPS itself, so passwords and balances would cross your network unencrypted. Put it behind a reverse
proxy that adds HTTPS.
