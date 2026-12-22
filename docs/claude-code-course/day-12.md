# Day 12. Build a maker and a checker

Two hours. Back: [Day 11](day-11.md). Next: [Day 13](day-13.md).

## Watch it first

<div class="lesson-motion" data-scene="claude-code-day-12"></div>

## What you do by hand today

You check your own work after you finish it. You are tired, and you see what you expect to see.

## Steps with Claude

### Prepare

1.  Open a practice client folder. Put five sample bills in `01_Original/[2083-09]/Bills`. One must be a repeat, and one must have a wrong total.
2.  Check that the Skill bills-to-excel is installed. Type `/skills`.
3.  Read [Build your first agent](../skills-agents/first-agent.md#what-an-agent-is). It takes five minutes.

### Build the maker

1.  Copy the [Agent builder prompt](../skills-agents/first-agent.md#agent-builder-prompt) and paste it.
2.  Tell it this:

    ```text
    The agent is called bills-agent. Its one job is to follow the Skill bills-to-excel and make a draft table in 02_Working.
    It may read files and make new files. It must not change existing files.
    Its report says: number of bills, total, rows that need me, the file it made.
    Save it for this client only.
    ```

3.  Read the draft. Check the name, the tools and the instructions. Then approve it.

### Build the checker

1.  Use the same prompt again. Tell it this:

    ```text
    The agent is called checker-agent. Its one job is to compare a finished file with its source files.
    It must not create, change or delete anything. It must not have the Write or Edit tools.
    Its report is a table: number, sheet and cell, what the file says, what the source says, source file and page.
    It must also say what it could not check. Save it for this client only.
    ```

2.  Read the draft and approve it.

### Run them

1.  Paste this:

    ```text
    Use the bills-agent on 01_Original/[2083-09]/Bills. Save the table as 02_Working/Bills_[2083-09].xlsx. Show me its report.
    ```

2.  Open the workbook in Excel. Change one amount secretly. Save it and close Excel.
3.  Write down the size and the time of the file.
4.  Paste this:

    ```text
    Use the checker-agent to compare 02_Working/Bills_[2083-09].xlsx with the bills in 01_Original/[2083-09]/Bills. Show me its full report. Do not fix anything.
    ```

5.  Look for your secret change in the report.
6.  Look at the size and the time of the file again. They must be the same.

### Compare with the finished agents

1.  Open [Ready agents](../skills-agents/ready-agents.md#checker-agent).
2.  Compare the text with yours. Take over any rule that you missed.

## How to check

- [ ] The checker found your secret change.
- [ ] The checker did not change any file.
- [ ] The checker lists what it could not check.
- [ ] You can explain every tool in both files.

## What to save

- bills-agent and checker-agent, in `.claude/agents` of the client folder.
- The two requests that you used to call them.

!!! success "You are ready when"

    Your checker finds a planted mistake and changes nothing.
