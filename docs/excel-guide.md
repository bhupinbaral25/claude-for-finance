# Excel guide

How to let Claude change a workbook without losing anything.

## The working method

Copy, change, compare, approve.

1.  **Copy.** Save the current file as `ClientA_Accounts_v03_2026-12-22.xlsx` in 03_Versions.
2.  **Change.** Claude edits only the file in 02_Working.
3.  **Compare.** Claude checks the new file against the copy, cell by cell, for both values and formulas.
4.  **Report.** Claude lists the changes and adds one line to CHANGELOG.md.
5.  **Approve or go back.** You accept the change, or restore the copy.

With the [Skills](skills.md) installed, this is short: type `/save-version`, ask for the change, type `/change-report`, then approve or restore.

## A change report

| Sheet | Cell | Before | After | Reason | Approved |
|---|---|---|---|---|---|
| TB | D14 | 45,000 | 54,000 | Digits swapped, invoice 118 | Yes |
| TB | D22 | blank | 12,500 | Bank charge from statement | Yes |
| BS | F9 | `=SUM(F4:F8)` | 310,000 | None given | No, restore |

The third row is the kind of mistake this catches. A formula was replaced by a typed number. The sheet looks right today and goes wrong next month.

## Edit safely

1.  Close the workbook in Excel. An open file can block Claude from saving.
2.  Save a version.
3.  Ask Claude to describe the sheets first:

    ```text
    Look at @02_Working/[ClientA_Accounts.xlsx]. Tell me the sheets, which cells are typed in and which are formulas. Do not change anything.
    ```

4.  Give the exact sheet, cell, old value and new value.
5.  Read the change report.
6.  Open the workbook in Excel again. Let it recalculate, then save it.

!!! warning "Why you must open it again"

    A file changed by a script can hold formulas whose results have not been worked out yet. Open it in Excel before you trust any total.

## Limits you must know

- **/rewind is not a safe undo for Excel.** It does not track files that only commands or scripts changed, and Excel edits normally happen that way. The saved version is the real undo.
- **CLAUDE.md is guidance, not a lock.** Claude usually follows it, but nothing enforces it.
- **Blocking a folder is not complete protection.** The deny rules in settings.json stop Claude's own file tools. They do not stop a script that opens files itself. Keep a backup outside the Firm folder, on a drive that Claude Code is not using.
- **Close the workbook before Claude edits it.** Open it again afterwards to recalculate.
- **Do not turn a finished workbook into CSV and back.** You would lose the formulas, formats and print settings.

## Formulas in plain words

You do not need to write formulas. Say where the data is, what you want and where to put it.

| Say this | Not this |
|---|---|
| "In BS cell F9, add up F4 to F8 with a formula" | "Fix the total" |
| "In column H, bring the party name from the Parties sheet using the code in column B" | "Link the sheets" |
| "Put the rate in cell F1 and make every row use that cell" | "Apply the rate" |
| "If nothing is found, show CHECK in red" | "Handle errors" |

Then ask Claude to prove it:

```text
Explain the formula in [Summary cell B2] in simple words. Tell me one number I can change in Excel to see that it works.
```

## Which file format to use

| Material | Keep as | Why |
|---|---|---|
| Working papers, statements, models | .xlsx | Keeps formulas, formats and print settings |
| Bank or software exports, long ledgers | .csv | Quick to read and compare, but holds one sheet and no formulas |
| Workflow, checklist, client notes | .md | Plain text that is easy for people and Claude to edit |
| Laws, notices, contracts | Original .pdf plus an .md extract | Claude reads the extract. The PDF remains the proof. |

For each law or notice, write the source, issue date and section numbers at the top of the extract. Compare it with the PDF once before you use it.

## Printing and page breaks

Set up printing once as a Skill, then use it for every client. Claude can set all of these:

- Paper size A4, portrait or landscape
- Print area, so notes and working columns stay out
- Fit to one page wide, with as many pages long as needed
- Page breaks between sections, never in the middle of a total or signature block
- Heading rows repeated on every page
- Footer with client code, sheet name, version and "Page 1 of 3"
- Margins wide enough for binding

Ask for it with the [printing prompt](prompts.md#set-up-printing-and-make-a-pdf-preview) or type `/print-ready`.

## Preview

Check in this order:

1.  Ask Claude for a PDF preview and the page count of each sheet.
2.  Look for cut columns, `####`, blank pages and a heading left alone at the bottom.
3.  Open the workbook in Excel. Choose **View**, then **Page Break Preview**.
4.  Choose **File**, then **Print**, for the last look.
5.  Save the approved PDF in 05_Final yourself.

Correct it in plain words, such as "Page 3 has only a heading. Move it to page 4."

!!! note "Trust the Excel print screen"

    The PDF preview and Excel can break pages in slightly different places. Always use Excel for the final check.

!!! success "You are ready when"

    You can change a workbook, prove what changed, and go back to any old version in two minutes.
