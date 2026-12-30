---
title: Backup and restore
weight: 9
description: Back up Munshiji automatically every day, keep a copy off your computer, and restore it on any machine.
---

There is no copy of your data anywhere but your computer, so keep a backup somewhere else too. Only the
owner can use this page: **Settings > Backup & data**.

{{< shot "settings" "Settings > Backup & data" >}}

## Automatic backups

While Munshiji is running, it makes a backup whenever the newest one is more than a day old. It keeps
the last three; change **Keep last** if you want more.

**Keep a copy off your computer:** set **Folder** to one inside iCloud Drive, Dropbox or Google Drive.
Their own app does the upload. Backups are not encrypted, so the provider can read them.

## Back up now

**Download backup** saves one `.zip` with all your data.

## Restore, or move to a new computer

{{< callout type="warning" >}}
Restoring replaces **all** current data.
{{< /callout >}}

1. On a new computer, [install Munshiji](../../getting-started/install/) and set it up first.
2. Open **Settings > Backup & data > Restore** and choose the `.zip`.
3. Type `RESTORE` and confirm.

Munshiji checks the file, saves a copy of the current data, and then swaps in the backup. If anything
fails, your current data stays. Everyone is signed out afterwards, so sign in with a login from the
backup.

A backup made by a newer version of Munshiji is refused. Upgrade first.

{{< demo "settings/backup/" >}}
