---
name: check-formulas
description: Finds formula problems in a workbook and reports them without fixing anything. Use when I ask to check formulas or before a workbook is final.
---

# Check formulas

This Skill only reports. Never fix, save or edit the workbook.

## Steps
1. If I did not name the workbook, list the files in 02_Working and ask.
2. Read every sheet, including hidden ones. Read the formulas and also the last calculated values.
3. Look for these problems:
   - Cells that show an error, such as #REF!, #DIV/0!, #N/A, #NAME? or #VALUE!
   - Totals that are typed instead of calculated. Look at rows and columns named Total, Subtotal, Balance or Net, and at a number that equals the sum of the cells above it.
   - A formula that is different from its neighbours in the same row or column
   - A sum that misses the first or last row of its list
   - Links to other workbooks
   - Numbers stored as text
   - A formula that has no calculated value yet. Tell me to open the file in Excel and save it.
4. Do not report the same cause twice.

## Report

| Sheet | Cell | Problem | What is there now | What I would expect | Serious? |
|---|---|---|---|---|---|

- Put serious problems first. A problem is serious if it changes a total.
- If a cell may be correct, say "Please check" and give the reason.
- End with the number of formulas checked in each sheet.
- If you find nothing, say what you checked.
