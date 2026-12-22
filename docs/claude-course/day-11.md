# Day 11. Match two lists

Two hours. Back: [Day 10](day-10.md). Next: [Day 12](day-12.md).

## Watch it first

<div class="lesson-motion" data-scene="claude-day-11"></div>

## What you do by hand today

You print two lists and tick each line with a pen.

## Steps with Claude

1.  Put both files in 1 Input, such as the bank statement and the cash book.
2.  Connect the folder and type:

    ```text
    Open both files. Tell me the columns, row count and total of each. Do not match yet.
    ```

3.  Tell Claude your own rules:

    ```text
    Match by amount first. Dates may differ by up to [3] days. Then compare the reference number. If two rows could match, do not choose. Put them in a separate list.
    ```

4.  Type:

    ```text
    Test your rules on the first 20 rows and show me the result.
    ```

5.  Correct the rules if needed, then type:

    ```text
    Now do all rows.
    ```

6.  Ask for the output:

    ```text
    Save an Excel file with four sheets: Matched, Only in file 1, Only in file 2, Needs my decision. Add a reason column.
    ```

7.  Type:

    ```text
    Prove that every row from both files appears exactly once. Show the counts.
    ```

8.  Work only on the Needs my decision sheet. This is where your time should go.
9.  Tell Claude your decisions and type:

    ```text
    Update the file with these.
    ```

## How to check

- [ ] The proof shows every row from both files exactly once.
- [ ] The totals of the sheets agree with the two source files.
- [ ] You looked at every row in Needs my decision.

## What to save

- Make a Skill called match-lists. Ask it to request the date gap each time.
- The match file with your decisions.
- Your matching rules, inside the Skill.

!!! success "You are ready when"

    You spend your time on the unmatched rows, not on ticking.
