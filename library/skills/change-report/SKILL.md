---
name: change-report
description: Compares a workbook in 02_Working with its last saved version and reports every changed cell. Use after any Excel change, or when I ask what changed.
---

# Change report

This Skill only reads. Never edit either file.

## Steps
1. Find the workbook in 02_Working. If there is more than one, ask me which.
2. Find its latest copy in 03_Versions. If I name another version, use that one. If there is no copy, stop and tell me.
3. Tell me the two file names you are comparing.
4. Compare every sheet, including hidden sheets. Read each file twice: once for formulas and once for the last calculated values.
5. Check first whether any sheet, row or column was added, removed, renamed or moved. A removed row makes every row below it look changed. Say "row 14 was removed" once. Do not list all the shifted rows as changes.
6. Then compare cell by cell.

## Report
Give me one table:

| Sheet | Cell | Before | After | Reason |
|---|---|---|---|---|

- Show the formula when the cell has one.
- Take the reason from our conversation or CHANGELOG.md. If there is none, write "None given".
- If more than 40 cells changed, show the first 40 and the count for each sheet, and offer to save the full list in 04_Documents.

## Warn me at the top, in this order
1. A formula became a typed number
2. A sheet, row or column was added or removed
3. A number changed sign, such as 5,000 to (5,000)
4. A name, sheet or link that seems to belong to another client
5. A cell shows an error, such as #REF!

If only calculated values changed because an input changed, list them separately as "Follows from the changes above".

## End with
- The number of changes in each sheet
- "Nothing else changed", only if you checked every sheet
- The question: "Approve, or restore the last version?"
