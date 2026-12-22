# Day 4. Change numbers in an Excel sheet

Two hours. Back: [Day 3](day-03.md). Next: [Day 5](day-05.md).

## Watch it first

<div class="lesson-motion" data-scene="claude-code-day-04"></div>

## What you do by hand today

You find the cell, type the new number and hope you touched nothing else.

!!! note "Three choices after a plan"

    Claude asks how to go on. Choose **Yes, manually approve edits**, so that you see each change. In a wide window the plan may open at the side. Then press ++enter++ to carry it out.

## Steps with Claude

1.  Close the workbook in Excel. An open file can block Claude from saving.
2.  Make a copy in 03_Versions yourself. Tomorrow a Skill will do this.
3.  Type:

    ```text
    Look at @02_Working/ClientA_Accounts.xlsx. Tell me the sheets, which cells are typed in and which are formulas. Do not change anything.
    ```

4.  Press Shift + Tab until the screen shows plan mode. In this mode Claude explains before it changes anything.
5.  Type the change exactly:

    ```text
    In sheet TB, change D14 from 45,000 to 54,000. Add 12,500 in D22. Do not touch any other cell.
    ```

6.  Read the plan. If it is right, approve it. If not, say what to change.
7.  When it finishes, type:

    ```text
    Show me each changed cell, with the old value and the new value.
    ```

8.  Open the file in Excel and look at those cells and the totals.

### Now use a CSV file

1.  Export a list from your software as CSV and save it in 01_Original.
2.  Type:

    ```text
    Add the rows from this CSV to the Ledger sheet, below the last row. Match the columns by heading. Show me the first five rows before you write anything.
    ```

3.  Approve, then type:

    ```text
    Compare the row count and total in the CSV with what you added.
    ```

## How to check

- [ ] Only D14 and D22 changed.
- [ ] The totals moved by the amount you expect.
- [ ] The rows and total from the CSV agree with the rows you added.

## What to save

- The copy in 03_Versions.
- The exact wording of your change request.

!!! success "You are ready when"

    Only the cells you asked for have changed.
