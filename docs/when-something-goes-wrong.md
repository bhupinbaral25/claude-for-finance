# When something goes wrong

Do these steps in order. Do not ask for another fix yet.

## 1. Stop

Press ++esc++. Claude stops and keeps the work it has done so far. Do not save the workbook in Excel.

## 2. Report the changes

Type `/change-report`, or paste this:

```text
Stop. Do not fix anything. Compare 02_Working/[Accounts.xlsx] with its latest copy in 03_Versions.
Check every sheet, values and formulas separately. Show a table: sheet, cell, before, after, reason.
Warn me first about formulas that became typed numbers, changed signs, and added or removed rows, columns or sheets.
```

## 3. Restore

Close the workbook in Excel. Then paste this:

```text
Save the current [Accounts.xlsx] as a new version with the reason "before restore". Then copy version [2] from 03_Versions into 02_Working under the normal name.
Show me that the restored file is the same as version [2].
```

Open the workbook and check a figure that you remember.

!!! warning "Do not rely on /rewind for Excel"

    It does not reliably undo Excel files that scripts changed. Use the saved version.

## 4. Log it

```text
Add one line to CHANGELOG.md: today's date, the file, what went wrong, which cells, and that version [2] was restored.
```

## 5. Add a rule

```text
This mistake must not happen again: [a total was replaced by a typed number].
Suggest one short rule for CLAUDE.md, or one check for the Skill [change-report]. Show me the wording first. Add it only after my yes.
```

Then try the job again, in smaller steps.

## Find your problem

| What you see | What to do |
|---|---|
| Claude cannot save the workbook | Close it in Excel. Then say "try again". |
| There is no saved version | Look in your backup. In OneDrive, right-click the file and look for **Version history**. |
| Totals show 0 or old numbers | Open the workbook in Excel, let it recalculate and save it. |
| Figures from another client appear | Stop. Do not send anything. Restore, then check that you started Claude Code in the right folder. |
| Claude does not ask before it changes files | Look for **manual mode on** under the message box. Press ++shift+tab++ until you see it. |
| A Skill does not appear after `/` | Type `/reload-skills`. If it is still missing, type `exit` and start again. |
| Claude forgets your rules | Type `/clear`, then ask "What are your rules for this client?" If a rule is missing, add it to CLAUDE.md. |
| Claude guessed a figure | Tell it which cell. Ask it to list every other assumption. Add "write UNCLEAR, do not guess" to the rules. |
| The conversation is long and confused | Ask it to update STATUS.md. Type `/clear`. Then paste [Continue from yesterday](prompts.md#continue-from-yesterday). |
| You have reached a usage limit | Save your work and wait for the time it shows. Type `/usage` to see your limits. |
| A real name or password was shared | Stop. Tell your manager. Change the password. Delete the conversation and follow your firm's rules. |

!!! success "You are ready when"

    You can stop, see what changed and restore a good version in five minutes, without searching the sheet.
