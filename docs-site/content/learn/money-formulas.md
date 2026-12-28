---
title: Money formulas
weight: 3
---

A few formulas answer most money questions.

## How long to double your money: the rule of 72

> Years to double ≈ 72 ÷ yearly return (%)

<figure class="mj-fig">
<svg viewBox="0 0 400 134" role="img" aria-label="Money doubles in 12 years at 6 percent, 9 years at 8 percent and 6 years at 12 percent">
<text x="2" y="27">6% a year</text><rect class="tint" x="84" y="6" width="240" height="32" rx="6"/><text class="b" x="334" y="27">12 years</text>
<text x="2" y="71">8% a year</text><rect class="mid" x="84" y="50" width="180" height="32" rx="6"/><text class="b" x="274" y="71">9 years</text>
<text x="2" y="115">12% a year</text><rect class="fill" x="84" y="94" width="120" height="32" rx="6"/><text class="b" x="214" y="115">6 years</text>
</svg>
</figure>

It works against you too. Unpaid card debt at 36% a year doubles in about **2 years**.

It is an estimate, and closest for rates between about 5% and 12%.

## What an investment grows to

> Future value = amount × (1 + yearly return) ^ years

**Example:** 100,000 at 8% for 9 years = 100,000 × 1.08⁹ ≈ **199,900**. The rule of 72 said it would double, and it did.

## Real return: what is left after rising prices

> Real return ≈ return − inflation

**Example:** a deposit pays 6% and prices rise 5%. You are only about **1%** better off.

## Savings rate

> Savings rate = saved ÷ income × 100

**Example:** 10,000 saved from 50,000 = **20%**.

## Monthly loan payment (EMI)

EMI means equated monthly instalment: the same payment every month until the loan ends.

> EMI = P × r × (1 + r)ⁿ ÷ ((1 + r)ⁿ − 1)

P is the loan amount, r is the yearly rate ÷ 12, and n is the number of months.

**Example:** 500,000 at 9% for 5 years. r = 0.0075, n = 60.

| Result | Amount |
|---|---|
| Monthly payment | 10,379 |
| Total paid | 622,751 |
| **Interest** | **122,751** |

In a spreadsheet: `=PMT(9%/12, 60, -500000)`

## Net worth

> Net worth = what you own − what you owe

If you follow only one number over the years, follow this one.
