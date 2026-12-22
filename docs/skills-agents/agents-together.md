# Several agents working together

Start with one agent that makes and one that checks. Add more only when you need them.

## Pattern 1: one after another

Use this when each job needs the result of the job before it.

```mermaid
flowchart LR
  A[intake] --> B[bills] --> C[matching] --> D[report] --> E[checker]
  E --> F[You approve]
```

**Example:** the month end of Client-A. You approve after each stage, not only at the end.

```text
Work through this month with agents, one after another: intake-agent, bills-agent, matching-agent, report-agent, checker-agent.
Month: [2083-09]. Dates: [BS, day month year].
File 1 for matching: [01_Original/2083-09/Bank/bank.xlsx]. File 2: [cashbook.xlsx]. Date limit: [3] days.
Template: [04_Documents/template.xlsx]. Data: [01_Original/2083-09/Other/data.xlsx].
Start one agent only. Give it the full folder path, the file names, the task and my answers so far.
After each agent, show me a short summary, the problems and what I must decide. Then stop and wait for my approval.
Save a version before any change to an existing workbook. Save each report in 04_Documents/Agent-Reports.
```

The Skill [month-end-team](#the-month-end-team-skill) does this for you.

## Pattern 2: at the same time

Use this when the jobs do not need each other, such as one agent for each month or document.

```mermaid
flowchart TD
  M[Main Claude] --> A[Agent: month 07]
  M --> B[Agent: month 08]
  M --> C[Agent: month 09]
  A --> R[Main Claude combines the files]
  B --> R
  C --> R
  R --> Y[You check]
```

**Example:** three months of bills, one agent for each month. Each agent saves its own file.

```text
Use the bills-agent three times, at the same time. Give each one a different month: [2083-07], [2083-08] and [2083-09].
Each agent reads only its own Bills folder and saves its own file: 02_Working/Bills_[month].xlsx.
No two agents may work on the same file.
When all three have finished, show me one table: month, number of bills, total, rows that need me.
Stop there. After my yes, combine the three files into 02_Working/Bills_combined.xlsx with a column for the month, and prove that the counts and totals agree.
```

## Pattern 3: maker and checker

Use this for any result that matters. One agent prepares. Another one checks it with fresh eyes.

```mermaid
flowchart LR
  A[Maker agent] --> F[Draft file]
  F --> C[Checker agent]
  S[Source files] --> C
  C --> M[Main Claude shows the differences]
  M --> Y[You decide]
```

**Example:** a bills table that you will send to the client.

```text
Use the bills-agent to make 02_Working/Bills_[2083-09].xlsx from 01_Original/[2083-09]/Bills. Dates are [BS, day month year].
When it has finished, use the checker-agent to compare that file with the bills. Do not tell the checker what the maker said. Give it only the file names and the task.
Then show me one table: row, what the maker wrote, what the checker found, which source file to open.
Do not fix anything. I decide.
```

## The month-end-team Skill

This Skill runs pattern 1. Main Claude is the supervisor.

- It saves a version before any change to an existing workbook.
- It stops for your approval after each stage.
- It keeps a short report from each agent in 04_Documents/Agent-Reports.
- It updates STATUS.md and CHANGELOG.md at the end.

**Before you use it:** install the [Skills](../skills.md) and the [agents](ready-agents.md). Then start Claude Code in one client folder.

```text
/month-end-team Month [2083-09]. Dates are [BS, day month year].
Match [bank.xlsx] with [cashbook.xlsx], limit [3] days.
Template: [04_Documents/template.xlsx]. Data: [01_Original/2083-09/Other/data.xlsx].
```

````markdown
--8<-- "skills/month-end-team/SKILL.md"
````

## Rules for working with agents

1.  **Never let two agents edit the same workbook at the same time.** One could overwrite the work of the other.
2.  **Start with two agents.** Add more only when needed.
3.  **More agents use more of your plan's usage limit.** Type `/usage` to see it.
4.  **"Checked" is not approval.** You approve.
5.  **Keep each client in a separate folder and session.** Type `exit` before you open the next client.

??? info "Advanced: agent teams"

    Claude Code also has **agent teams**, where several Claude sessions talk to each other. They are experimental and off by default. They use more tokens than the agents on this page. You do not need them for this course.

## How to check

- [ ] Claude stopped after each stage.
- [ ] Agent-Reports has one report for each stage.
- [ ] The checker looked at the source files, not only at the other reports.
- [ ] The files in 01_Original have not changed.

!!! success "You are ready when"

    You can run a maker and a checker on one job and decide what to do with the differences.
