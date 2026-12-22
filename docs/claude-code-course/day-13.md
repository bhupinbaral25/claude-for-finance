# Day 13. Run a small team

Two hours. Back: [Day 12](day-12.md). Next: [Course overview](index.md).

## Watch it first

<div class="lesson-motion" data-scene="claude-code-day-13"></div>

## What you do by hand today

You do every stage yourself, one after the other, and check everything at the end.

## Steps with Claude

### Prepare two practice clients

1.  Run [New-Client.bat](../folder-script.md) twice, for `Client-A` and `Client-B`. Use the same month.
2.  Put made-up files in each: bills, a bank file, a cash book and the data for the report.
3.  Put a blank report template in each `04_Documents` folder.
4.  Install the [Skills](../skills.md#install-them-all-with-one-prompt) and the [agents](../skills-agents/ready-agents.md#install-them-all-with-one-prompt).

### Run the team for Client-A

1.  Open the Client-A folder in the terminal and start Claude Code.
2.  Paste this and change the parts in [square brackets]:

    ```text
    /month-end-team Month [2083-09]. Dates are [BS, day month year].
    Match [bank.xlsx] with [cashbook.xlsx], limit [3] days.
    Template: [04_Documents/template.xlsx]. Data: [01_Original/2083-09/Other/data.xlsx].
    ```

3.  Read the plan. Type `Approve the plan. Start stage 1.`
4.  After each stage, read the summary and open the file. Type `Approve and continue` only when you are satisfied.
5.  At the end, look in `04_Documents/Agent-Reports`. There should be one report for each stage.

### Plant one mistake and recover

1.  Open the finished report in Excel. Replace one total with a typed number. Save it and close Excel.
2.  Paste this:

    ```text
    Use the checker-agent to compare the report in 02_Working with its data and the last version. Show me its full report. Do not fix anything.
    ```

3.  Find your mistake in the report.
4.  Restore the last good version:

    ```text
    Save the current report as a new version with the reason "before restore". Then restore the last good version from 03_Versions into 02_Working. Show me that both are the same.
    ```

    If no version exists yet, ask the report-agent to make the report again under a new name.

5.  Add a rule:

    ```text
    A total was replaced by a typed number. Suggest one check for the Skill month-end-team that would catch this. Show me the wording before you save it.
    ```

### Run it for Client-B

1.  Type `exit`. This ends the work for Client-A.
2.  Open the Client-B folder in the terminal and start Claude Code again.
3.  Run the team again, without looking at this page.
4.  Search the Client-B files for "Client-A". You should find nothing.

### Measure

1.  Write down the minutes for each client.
2.  Compare them with the time you need by hand.

## How to check

- [ ] Claude stopped after each stage and waited for you.
- [ ] Agent-Reports has five reports for each client.
- [ ] The checker found the planted mistake.
- [ ] No file of Client-A appears in the Client-B folder.
- [ ] 01_Original has not changed.

## What to save

- The improved Skill month-end-team.
- Your time table.
- A list of the stages that you want to keep doing yourself.

!!! success "You are ready when"

    You can run the team for a client, catch a planted mistake and restore a good version without help.
