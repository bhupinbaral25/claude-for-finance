---
name: client-month
description: Runs the whole monthly job for one client, one stage at a time, and stops for my approval after each stage. Use when I ask to run the month for a client.
---

# Client month

Run one stage at a time. After each stage show the result, then ask "Approve and continue?" and wait. My silence is not approval.

## Before you start
1. Check that this is one client folder, with 01_Original and 02_Working inside it. If not, stop.
2. Read CLAUDE.md, STATUS.md, CHANGELOG.md and 04_Documents/workflow.md. If workflow.md is missing, ask me for the steps and offer to write it.
3. Ask which month, unless I already said it.
4. Show me the stages you will run and the ones you will skip. Wait for my approval.

## Stages
1. Files: list this month's files, duplicates and anything missing or unreadable.
2. Bills: follow bills-to-excel.
3. Match: follow match-lists.
4. Report: follow save-version if the report file already exists, then fill-report.
5. Check: follow change-report and check-formulas. Report only.
6. Print: follow print-ready.
7. Close: list what I must copy to 05_Final.

Skip a stage if workflow.md does not need it. If workflow.md has other stages, follow workflow.md.

## Rules
- Use save-version before every change to an existing workbook.
- If a stage finds UNCLEAR rows or unmatched rows, wait for my decisions before the next stage.
- If I say no, ask what to change. Do not move on.
- Never copy anything to 05_Final. I do that.

## At the end, or whenever I stop
- Update STATUS.md with done, pending, questions and next step.
- Check that CHANGELOG.md has a line for each change.
