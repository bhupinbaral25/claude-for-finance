# Day 5. Make versions and change reports automatic

Two hours. Back: [Day 4](day-04.md). Next: [Day 6](day-06.md).

## Watch it first

<div class="lesson-motion" data-scene="claude-code-day-05"></div>

## What you do by hand today

You save files as final, final2 and final_new, and forget what changed.

!!! tip "Finished versions"

    You can compare your Skills with the tested ones on the [Skills page](../skills.md).

## Steps with Claude

### Skill 1: save a version

1.  Type:

    ```text
    Create a personal Skill called save-version. When I run it, copy the workbook from 02_Working to 03_Versions. Add the next version number and today's date to the name. Never overwrite an old version. Then add a line to CHANGELOG.md with the version, date and reason. Ask me for the reason.
    ```

2.  Approve the files it creates.
3.  Type /save-version. If it is not listed, close Claude Code and start it again.
4.  Look in 03_Versions to see the new copy.

### Skill 2: report what changed

1.  Paste the change-report request from [the Skills page](../skills.md#change-report).
2.  Open the workbook in Excel, change three cells secretly and save. Turn one formula into a typed number.
3.  Type /change-report. It must find all three and warn you about the formula.

### Practise going back

1.  Type:

    ```text
    Restore version 1 into 02_Working. First save the current file as a new version.
    ```

2.  Open the file and check that the old figures are back.

Your new habit: /save-version, ask for the change, /change-report, then approve or restore.

## How to check

- [ ] 03_Versions has a new copy with a number and today's date.
- [ ] The change report found all three secret changes.
- [ ] After the restore, the old figures are back.

## What to save

- The Skills save-version and change-report.
- CHANGELOG.md with one line for each version.

!!! success "You are ready when"

    You can go back to any old version in two minutes.
