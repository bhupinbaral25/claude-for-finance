---
name: combine-months
description: Combines monthly Excel or CSV files into one workbook and proves that no row was lost. Use when I ask to join, merge or combine files.
---

# Combine monthly files

## Steps
1. List the files and ask me to confirm which ones to combine.
2. For each file show the sheet, columns, row count and total. Point out columns that differ.
3. If the headings differ, show me how you would match them. Wait for my yes.
4. Leave out repeated headings, blank rows and subtotal rows. Tell me which rows you left out.
5. Join the rows. Add two columns: Source file and Source row.
6. Save 02_Working/Combined_[period].xlsx. If the name exists, ask me first.
7. Add a sheet called Proof with the row count and total of each file and of the combined list. Use formulas for the combined list.

## Check
- The counts and totals must agree. If they do not, show me the difference and stop.
- List rows that appear in more than one file. Do not remove them.

## Never
- Never edit the original files.
