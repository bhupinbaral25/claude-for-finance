# Day 3. Save the job, recover and finish a project

Two hours. Back: [Day 2](day-2.md). Next: [Ready examples](examples.md).

## Watch it first

<div class="lesson-motion" data-scene="chrome-injection"></div>

<div class="lesson-motion" data-scene="chrome-table"></div>

## What you do by hand today

You repeat the same visit to the same website each month, and you remember the steps only when something goes wrong.

## Steps with Claude

### Turn a repeated job into a Skill (35 minutes)

1.  Open the [practice notices](practice/notices.md) and put the tab in the group.
2.  Run the [notices example](examples.md#2-collect-notices-with-title-date-and-link).
3.  Correct one thing, such as "Put the newest notice first".
4.  Paste this:

    ```text
    Turn the job we just finished into a Skill called notices-month. Keep the steps, my corrections, the columns, and the lists of what needs my approval and what you must never do. Ask me for the month and the page at the start. Leave out client names and amounts. Show me the text before you save it.
    ```

5.  Read the text and save it. If your panel cannot save Skills, save the prompt as a shortcut. See [Save and repeat](save-and-repeat.md).
6.  Start a new conversation. Type `/` and choose it. Give another month, 2083-08.
7.  The page has two notices from that month.

### Recover from a mistake (30 minutes)

1.  Open the [practice form](practice/form.md) and paste this:

    ```text
    Fill in the practice form with made-up values. Do not submit it.
    ```

2.  While Claude works, press **Stop**.
3.  Look at the page. Which boxes are full?
4.  Paste this:

    ```text
    Do not click anything. List everything you did on this page since the start: action, box, value. Say what was not finished.
    ```

5.  Compare the list with the page.
6.  Reload the page to clear the form. On a real website, check whether something was already saved.
7.  Read [Hidden instructions](safety.md#hidden-instructions) once more. Say the first three steps from memory: Stop, close the tab, approve nothing else.

### Small project (50 minutes)

Bring a list from a website into a client folder.

1.  Make a practice client with [New-Client.bat](../folder-script.md).
2.  Fill in the blueprint for the [data table](practice/data-table.md). Do not look at the ready example.
3.  Run it. Save the result in `01_Original/[2083-09]/Other`.
4.  Open the client folder in Claude Code. Paste this:

    ```text
    Copy 01_Original/[2083-09]/Other/[web_table.xlsx] to 02_Working. Then use the Skill clean-sheet on the copy. List the problems first and wait for my answer. At the end, prove that the row count is 8 and the total is 1,25,000.
    ```

5.  Decide what to fix. The table has one repeated bill.
6.  Update STATUS.md with the page link, the date and your questions.

### Finish (5 minutes)

1.  Take all tabs out of the group.
2.  Remove the practice website from **Your approved sites**, if you allowed it.

## How to check

- [ ] The Skill or shortcut worked for another month.
- [ ] You could list what Claude did before you pressed Stop.
- [ ] The list in the client folder has 8 rows and the total 1,25,000.
- [ ] STATUS.md says where the list came from.

## What to save

- The Skill notices-month, or the shortcut and a copy of its text.
- Your finished blueprint for the project.
- Your time for the project, beside your time by hand.

!!! success "You are ready when"

    You can bring a web list into a client folder, stop a job halfway and say exactly what was done.
