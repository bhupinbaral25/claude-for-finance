---
name: save-version
description: Saves a numbered, dated copy of a workbook in 03_Versions and adds a line to CHANGELOG.md. Use before any change to an Excel file, or when I ask to save or restore a version.
---

# Save a version

## Steps
1. If I did not name the workbook, list the files in 02_Working and ask which one.
2. If the reason is not already clear from our conversation, ask me for it in one line.
3. If a file starting with ~$ and the workbook name is in 02_Working, the workbook is open in Excel. Ask me to save and close it, then wait.
4. Look in 03_Versions for copies of this workbook. The next number is the highest number plus one. Start at v01.
5. Copy the file to 03_Versions with this name:
   [workbook name]_v[two digit number]_[year-month-day].xlsx
   Example: ClientA_Accounts_v03_2026-12-22.xlsx
6. If that name already exists, stop and tell me. Never overwrite a version.
7. Compare the size of the copy with the original. They must be the same.
8. Add one line to the end of CHANGELOG.md:
   version, date, file, what changed, reason, checked by.
   Write "not checked yet" for checked by, unless I have already approved.
9. Tell me the name of the new copy in one line.

## To restore an old version
1. Show me the list of versions with their dates and reasons. Ask which one I want.
2. First save the current workbook as a new version, using the steps above.
3. Copy the version I chose into 02_Working under the normal workbook name.
4. Add a line to CHANGELOG.md that says which version was restored and why.

## Never
- Never delete, rename or edit anything in 03_Versions.
