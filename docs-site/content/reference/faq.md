---
title: FAQ and troubleshooting
weight: 4
description: Answers about Munshiji's price, licence, phone use, bank sync, and fixes for common problems.
---

## About Munshiji

### Is it free?

Yes, for personal and other noncommercial use.

### Is it open source?

It is source-available under the
[PolyForm Noncommercial License](https://polyformproject.org/licenses/noncommercial/1.0.0). You can
use, change and share it for noncommercial purposes. Because it restricts commercial use, it is not
"open source" in the usual sense.

### Does it connect to my bank or fetch fund prices?

No. You type the balances. Nothing connects to the internet, so there are no bank passwords to share
and no permissions to give.

### Can I import statements or CSV files?

Not today.

### Is there a phone app?

No. Munshiji runs on a computer. Its pages do fit small screens, but by default only the computer it
runs on can open it.

### Why once a month?

Balances take a few minutes to read off your statements, and spending can be worked out from them.
You give up a breakdown by category; you gain something you will still be doing next year.

### Can my family use it?

Yes. Add a profile for each person, and a login for anyone who should sign in. Every login sees every
profile. There are no joint accounts yet: each account belongs to one profile.

### Can I use it outside India?

The account kinds, fund lists and number format are made for India, and the base currency is INR.
Single accounts can be in another currency.

## Fixing problems

### `munshiji` is not found

On macOS and Linux, add the PATH line that the installer printed, then open a new terminal. On
Windows, open a new PowerShell window.

### The browser did not open

Open <http://127.0.0.1:7070> yourself.

### The port is already in use

Start Munshiji on another port:

{{< tabs >}}
{{< tab name="macOS and Linux" >}}
```sh
MUNSHIJI_ADDR=127.0.0.1:7080 munshiji
```
{{< /tab >}}
{{< tab name="Windows" >}}
```powershell
$env:MUNSHIJI_ADDR = '127.0.0.1:7080'
munshiji
```
{{< /tab >}}
{{< /tabs >}}

### I forgot my password

The owner can reset anyone else's in **Settings > Logins**. For the owner's own password, stop
Munshiji, then run this on the same computer:

```sh
munshiji reset-password your-username
```

### Money out looks wrong

Check these first:

1. Is every bank account's balance from the same day?
2. Is all of the month's income entered?
3. Did you sell an investment, or did an FD mature? See
   [How the numbers work](../how-the-numbers-work/#when-money-out-is-negative).

You can edit any past snapshot, and the figures update.

### Something else

Send it through the [feedback form](https://tally.so/r/laLgpv), no account needed, or open an issue on
[GitHub](https://github.com/schadokar/munshiji/issues). Leave your real balances out of it.
