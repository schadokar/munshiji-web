---
title: First run
weight: 2
---

The first time you start Munshiji, you set up your household, add your accounts and take your first
snapshot. It takes about fifteen minutes. Keep your latest bank, card, investment and loan
statements at hand.

A few words that Munshiji uses throughout:

- **Login:** someone who can sign in to Munshiji.
- **Profile:** whose money it is: you, your spouse, a parent. A profile is not a login.
- **Account:** a financial account: a savings account, a credit card, a mutual fund, a loan.
- **Snapshot:** once a month, you type the balance of every account.

{{% steps %}}

### Set up the household

Start Munshiji. Your browser opens on the setup page.

1. Choose the market. India (INR) is the only one for now. It cannot be changed later.
2. Choose a username and password for yourself. You become the **owner**: the only login that can
   add other logins and use backup and restore.

Usernames are lowercase, 3 to 32 characters (letters, digits, `.`, `-`, `_`). Passwords are 8 to
128 characters.

Setup also creates your first profile, named after you. You can rename it in **Settings**.

{{< shot "setup" "The setup page: market, then the owner's username and password" "card" >}}

### Add the other profiles

Add a profile for each person whose money you want to track, in **Settings > Profiles**.

Every login sees every profile. The **Scope** switcher in the top bar chooses what each page shows:
**Household** (everyone combined) or one profile.

To let someone else sign in, add a login for them in **Settings > Logins**. There is no open
sign-up.

{{< shot "settings" "Settings: profiles, logins, and backup and data" >}}

### Add your accounts

Open **Snapshot** and choose **+ Add account**. Each account has a kind, an owner profile, a
currency and an optional tag.

- **Banks, brokerages and mutual funds** can be picked from the built-in list. If yours is not
  there, type the name by hand.
- **Mutual funds and stocks** sit under a **brokerage** account of the same owner, such as Zerodha
  Coin or Groww. Add the brokerage first. The brokerage's own balance is its unused cash.
- **Money lent** is one account per person who owes you ("Lent to Ramesh"). Its balance is what
  they still owe.
- **Loans** (home, car, personal, education) ask for the principal, the yearly interest rate, the
  tenure, the first EMI date and the EMI. Munshiji suggests an EMI, but type the figure on your
  bank's statement: that is the one it keeps.

{{< shot "accounts" "The Snapshot page, grouped by kind, with a brokerage and its mutual funds" >}}

### Take your first snapshot

Choose **Take snapshot**, pick a profile and type each account's balance from your statements:

- For savings accounts and investments, what you have.
- For credit cards and loans, what you owe.
- For a loan, the principal outstanding after the latest EMI, as printed on the loan statement.

This first snapshot is the **baseline**. There is nothing to compare it with yet, so the dashboard
shows your balances and net worth, but no spending.

{{< shot "checkin-new" "The snapshot form: each account's last balance next to the new one" >}}

Repeat for each profile.

### Take a snapshot again next month

Next month, choose **Take snapshot** again. The form is filled in from your last snapshot, so you only
change what moved:

- Update the balances.
- Enter your income, what you put into investments, and the EMI you paid.
- Optionally, list your expenses.

From now on, the dashboard shows where the month's money went: spent, invested, loan principal
repaid and added to cash. While you type, a panel on the right shows the numbers update.

{{< clip "checkin-live" "Typing balances on a snapshot while the Live panel updates" >}}

{{< shot "dashboard" "The dashboard after two snapshots: net worth, income, spending and where the money went" >}}

{{% /steps %}}

You can edit or delete any past snapshot later. Snapshots are per profile and per month.

{{< demo "" >}}

## Next

- [Monthly snapshot](../../guides/check-in/): the form, section by section.
- [How the numbers work](../../reference/how-the-numbers-work/): how spending is worked out from
  your balances.
- [Backup, restore and export](../../guides/backup/): set up automatic backups early.
