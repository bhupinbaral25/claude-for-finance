# Day 11. Find your patterns

Two hours. Back: [Day 10](day-10.md). Next: [Day 12](day-12.md).

## Watch it first

<div class="lesson-motion" data-scene="claude-code-day-11"></div>

## What you do by hand today

You repeat the same jobs each week, and write the same corrections each time.

## Steps with Claude

### List your week

1.  Open a practice client folder in the terminal. Type `claude` and press ++enter++. Check that you see **manual mode on**.
2.  Copy this prompt and paste it:

    ```text
    --8<-- "prompts/find-my-patterns.txt"
    ```

3.  Answer one question at a time. Give rough minutes. Do not name clients.
4.  Read the list that Claude suggests. Choose two jobs that are easy and repeat often.

### Fill in the pattern sheet

1.  Open the [pattern sheet](../skills-agents/pattern-to-skill.md#the-pattern-sheet). Copy it into Notepad.
2.  Fill it in for the first job, from memory. Use one line for each point.
3.  Do the job once with Claude, on practice files. Correct every mistake.
4.  Add your corrections to the line **Common mistakes**.

### Build the first Skill

1.  Type `/clear`.
2.  Copy the [Skill builder prompt](../skills-agents/pattern-to-skill.md#skill-builder-prompt) and paste it.
3.  Answer from your pattern sheet.
4.  Read the draft. Look for client names, amounts and steps that you do not understand.
5.  Type `yes` when it is right.
6.  Claude tests it with a normal file, a messy file and a file with something missing. Read the three results.

### Build the second Skill

1.  Repeat the same steps for the second job, without looking at this page.
2.  Write down the minutes you needed. It should be faster.

### Test both like a stranger

1.  Type `/clear`, so that Claude forgets the conversation.
2.  Type `/` and choose your new Skill. Use a file it has never seen.
3.  If it makes a mistake, paste this:

    ```text
    The Skill [name] made this mistake: [describe it]. Suggest a change to the Skill so that it does not happen again. Show me the change before you save it.
    ```

## How to check

- [ ] Both Skills work on a new file with no extra explanation.
- [ ] Each one stops and asks when something is missing.
- [ ] SKILL.md has no client name and no real amount.
- [ ] The original files have not changed.

## What to save

- Two pattern sheets.
- Two personal Skills.
- Your list of jobs, with the next three to build.

!!! success "You are ready when"

    You have two Skills from your own work, and both passed with a messy file.
