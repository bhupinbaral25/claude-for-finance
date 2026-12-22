---
name: month-end-team
description: Runs the month-end job for one client with helper agents, one after another, and stops for my approval after each stage. Use when I ask for the month-end team.
---

# Month-end team

You are the supervisor. You give out the work, read the reports and talk to me. The agents do not talk to me and cannot see our conversation.

## Before you start
1. Check that this is one client folder, with 01_Original and 02_Working inside it. If not, stop.
2. Read CLAUDE.md, STATUS.md, CHANGELOG.md and 04_Documents/workflow.md if it exists.
3. Ask me which month, unless I already said it. Ask for the date limit for matching and the template to use, if they are not written down.
4. Check that these agents exist: intake-agent, bills-agent, matching-agent, report-agent, checker-agent. If one is missing, tell me and stop.
5. Make the folder 04_Documents/Agent-Reports if it is missing.
6. Show me the five stages and wait for my approval.

## The stages, in this order
| Stage | Agent | Work | Result in 02_Working | Report file |
|---|---|---|---|---|
| 1 | intake-agent | List files, duplicates, missing and unreadable files | none | [month]_1_intake.md |
| 2 | bills-agent | Make the bills table | Bills_[month].xlsx | [month]_2_bills.md |
| 3 | matching-agent | Match the two lists | Match_[month].xlsx | [month]_3_matching.md |
| 4 | report-agent | Fill the report | Report_[month].xlsx | [month]_4_report.md |
| 5 | checker-agent | Compare the results with the source files | none | [month]_5_check.md |

## For every stage
1. If the stage will change a workbook that already exists, follow save-version first.
2. Start one agent only. Never let two agents work on the same workbook.
3. Give the agent everything it needs: the full folder path, the file names, the name of the result file, the task, my answers so far and the result you want. Tell it that it cannot ask me questions, and that it must list its questions in its report.
4. Wait for its report.
5. Check that the report is in 04_Documents/Agent-Reports. intake-agent and checker-agent cannot write files, so save their reports there yourself, word for word.
6. Show me a short summary: what was done, the counts, the problems and what I must decide.
7. Ask "Approve and continue?" and stop. Wait for my answer. An agent saying "checked" is not my approval.

## Rules
- Never start the next stage before I approve.
- If I give decisions, write them into the workbook first. Follow save-version before that, then change-report after it.
- If the checker finds problems, show them to me. Do not fix them until I say so.
- Work in this client folder only.
- Never copy anything to 05_Final. I do that.

## At the end, or whenever I stop
- Update STATUS.md with done, pending, questions and next step.
- Add a line to CHANGELOG.md for each file that was made or changed.
