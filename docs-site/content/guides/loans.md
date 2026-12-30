---
title: Loans
weight: 6
description: Track a home, car, personal or education loan in Munshiji - outstanding, payoff month and interest left.
---

The **Loans** page shows how much is left, when each loan ends at the current pace, and how much
interest is still to come.

{{< shot "loans" "The Loans page: outstanding, payoff projection and rate history" >}}

| Figure | What it means |
|---|---|
| Outstanding | Principal left, from your latest snapshot |
| Projected payoff | The month of the last EMI at the current rate and EMI |
| Interest left | What you will still pay in interest if nothing changes |
| Schedule variance | How far ahead of or behind the original schedule you are |

**EMIs by check-in** splits each payment into interest and principal. The split comes from your bank's
outstanding figure, not a formula. See
[Loan interest](../../reference/how-the-numbers-work/#loan-interest).

## When the rate changes

Choose **Change rate**, and enter the new rate and the date it starts. Older rates stay in the
history. If your bank also changed the EMI, update it with **Edit terms**.

## When you prepay

In that month's snapshot, add the prepayment as another entry under the loan in **Contributions**, and
type the new outstanding under **Liabilities**. The payoff month moves closer.

{{< demo "loans/" >}}
