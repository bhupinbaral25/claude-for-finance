# Prompt library

Find the job, click the copy button, paste it into Claude Code and change the parts in [square brackets].

These prompts are written for Claude Code, started inside one client's folder. In the Claude app, attach the files first and leave out the folder names.

!!! tip "Three habits that save time"

    1. Close the workbook in Excel before Claude edits it.
    2. Start with "Do not change anything" when a file is new to you.
    3. Save a version before each change.

## Bills and lists

### Bills or photos to Excel

```text
Read every bill in 01_Original/[2083-09]/Bills and make one Excel table.
Columns: file name, page, date, bill number, supplier, amount before tax, tax, total, status, note.
Dates are [BS], in the order [day, month, year]. Keep the bill number as text.
Copy what each bill shows. Write UNCLEAR if you cannot read something. Do not guess.
Mark DUPLICATE if the same supplier and bill number appears more than once. Keep every row.
Mark CHECK TOTAL if amount plus tax does not equal the total.
Colour every row that needs me in yellow. Add a Summary sheet with formulas for counts and totals.
Save it as 02_Working/Bills_[2083-09].xlsx. If the name exists, ask me first.
Tell me the number of files before you start, and list the rows I must decide at the end.
```

### Combine monthly Excel or CSV files

```text
Combine these files into one workbook: [Jan.xlsx, Feb.xlsx, Mar.xlsx] in 01_Original.
First show me the columns, row count and total of each file. If the headings differ, ask me how to match them.
Leave out repeated headings, blank rows and subtotals, and tell me which rows you left out.
Add two columns: Source file and Source row.
Save it as 02_Working/Combined_[period].xlsx. Do not edit the original files.
At the end, prove that the row count and total of the combined list agree with the files.
```

### Clean a messy sheet

```text
Look at @02_Working/[file.xlsx], sheet [name]. Do not change anything yet.
List the cells with mixed dates, numbers stored as text, extra spaces, blank rows, repeated rows, repeated headings and different spellings of the same name.
Ask me which ones to fix, and how to read dates such as 03/04.
Then save a version in 03_Versions and fix only what I approve.
Show me the row count and totals before and after, and list every changed cell.
```

### Match two lists

```text
Match these two files: [bank.xlsx] is file 1 and [cashbook.xlsx] is file 2.
First tell me the columns, row count and total of each. Do not match yet.
My rules: match by amount first. Dates may differ by up to [3] days. Then compare the reference number.
[Money out in file 1 equals payment in file 2.]
If two rows could match, do not choose. Put them in the list that needs my decision.
Test the rules on the first 20 rows and show me. After my yes, do all the rows.
Save 02_Working/Match_[2083-09].xlsx with four sheets: Matched, Only in file 1, Only in file 2, Needs my decision. Add a reason column.
Prove that every row from both files appears exactly once. Show the counts and totals.
```

## Reports and formulas

### Fill a report template from data

```text
Fill a copy of [04_Documents/template.xlsx] with the data in [01_Original/2083-09/Other/data.xlsx].
First study the template [and the finished old report: file name]. Show me a Mapping table: template line, source account, notes. List the lines you are unsure about and wait.
After my answers, save a copy as 02_Working/Report_[2083-09].xlsx. Put the data on a sheet called Data.
Use formulas linked to the Data sheet. Do not type calculated numbers. Keep the fonts, layout and headings.
At the end, list accounts that are not used, template lines that are empty, and whether the totals agree.
```

### Change exact cells in a workbook

```text
Save a version of @02_Working/[Accounts.xlsx] in 03_Versions first.
Then in sheet [TB], change [D14] from [45,000] to [54,000]. Add [12,500] in [D22].
If the old value is not what I wrote, stop and tell me.
Do not touch any other cell.
Then show me each changed cell with the old value, the new value and any total that moved because of it.
```

### Add a formula using plain words

```text
Save a version of @02_Working/[Accounts.xlsx] in 03_Versions first.
In sheet [Summary], column [B], show [the total for each party from the Ledger sheet] with a formula. Do not type any totals.
If nothing is found, show CHECK.
Add one cell that shows OK if the summary total equals the ledger total, and CHECK if not.
Explain the formula in simple words and tell me how to test it.
```

### Check the formulas

```text
Check every formula in @02_Working/[Accounts.xlsx]. Only report. Do not fix or save anything.
List cells with errors, totals that are typed instead of calculated, formulas that differ from their neighbours, sums that miss a row, and links to other files.
Put the problems that change a total first.
```

## Versions

### Save a version

```text
Copy 02_Working/[Accounts.xlsx] to 03_Versions. Add the next version number and today's date to the name. Never overwrite an old version.
Add a line to CHANGELOG.md: version, date, file, what changed, reason, checked by.
The reason is: [before adding the March entries].
```

### Report changes

```text
Compare 02_Working/[Accounts.xlsx] with its latest copy in 03_Versions. Do not edit either file.
Check every sheet, and check values and formulas separately.
Show a table: sheet, cell, before, after, reason.
Warn me first if a formula became a typed number, or if a sheet, row or column was added or removed.
```

### Restore a version

```text
Show me the versions of [Accounts.xlsx] in 03_Versions with their dates and reasons.
I want to restore version [2]. First save the current file as a new version. Then copy version [2] into 02_Working under the normal name.
Add a line to CHANGELOG.md. Then show me that the restored file is the same as version [2].
```

## Printing

### Set up printing and make a PDF preview

```text
Save a version of @02_Working/[Accounts.xlsx] first.
Set up the sheet [Ledger] for printing: A4 [portrait], one page wide, as many pages long as needed.
Repeat the heading row on every page. Leave out columns [J to M]. Put the page number and total pages at the bottom.
Add a page break before each new [party], but do not leave a page with fewer than five rows.
Widen any column that cuts off a date or number. Do not change any figure.
Make a PDF preview with LibreOffice and save it in 02_Working. Look at each page for cut columns, #### and blank pages.
Tell me the page count and list the problem pages.
```

## Documents

### Turn a law or contract PDF into an .md file

```text
Read @04_Documents/[file name.pdf]. Make a text version ending in .md, with headings, section numbers and page numbers.
Put the document name, issue date and number of pages at the top.
Do not shorten or reword it. Write UNCLEAR with the page number where you cannot read it.
At the end, check that no page or section number is missing, and show me three sections to compare with the PDF.
```

### Ask a document a question

```text
Answer only from @04_Documents/[file name]. Do not use general knowledge.
Question: [Is there a charge for late payment?]
Give me the answer in one sentence, then the exact words, the section and the page number.
Mention any exception elsewhere in the document. If the answer is not there, say so.
```

### Draft an email

```text
Draft an email to [the client]. Do not send it.
Points: [Three bills are missing: numbers 114, 118 and 121. We need them by Friday.]
Tone: [polite but firm]. Fewer than [120] words. Use simple words.
Leave [name] where the real name goes. Do not add facts that I did not give you.
```

### Write meeting minutes

```text
Turn these notes into minutes: [paste the notes, or give the file name]
Start with the date, purpose and people present, by role. Then the decisions, one line each. Then a table: action, who, by when.
Write TO CONFIRM where the notes do not say. Keep suggestions separate from decisions.
Show me the draft before you save it as a Word file.
```

### Fill a working paper

```text
Fill a copy of my blank format @04_Documents/[working paper.xlsx] from @02_Working/[Accounts.xlsx].
Give the file, sheet and cell for each figure. Write TO CONFIRM where I must decide.
Do not write a conclusion. Leave it empty for me.
Save it in 02_Working with a new name and list every TO CONFIRM.
```

### Turn a sheet into a one-page report

```text
My reader is [the finance head]. They have two minutes.
Use @02_Working/[Report.xlsx], sheet [Summary]. Suggest five points that matter most and show the cells behind each one. I will choose three.
Then make a one-page report with my three points, one chart and one small table. Say what changed. Do not invent reasons.
Save it as Word and PDF in 02_Working. At the end, list every figure with the cell it came from.
```

## Start, continue and stop

### Start a new month

```text
We are starting a new month: [2083-10]. Read CLAUDE.md, STATUS.md, CHANGELOG.md and 04_Documents/workflow.md.
Create 01_Original/[2083-10] with Bills, Bank and Other if they are missing. Do not change last month's files.
Tell me what I must put in each folder, which questions are still open from last month, and the stages for this month.
Then stop and wait for me.
```

### Continue from yesterday

```text
Read CLAUDE.md, STATUS.md and CHANGELOG.md. Tell me what was done last, what is pending, the open questions and the next step.
Tell me if any file is newer than STATUS.md. Do not change anything until I say continue.
```

### End today's work

```text
I am done for today. Update STATUS.md with done, pending, questions and next step.
Check that CHANGELOG.md has a line for each file we changed today.
Then tell me in five lines where we stopped.
```

## Work on a website

These prompts are for [Claude in Chrome](chrome/index.md). Paste them into the side panel.

### Website job blueprint

You can also [fill it in with a form](chrome/blueprint.md#fill-in-the-form).

```text
--8<-- "prompts/chrome-blueprint.txt"
```

### Small website job

```text
--8<-- "prompts/chrome-short.txt"
```

See also the [eight ready examples](chrome/examples.md).

## Save the method

### Turn the finished job into a Skill

```text
Turn the job we just finished into a personal Skill called [bills-to-excel].
Include the steps, my corrections, the rules, the checks and when to stop and ask me.
Leave out all client names, amounts and file names of this month.
Show me the full text first. After my yes, save it in ~/.claude/skills/[bills-to-excel]/SKILL.md. Do not overwrite an existing Skill.
Then tell me how to test it on new files.
```

For a guided version, use the [Skill builder](skills-agents/pattern-to-skill.md#skill-builder-prompt).
