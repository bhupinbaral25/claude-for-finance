# Skill ideas

32 jobs that finance teams repeat. Underlined names have a finished Skill on this site. For the others, use the [Skill builder](pattern-to-skill.md#skill-builder-prompt) and give it the line from the table.

**Easy:** try it this week. **Medium:** do the job once by hand with Claude first. **Advanced:** build it after the smaller Skills work.

## Bills, receipts and claims

| Job | Skill | Files in | Result out | You check | Level |
|---|---|---|---|---|---|
| Enter purchase bills | [bills-to-excel](../skills.md#bills-to-excel) | PDF bills, photos | Checked bill table | Yellow rows, total | Easy |
| Check staff expense claims | [expense-claims](#expense-claims) | Claim form, receipts, policy | Claims with questions | Limits, missing receipts | Medium |
| Find bills entered twice | duplicate-bills | Bill tables of several months | List of likely repeats | Each pair, by eye | Easy |
| Sort bills by expense type | sort-expenses | Bill table, account list | Suggested account for each bill | Unusual items | Medium |

## Matching and comparing

| Job | Skill | Files in | Result out | You check | Level |
|---|---|---|---|---|---|
| Match bank and cash book | [match-lists](../skills.md#match-lists) | Bank file, cash book | Four lists and a proof | Needs my decision | Medium |
| Match supplier statement and ledger | [match-lists](../skills.md#match-lists) | Statement, ledger | Differences with reasons | Timing or mistake | Medium |
| Compare two price or party lists | compare-lists | Old list, new list | Added, removed, changed | Changed prices | Easy |

## Excel

| Job | Skill | Files in | Result out | You check | Level |
|---|---|---|---|---|---|
| Clean a messy export | [clean-sheet](#clean-sheet) | Excel or CSV export | Clean sheet and a log | Dates, totals | Easy |
| Join monthly files | [combine-months](#combine-months) | Monthly files | One workbook with proof | Counts and totals | Easy |
| Save and restore versions | [save-version](../skills.md#save-version) | Workbook | Numbered copy | Name and date | Easy |
| Report changes | [change-report](../skills.md#change-report) | Workbook, last version | Table of changes | Lost formulas | Medium |
| Check formulas | [check-formulas](../skills.md#check-formulas) | Workbook | List of problems | Serious ones first | Medium |
| Prepare for print | [print-ready](../skills.md#print-ready) | Workbook | Page setup, PDF preview | Excel print screen | Medium |

## Reports and month end

| Job | Skill | Files in | Result out | You check | Level |
|---|---|---|---|---|---|
| Fill a report template | [fill-report](../skills.md#fill-report) | Template, data | Filled report | Empty lines, five figures | Medium |
| One-page report for a director | [one-page-report](#one-page-report) | Finished sheet | One page, chart, table | Every figure | Medium |
| Explain changes since last month | month-changes | Two monthly reports | Lines that moved, reasons left blank | Your reasons | Medium |
| Build the month-end pack | month-end-pack | Report, schedules, PDFs | One ordered pack with an index | Page order, versions | Advanced |
| Run the whole month | [client-month](../skills.md#client-month) | All files of the month | Finished drafts | Each stage | Advanced |

## Working papers and queries

| Job | Skill | Files in | Result out | You check | Level |
|---|---|---|---|---|---|
| Fill a working paper | working-paper | Blank format, workbook | Paper with cell references | TO CONFIRM points | Medium |
| Make a checklist for a job | job-checklist | Workflow, last checklist | Checklist for this month | Missing steps | Easy |
| Collect client queries | [client-queries](#client-queries) | UNCLEAR rows, STATUS.md | Numbered list, email draft | Tone, repeats | Easy |

## Emails, minutes and follow-ups

| Job | Skill | Files in | Result out | You check | Level |
|---|---|---|---|---|---|
| Write in my style | my-drafts | Rough points | Email or letter draft | Facts, names | Easy |
| Write minutes | [meeting-minutes](#meeting-minutes) | Notes | Minutes and action table | Who and by when | Easy |
| Follow up late documents | follow-ups | Request list, dates | Reminder drafts | What has arrived | Easy |

## Laws, contracts and notices

| Job | Skill | Files in | Result out | You check | Level |
|---|---|---|---|---|---|
| Make a text copy of a law | [law-to-md](#law-to-md) | PDF | .md file with pages | Three sections | Medium |
| Ask a document | [ask-document](#ask-document) | PDF or .md file | Answer, exact words, page | The page itself | Easy |
| Compare two versions of a contract | compare-contracts | Old and new contract | Old words, new words, page | Every change to money or dates | Medium |
| List dates and duties in a contract | contract-dates | Contract | Table of dates and duties | Notice periods | Medium |

## VC work

| Job | Skill | Files in | Result out | You check | Level |
|---|---|---|---|---|---|
| Summarise a pitch deck | [pitch-summary](#pitch-summary) | Pitch deck | One page with page numbers | Actual or forecast | Medium |
| Index a data room | [data-room-index](#data-room-index) | Data room folder | Index and missing list | Files that did not open | Medium |
| Update on portfolio companies | portfolio-update | Company reports | One table, one line each | Periods and currencies | Medium |
| Draft an investment memo | memo-draft | Summary, index, notes | Draft memo with sources | Every claim, your view | Advanced |

## Ask Claude to build one

```text
Build a Skill from this idea: [job, Skill name, files in, result out, what I check].
Interview me first, one question at a time. Show me the draft. Create it only after my yes, then test it with a normal file, a messy file and a file with something missing.
```

## Ten finished Skills

They are part of [finance-skills.zip](../downloads/finance-skills.zip). Install them with [one prompt](../skills.md#install-them-all-with-one-prompt).

### clean-sheet

Lists the problems first. Fixes only what you approve.

````markdown
--8<-- "skills/clean-sheet/SKILL.md"
````

### combine-months

Joins monthly files and proves that no row was lost.

````markdown
--8<-- "skills/combine-months/SKILL.md"
````

### expense-claims

Checks each claim against its receipt and the policy.

````markdown
--8<-- "skills/expense-claims/SKILL.md"
````

### ask-document

Answers only from your document, with the exact words and page.

````markdown
--8<-- "skills/ask-document/SKILL.md"
````

### law-to-md

Makes a text copy of a PDF without rewording it.

````markdown
--8<-- "skills/law-to-md/SKILL.md"
````

### client-queries

Collects open questions and drafts one polite email.

````markdown
--8<-- "skills/client-queries/SKILL.md"
````

### meeting-minutes

Turns notes into decisions and an action table.

````markdown
--8<-- "skills/meeting-minutes/SKILL.md"
````

### one-page-report

Three points, one chart and one small table.

````markdown
--8<-- "skills/one-page-report/SKILL.md"
````

### pitch-summary

One page about a startup, with a page number for each claim.

````markdown
--8<-- "skills/pitch-summary/SKILL.md"
````

### data-room-index

Lists every file and shows what is missing.

````markdown
--8<-- "skills/data-room-index/SKILL.md"
````

## Download one Skill

Use these zip files to upload a single Skill to the Claude app. See [Bringing Skills in](bringing-skills-in.md#move-a-skill-from-the-claude-app-to-claude-code).

- [ask-document](../downloads/skill-ask-document.zip)
- [bills-to-excel](../downloads/skill-bills-to-excel.zip)
- [change-report](../downloads/skill-change-report.zip)
- [check-formulas](../downloads/skill-check-formulas.zip)
- [clean-sheet](../downloads/skill-clean-sheet.zip)
- [client-queries](../downloads/skill-client-queries.zip)
- [combine-months](../downloads/skill-combine-months.zip)
- [data-room-index](../downloads/skill-data-room-index.zip)
- [expense-claims](../downloads/skill-expense-claims.zip)
- [fill-report](../downloads/skill-fill-report.zip)
- [law-to-md](../downloads/skill-law-to-md.zip)
- [match-lists](../downloads/skill-match-lists.zip)
- [meeting-minutes](../downloads/skill-meeting-minutes.zip)
- [one-page-report](../downloads/skill-one-page-report.zip)
- [pitch-summary](../downloads/skill-pitch-summary.zip)
- [print-ready](../downloads/skill-print-ready.zip)
- [save-version](../downloads/skill-save-version.zip)

!!! success "You are ready when"

    You have chosen three ideas that fit your own week and tested the first one.
