# Day 3. Write a request that works the first time

Two hours. Back: [Day 2](day-02.md). Next: [Day 4](day-04.md).

## Watch it first

<div class="lesson-motion" data-scene="claude-day-03"></div>

## What you do by hand today

You explain the same job again and again, and correct the same mistakes each time.

## Steps with Claude

A good request has five lines. Copy this pattern into a note and reuse it:

```text
Job:     What I want done, in one sentence.
Files:   Which file is which.
Steps:   How I normally do it.
Result:  Table, Excel file, Word file or email.
Check:   What must match, and when to stop and ask me.
```

1.  Pick one job from your day 1 table.
2.  First ask badly on purpose:

    ```text
    Fix this sheet.
    ```

    Look at what comes back.
3.  Start a new chat and ask again using all five lines.
4.  Compare the two results.
5.  If something is wrong, do not start over. Type:

    ```text
    Row 14 is wrong because [reason]. Correct it and check the other rows for the same mistake.
    ```

6.  Ask Claude to check itself:

    ```text
    List anything you assumed, anything you could not read, and anything I should check by hand.
    ```

7.  Check those points first. This is faster than checking everything.
8.  Finish with:

    ```text
    Rewrite my request so it would have given this result the first time.
    ```

    Save the answer in your note.

## How to check

- [ ] Run the saved request in a fresh chat. The result should need no new explanation.
- [ ] Read the list of assumptions. Each one is true or corrected.
- [ ] The totals agree with your own file.

## What to save

- The five-line pattern, filled in for one real job.
- The improved request that Claude wrote in the last step.

!!! success "You are ready when"

    Your saved request gives a good result in a fresh chat.
