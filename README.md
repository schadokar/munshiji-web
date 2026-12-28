<p align="center">
  <img src="public/munshiji-hero.webp" alt="Munshiji, a traditional Indian scribe writing in a ledger" width="240">
</p>

<h1 align="center">Munshiji</h1>

<p align="center"><strong>Your Personal Finance Ledger-Keeper</strong><br>
<a href="https://getmunshiji.in">getmunshiji.in</a></p>

Munshiji is a local-first money app for Indian households. Type your account balances once a month, and it works out your net worth, spending and savings. It runs on your own computer, and your data stays with you.

**[Try the live demo](https://getmunshiji.in/demo/)** · **[Install](https://getmunshiji.in/docs/getting-started/install/)** · **[Read the docs](https://getmunshiji.in/docs/)**

This repository holds the website: the landing page, the docs and the live demo. The app itself is at [schadokar/munshiji](https://github.com/schadokar/munshiji).

## What Munshiji does

- **Monthly snapshot:** one form, once a month, prefilled from last month. No daily expense logging.
- **Dashboard:** net worth, savings rate, where the money went, asset mix and goals on one page.
- **Investments:** mutual funds, stocks, FDs, RDs, PPF, EPF, NPS and gold, with what you put in and the gain.
- **Loans:** rate, EMI, projected payoff and interest left. Money you have lent to others, too.
- **Goals:** set a target and fund it with a share of real accounts.
- **Household:** a profile for each family member, plus one combined view.
- **Reports and insights:** monthly money in and out, emergency cover, EMI to income, savings rate and debt to assets.
- **Your data:** daily automatic backups, restore and export. Nothing is sent anywhere.

## Documentation

| Read this | For |
|---|---|
| [Install](https://getmunshiji.in/docs/getting-started/install/) | macOS, Linux, Windows and Docker; upgrade and uninstall |
| [First run](https://getmunshiji.in/docs/getting-started/first-run/) | Set up the household and take the first snapshot |
| [Monthly snapshot](https://getmunshiji.in/docs/guides/check-in/) | The form that drives everything |
| [Guides](https://getmunshiji.in/docs/guides/) | Accounts, SIPs, loans, goals, reports and backups |
| [How the numbers work](https://getmunshiji.in/docs/reference/how-the-numbers-work/) | How each figure is calculated |
| [Security](https://getmunshiji.in/docs/reference/security/) | How your data is protected |
| [FAQ](https://getmunshiji.in/docs/reference/faq/) | Common questions and problems |

## Working on this site

| Page | Files | How to change it |
|---|---|---|
| `/` | `index.html`, `style.css`, `script.js`, `public/` | Edit directly |
| `/docs/` | `docs-site/content/` | Edit the Markdown files |
| `/demo/` | `demo/` | Generated: run `make demo-export` in the app repository, then copy `build/docs/demo/` here. Edits made by hand are lost at the next export. |

**Preview the landing page and demo.** From the repository root, then open <http://localhost:8000>:

```sh
python3 -m http.server
```

**Preview the docs.** Needs [Hugo](https://gohugo.io/installation/) and Go. Then open <http://localhost:1313/docs/>:

```sh
hugo server --source docs-site
```

**Publish.** Every push to `main` builds all three and deploys them to [getmunshiji.in](https://getmunshiji.in).

## Licence

Munshiji is source-available under the [PolyForm Noncommercial License 1.0.0](https://polyformproject.org/licenses/noncommercial/1.0.0). You can use, change and share it for any noncommercial purpose, including running your own household's money. Commercial use needs a separate licence from the author.

Copyright 2026 Shubham Chadokar (https://getmunshiji.in)
