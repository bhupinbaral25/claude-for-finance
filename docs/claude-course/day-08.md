# Day 8. Use Claude inside Excel

Two hours. Back: [Day 7](day-07.md). Next: [Day 9](day-09.md).

## Watch it first

<div class="lesson-motion" data-scene="claude-day-08"></div>

## What you do by hand today

You look for broken formulas, mixed dates and text numbers cell by cell.

!!! warning "Work on a copy"

    Claude changes the open workbook directly. Always open a copy.

## Steps with Claude

Install Claude for Excel first, using [the steps on this page](excel-and-folders.md).

1.  Open a copy of a practice workbook, then open the Claude panel.
2.  Type:

    ```text
    Explain what each sheet is for. Do not change anything.
    ```

3.  Type:

    ```text
    Find formula errors, numbers stored as text, blank rows and mixed date formats. List the cells first. Do not fix them yet.
    ```

4.  Read the list, then type:

    ```text
    Fix only the dates and the numbers stored as text.
    ```

5.  Click a few changed cells and check them.
6.  Ask for a formula in plain words:

    ```text
    In column H, show the total for each party from the Ledger sheet. Use a formula, not typed numbers.
    ```

7.  Click one result cell and type:

    ```text
    Explain this formula in simple words.
    ```

8.  Ask for a layout:

    ```text
    Freeze the top row, show negative numbers in brackets, and make the column widths fit.
    ```

9.  If a change is wrong, press Ctrl + Z or go back to your copy.
10.  Type:

    ```text
    List every change you made today, with the sheet and cell.
    ```

## How to check

- [ ] The list of changes shows only what you approved.
- [ ] Totals are the same before and after the clean-up, unless you know why.
- [ ] The result column holds formulas, not typed numbers.

## What to save

- Ask Claude to turn your clean-up steps into a Skill called clean-sheet.
- The clean workbook, under a new version name.
- The clean-up steps as a Skill.

!!! success "You are ready when"

    You can clean a messy sheet without typing a formula yourself.
