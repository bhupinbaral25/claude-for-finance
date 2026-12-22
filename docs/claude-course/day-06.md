# Day 6. Turn PDFs and photos into an Excel table

Two hours. Back: [Day 5](day-05.md). Next: [Day 7](day-07.md).

## Watch it first

<div class="lesson-motion" data-scene="claude-day-06"></div>

## What you do by hand today

You open each bill, read it and type the figures into Excel one by one.

!!! note "Good photos save time"

    Use JPEG or PNG photos of at least 1000 by 1000 pixels. A chat takes up to 20 files. For more bills, work in groups or use Claude Code.

## Steps with Claude

1.  Put 10 practice bills in one place. Photos should be straight, bright and readable.
2.  Open your Client A project and start a new chat.
3.  Click + and add the first three bills only.
4.  Type:

    ```text
    Read these bills. Make a table with file name, date, bill number, supplier, amount before tax, tax and total. Write UNCLEAR if you cannot read something. Do not guess.
    ```

5.  Compare the three rows with the bills.
6.  Correct the method now:

    ```text
    Dates are day, month, year. Keep the bill number as text.
    ```

7.  Add the other seven bills and type:

    ```text
    Do the same for these and add them to the table.
    ```

8.  Type:

    ```text
    Mark any duplicate bill numbers, and any row where amount plus tax does not equal the total.
    ```

9.  Type:

    ```text
    Give me this as an Excel file, with the unclear rows in yellow.
    ```

10.  Download it. Check the yellow rows, then two other rows at random.

Keep this chat open. You will use it on day 7.

## How to check

- [ ] The number of rows equals the number of bills.
- [ ] The total in Excel equals the total you added from the bills.
- [ ] Every yellow row has your decision.
- [ ] Two other rows, picked at random, agree with the bills.

## What to save

- The Excel file, in your own client folder.
- This chat. You turn it into a Skill on day 7.

!!! success "You are ready when"

    The Excel total matches the total of your bills.
