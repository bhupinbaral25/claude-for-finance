---
name: expense-claims
description: Checks staff expense claims against receipts and the expense policy, and lists what to ask about. Use when I ask to review expense claims.
---

# Expense claims

## Ask me first
1. Where are the claim form, the receipts and the expense policy?
2. Which period is covered?

## Steps
1. Read the policy file. Use only this file for limits. If a limit is not in it, write "Not in the policy".
2. Read every receipt. Write UNCLEAR for anything you cannot read.
3. Make one row for each claim line: claim line, staff code, date, type, amount claimed, receipt file, amount on receipt, policy limit with page, result, question.
4. Set the result to one of these:
   - Agrees
   - No receipt
   - Amount differs
   - Over the limit
   - Outside the period
   - Possible repeat claim
   - UNCLEAR
5. Save 02_Working/Expenses_[period].xlsx with a Summary sheet that uses formulas.

## End with
- Total claimed, total that agrees and total with questions
- One polite question for each line that does not agree

## Never
- Never approve or reject a claim. I decide.
- Use staff codes, not names.
