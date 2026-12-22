# Day 6. Review 1, then formulas

Two hours. Back: [Day 5](day-05.md). Next: [Day 7](day-07.md).

## Watch it first

<div class="lesson-motion" data-scene="claude-code-day-06"></div>

## What you do by hand today

You write each formula yourself and copy it down the column.

## Steps with Claude

### Review (40 minutes)

1.  Without notes, create Client-B and its CLAUDE.md.
2.  Bring in a workbook, save a version, change two cells and run the change report.

### Formulas (80 minutes)

1.  Run /save-version.
2.  Type:

    ```text
    Add a sheet called Summary. For each party, show the total from the Ledger sheet with a formula. Do not type any totals.
    ```

3.  Open it in Excel. Change one number in the ledger. The summary should change too.
4.  Type:

    ```text
    Explain the formula in Summary cell B2 in simple words.
    ```

5.  Type:

    ```text
    Add a cell that shows OK if the summary total equals the ledger total, and CHECK if not.
    ```

6.  Create the Skill:

    ```text
    Create a personal Skill called check-formulas. List cells with errors, totals that are typed instead of calculated, formulas that differ from their neighbours, and links to other files. Only report. Do not fix.
    ```

7.  Type over one formula with a number, then run /check-formulas to see if it is found.

## How to check

- [ ] Change one ledger number. The summary changes too.
- [ ] The check cell shows OK, and CHECK when you break it.
- [ ] /check-formulas finds the number you typed over a formula.

## What to save

- The Skill check-formulas.
- The workbook, as a new version.

!!! success "You are ready when"

    You can describe a formula in words and prove it works.
