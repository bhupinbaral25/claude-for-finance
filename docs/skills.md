# Skills

A Skill is a saved method. You type its name and Claude follows your steps. These eight cover the monthly work of most finance teams.

[Download all Skills](downloads/finance-skills.zip){ .md-button .md-button--primary download="finance-skills.zip" }

The download has these eight, ten more from [Skill ideas](skills-agents/skill-ideas.md) and [month-end-team](skills-agents/agents-together.md#the-month-end-team-skill). They contain only written instructions, with no scripts.

## Install them all with one prompt

1.  Click the button above. Leave the zip file in your Downloads folder.
2.  Start Claude Code in a practice folder.
3.  Copy this prompt, paste it and press ++enter++:

    ```text
    --8<-- "prompts/install-skills.txt"
    ```

4.  Read the table that Claude shows you. Say yes only if it looks right.
5.  Type `/skills`. You should see the new names.

!!! note "Where they go on Windows"

    Your personal Skills folder is `C:\Users\[your user name]\.claude\skills`. To open it, press ++windows+r++, type `%USERPROFILE%\.claude` and press ++enter++.

## Which Skill do I need?

| Skill | What it does | Type this |
|---|---|---|
| [bills-to-excel](#bills-to-excel) | Reads bills and photos and makes one checked table. Marks duplicates, wrong totals and anything it cannot read. | `/bills-to-excel` |
| [save-version](#save-version) | Makes a numbered, dated copy in 03_Versions and updates CHANGELOG.md. It never overwrites. It can also restore an old version. | `/save-version` |
| [change-report](#change-report) | Compares every sheet with the last version. Warns you if a formula became a typed number, or if a row, column or sheet was added or removed. | `/change-report` |
| [check-formulas](#check-formulas) | Finds errors, typed totals and odd formulas. It only reports. | `/check-formulas` |
| [print-ready](#print-ready) | Sets up A4 pages, repeated headings, page numbers and page breaks. Makes a PDF preview and lists problem pages. | `/print-ready` |
| [match-lists](#match-lists) | Matches two lists and puts unclear rows on their own sheet for your decision. | `/match-lists` |
| [fill-report](#fill-report) | Fills a copy of your template with formulas linked to the data. | `/fill-report` |
| [client-month](#client-month) | Runs the whole monthly job and stops for your approval after each stage. | `/client-month` |

## Limits you must know

- **/rewind does not reliably undo Excel files that scripts changed.** The saved version is the real undo.
- **CLAUDE.md is guidance, not a lock.** Claude usually follows it, but nothing enforces it.
- **Deny rules do not stop a script that opens files itself.** Keep a backup outside the Firm folder.
- **Close the workbook in Excel before Claude edits it.** Open it again afterwards to recalculate.
- **Do not convert a finished workbook to CSV and back.** You would lose the formulas and print settings.

## The full text of each Skill

To add one by hand, make a folder with the Skill's name in your personal Skills folder. Save the text in it as `SKILL.md`. See [Bringing Skills in](skills-agents/bringing-skills-in.md).

### bills-to-excel

Reads bills and photos and makes one checked table. Marks duplicates, wrong totals and anything it cannot read.

````markdown
--8<-- "skills/bills-to-excel/SKILL.md"
````

### save-version

Makes a numbered, dated copy in 03_Versions and updates CHANGELOG.md. It never overwrites. It can also restore an old version.

````markdown
--8<-- "skills/save-version/SKILL.md"
````

### change-report

Compares every sheet with the last version. Warns you if a formula became a typed number, or if a row, column or sheet was added or removed.

````markdown
--8<-- "skills/change-report/SKILL.md"
````

### check-formulas

Finds errors, typed totals and odd formulas. It only reports.

````markdown
--8<-- "skills/check-formulas/SKILL.md"
````

### print-ready

Sets up A4 pages, repeated headings, page numbers and page breaks. Makes a PDF preview and lists problem pages.

````markdown
--8<-- "skills/print-ready/SKILL.md"
````

### match-lists

Matches two lists and puts unclear rows on their own sheet for your decision.

````markdown
--8<-- "skills/match-lists/SKILL.md"
````

### fill-report

Fills a copy of your template with formulas linked to the data.

````markdown
--8<-- "skills/fill-report/SKILL.md"
````

### client-month

Runs the whole monthly job and stops for your approval after each stage.

````markdown
--8<-- "skills/client-month/SKILL.md"
````

## How to check a new Skill

- [ ] Its name appears when you type `/`.
- [ ] It works on a practice file with no extra explanation.
- [ ] It stops and asks when something is missing.
- [ ] The original files have not changed.

!!! success "You are ready when"

    You can run `/save-version` and `/change-report` on a practice workbook and read the result.
