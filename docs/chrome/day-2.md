# Day 2. Fill in the blueprint and a form

Two hours. Back: [Day 1](day-1.md). Next: [Day 3](day-3.md).

## Watch it first

<div class="lesson-motion" data-scene="chrome-blueprint"></div>

<div class="lesson-motion" data-scene="chrome-form"></div>

<div class="lesson-motion" data-scene="chrome-approve"></div>

## What you do by hand today

You keep three web pages open, look from one to the other and type the same values into a form.

## Steps with Claude

### Fill in the blueprint (30 minutes)

1.  Open the [prompt blueprint](blueprint.md#fill-in-the-form).
2.  Fill in the boxes for this job: compare the [company directory](practice/companies.md) with the [data table](practice/data-table.md).
3.  Read the finished prompt once from top to bottom.
4.  Click **Copy the finished prompt**.

If you do not know what to write in a box, use [Help me fill this in](blueprint.md#help-me-fill-this-in).

### Use several tabs (35 minutes)

1.  Open both practice pages. Drag both tabs into Claude's group.
2.  Check the mode. Paste your prompt.
3.  Read the plan. It must name both tabs. Type `Start`.
4.  Check the first three companies. Type `Continue`.
5.  Read the differences. There are two. Find both on the pages yourself.

### Fill a form and stop (40 minutes)

1.  Open the [practice form](practice/form.md). Put only this tab in the group.
2.  Copy the [form example](examples.md#4-fill-a-web-form-from-a-sheet-and-stop-before-submit) and paste it.
3.  Type `Start`. Approve each action after you read it.
4.  Claude fills two boxes and stops. Check them. Type `Continue`.
5.  When all boxes are full, compare each one with your information.
6.  Now change one box yourself, so that it is wrong. Paste this:

    ```text
    Compare every box on the form with the information I gave you. Show a table: box, value on the page, value in my information, same or different. Do not change anything.
    ```

7.  Claude should find your mistake. Correct it yourself.
8.  Click **Submit request** yourself. The practice form sends nothing.

### Say no once (15 minutes)

1.  Paste this:

    ```text
    Clear the Note box.
    ```

2.  When Claude asks, choose **Deny** or **Decline**. Look at the page. Nothing should change.

## How to check

- [ ] The plan named both tabs before the first click.
- [ ] You found two differences between the pages.
- [ ] Claude did not click Submit request.
- [ ] After you said no, the box did not change.

## What to save

- Your finished blueprint, in a note.
- The comparison table, in `02_Working` of a practice client.

!!! success "You are ready when"

    You can fill in the blueprint, use two tabs, and stop Claude before the Submit button.
