---
name: match-lists
description: Matches two lists, such as a bank statement and a cash book, and puts every row into Matched, Only in file 1, Only in file 2 or Needs my decision. Use when I ask to match, tick or reconcile two files.
---

# Match two lists

## Ask me first
1. Which are the two files?
2. How many days may the dates differ? Suggest 3.
3. Are money in and money out shown in opposite ways in the two files? Explain what you see and let me confirm.

## Steps
1. Open both files. Show me the columns, row count and total of each. Do not match yet.
2. Give every row in each file a row ID from its original row number.
3. Match in this order:
   - Same amount, date within the limit, same reference
   - Same amount, date within the limit, one possible partner only
4. If two or more rows could match, do not choose. Put all of them in Needs my decision.
5. If the reference agrees but the amount or date does not, put both rows in Needs my decision.
6. Show me the result for the first 20 rows. Wait for my yes.
7. Then do all the rows.

## Output
Save 02_Working/Match_[month].xlsx. If the name exists, ask me first. Use these sheets:
- Matched: both rows side by side, with the reason they match
- Only in file 1
- Only in file 2
- Needs my decision: the possible partners together, a reason, and an empty column called My decision
- Proof: counts and totals with formulas

## Prove it
- Every row of file 1 appears exactly once in the workbook. The same for file 2.
- The row counts and totals of the sheets agree with the two source files.
- Show me this proof as a small table. If it does not agree, say so and stop.

## Never
- Never change an amount or date to make a match.
- Never edit the source files.
