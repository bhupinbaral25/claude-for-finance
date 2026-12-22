# See the pattern, then write the Skill

A good Skill comes from work you have already done well once. First notice the pattern. Then write it down.

## Signs that a job should be a Skill

- [ ] I did it three times or more.
- [ ] I gave Claude the same correction twice.
- [ ] The steps stay the same and only the files change.
- [ ] I can say what a correct result looks like.

If you tick three or more, make a Skill.

## The pattern sheet

Copy this page and fill it in. One line for each point is enough.

```text
PATTERN SHEET

Name:             [short, small letters, hyphens, such as match-lists]
When to use it:   [the words I would normally say]
Files needed:     [which files, where they are, what type]
Steps:            [1. ...  2. ...  3. ...]
Rules:            [what must always happen, what must never happen]
Output:           [file name, folder, sheets or layout]
Checks:           [counts and totals that must agree]
Stop and ask me:  [when something is missing, unclear or unusual]
Common mistakes:  [what went wrong before]
```

## Five steps from a job to a Skill

1.  **Do the job once.** Use a normal request.

    ```text
    [Describe the job, the files, the steps, the result and the checks.] Do one stage at a time and show me each result.
    ```

2.  **Correct it.** Say what is wrong and why.

    ```text
    [Row 14] is wrong because [the date is day first]. Correct it. Then check the other rows for the same mistake.
    ```

3.  **Ask for the pattern.**

    ```text
    Look back at this job and all my corrections. Fill in this pattern: name, when to use it, files needed, steps, rules, output, checks, when to stop and ask me, common mistakes.
    Leave out client names, amounts and file names of this month. Do not create anything yet.
    ```

4.  **Turn it into a Skill.**

    ```text
    Turn this pattern into a personal Skill. Show me the full SKILL.md first. After my yes, save it in ~/.claude/skills/[name]/SKILL.md.
    ```

5.  **Test it on new files.** Type `/clear` first, so that Claude does not remember the old job. Then type `/[name]`.

    ```text
    The Skill made this mistake: [describe it]. Suggest a change to the Skill so that it does not happen again. Show me the change before you save it.
    ```

## Find my patterns prompt

Use this when you do not know where to start. Claude asks about your week and suggests what to save first.

```text
--8<-- "prompts/find-my-patterns.txt"
```

## Skill builder prompt

Use this when you know the job. Claude interviews you, shows a draft, creates the Skill after your yes and tests it with three files.

```text
--8<-- "prompts/skill-builder.txt"
```

## How to check

- [ ] The description says what the Skill does and when to use it.
- [ ] The Skill has no client name, amount or password in it.
- [ ] It passed with a normal file, a messy file and a file with something missing.
- [ ] It stopped and asked you when something was missing.

## What to save

- The pattern sheet, in your own notes.
- The Skill, and one line about each change you make to it.

!!! success "You are ready when"

    You can turn a job you did this week into a Skill that works on new files.
