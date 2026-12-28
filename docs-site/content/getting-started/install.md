---
title: Install
weight: 1
---

Munshiji is one small program. It runs on your own computer and opens in your web browser. Nothing
is sent anywhere.

It runs on macOS (Apple silicon and Intel), Windows (64-bit) and Linux (64-bit Intel/AMD and ARM).

## Install with one command

{{< tabs >}}
{{< tab name="macOS and Linux" >}}
Open Terminal and run:

```sh
curl -fsSL https://raw.githubusercontent.com/schadokar/munshiji-releases/main/install.sh | sh
```

Munshiji is installed to `~/.local/bin/munshiji`. If that folder is not on your PATH, the script
prints the line to add to your shell profile. It does not edit your profile for you.
{{< /tab >}}
{{< tab name="Windows" >}}
Open PowerShell and run:

```powershell
irm https://raw.githubusercontent.com/schadokar/munshiji-releases/main/install.ps1 | iex
```

Munshiji is installed to `%LOCALAPPDATA%\Programs\munshiji` and that folder is added to your user
PATH. Open a new PowerShell window afterwards so the PATH change takes effect.
{{< /tab >}}
{{< /tabs >}}

The script downloads the latest release for your computer, checks it against the published SHA-256
checksums, and installs it. It needs no admin rights and does not start the app. You can read it
first: [install.sh](https://github.com/schadokar/munshiji-releases/blob/main/install.sh) and
[install.ps1](https://github.com/schadokar/munshiji-releases/blob/main/install.ps1).

## Start Munshiji

```sh
munshiji
```

Your browser opens at <http://127.0.0.1:7070>. The first time, it asks you to set up your household:
see [First run](../first-run/). To stop Munshiji, press **Ctrl+C** in the terminal window.

{{< callout type="info" >}}
Munshiji listens only on your own computer (`127.0.0.1`). Other devices on your network cannot
reach it.
{{< /callout >}}

## Install a specific version

Set `MUNSHIJI_VERSION` to a release tag:

{{< tabs >}}
{{< tab name="macOS and Linux" >}}
```sh
curl -fsSL https://raw.githubusercontent.com/schadokar/munshiji-releases/main/install.sh | MUNSHIJI_VERSION=v1.0.0 sh
```
{{< /tab >}}
{{< tab name="Windows" >}}
```powershell
$env:MUNSHIJI_VERSION = 'v1.0.0'
irm https://raw.githubusercontent.com/schadokar/munshiji-releases/main/install.ps1 | iex
```
{{< /tab >}}
{{< /tabs >}}

## Upgrade

Run the same install command again. Your data is not touched.

On Windows, close Munshiji first. The script tells you if it is still running.

## Other ways to install

### Docker

You need Docker and the Munshiji source code.

```sh
git clone https://github.com/schadokar/munshiji.git
cd munshiji
make up      # builds the image and starts it on http://127.0.0.1:7070
make down    # stops it
```

The container keeps its data in `~/munshiji-data` on your computer. Set `MUNSHIJI_HOST_DATA` to use
another folder. The container does not open a browser; open <http://127.0.0.1:7070> yourself.

### Download by hand

Download the archive for your system from the
[Releases page](https://github.com/schadokar/munshiji-releases/releases), check it against `checksums.txt`,
unpack it and run `./munshiji` (`munshiji.exe` on Windows).

### Build from source

You need Go 1.27 or newer. No C compiler is needed.

```sh
git clone https://github.com/schadokar/munshiji.git
cd munshiji
make build
./bin/munshiji
```

## If your computer warns you

Munshiji's programs are not code-signed yet. Installing with the script should not trigger a
warning. If you downloaded the file by hand and macOS Gatekeeper or Windows SmartScreen warns about
it, that is the reason. Check the file against `checksums.txt` before you allow it.

## Where your data lives

| System | Data folder |
|---|---|
| macOS | `~/Library/Application Support/munshiji` |
| Linux | `~/.config/munshiji` |
| Windows | `%AppData%\munshiji` |
| Docker | `~/munshiji-data` on your computer |

The folder holds your database (`munshiji.db`) and your backups. To use another folder, set
`MUNSHIJI_DATA_DIR` before you start Munshiji.

## Uninstall

Delete the program:

- macOS and Linux: `~/.local/bin/munshiji`
- Windows: the `%LOCALAPPDATA%\Programs\munshiji` folder, and its entry in your user PATH

Your data folder stays where it is. Delete it only if you want all your data and backups gone.
