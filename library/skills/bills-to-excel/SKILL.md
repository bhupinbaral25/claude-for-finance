---
name: bills-to-excel
description: Turns bills, receipts or invoices (PDF, photo or scan) into one checked Excel table. Use when I ask to enter, read or list bills.
---

# Bills to Excel

## Ask me first
1. Which folder holds the bills? Suggest the newest month in 01_Original.
2. Are the dates BS or AD, and in which order are day, month and year?

## Steps
1. Read CLAUDE.md in this folder and follow it.
2. List every file in the bills folder. Tell me the count. Do not skip any file.
3. Open each bill yourself and read it. Do not rely on the file name.
4. Make one row for each bill with these columns:
   file name, page, date, bill number, supplier, amount before tax, tax, total, status, note.
5. Copy what the bill shows. If you cannot read a value, write UNCLEAR in that cell. Never guess and never calculate a missing value to fill a gap.
6. Keep the bill number as text. Keep the date as it is written on the bill.
7. Set the status column:
   - UNCLEAR if any value could not be read
   - DUPLICATE if the same supplier and bill number appears more than once. Mark every copy, and keep all rows.
   - CHECK TOTAL if amount plus tax does not equal the total
   - OK if none of these apply
   If more than one applies, write all of them.
8. Say why in the note column, in a few plain words.
9. If a file is not a bill or cannot be opened, still add a row with status UNCLEAR and say why.

## Output
- Save 02_Working/Bills_[month].xlsx. If that name exists, do not overwrite it. Ask me, or add the next number.
- Use real numbers for amounts, so Excel can add them.
- Colour every row that is not OK in yellow. Freeze the heading row.
- Add a sheet called Summary with formulas for: number of rows, number of rows for each status, total before tax, tax and total. Add a second total that leaves out repeat copies of duplicates.

## Check before you finish
- The number of files equals the number of different file names in the table.
- Amounts are numbers, not text.
- Tell me the counts, then list every row I must decide, with the file name.

## Never
- Never edit, move or rename the original bills.
- Never remove a duplicate yourself.
