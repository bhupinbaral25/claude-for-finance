# Day 8. Run a full client job

Two hours. Back: [Day 7](day-07.md). Next: [Day 9](day-09.md).

## Watch it first

<div class="lesson-motion" data-scene="claude-code-day-08"></div>

## What you do by hand today

You keep the steps in your head and do them in one long sitting.

## Steps with Claude

1.  Put this month's files in 01_Original.
2.  Write your normal steps in plain words in 04_Documents/workflow.md. You can also tell Claude the steps and ask it to write the file.
3.  Type:

    ```text
    Read workflow.md. Tell me which steps you can do, which I must do, and anything unclear.
    ```

4.  Answer the unclear points and ask Claude to update the file.
5.  Run the job one step at a time:

    ```text
    Do step 1 only, then stop.
    ```

6.  After each step, check the result before you say "continue".
7.  Type:

    ```text
    Create a personal Skill called client-month. Follow workflow.md, use save-version before changes, run change-report and check-formulas after them, and finish with print-ready. Stop for my approval after each stage.
    ```

8.  Run /client-month in Client-B.

## How to check

- [ ] Claude stopped after every stage.
- [ ] Every UNCLEAR and unmatched row has your decision.
- [ ] The change report shows no surprise.

## What to save

- 04_Documents/workflow.md.
- The Skill client-month.

!!! success "You are ready when"

    The same Skill works for both clients.
