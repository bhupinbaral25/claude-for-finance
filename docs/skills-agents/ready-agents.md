# Ready agents

Seven helpers for monthly finance work. Each has one job and the fewest tools it needs.

[Download all agents](../downloads/finance-agents.zip){ .md-button .md-button--primary download="finance-agents.zip" }

| Agent | Its job | May change files? |
|---|---|---|
| [intake-agent](#intake-agent) | Lists new files. Finds duplicates, missing and unreadable files. | Reads only |
| [bills-agent](#bills-agent) | Follows bills-to-excel and makes a draft table. | Makes new files |
| [matching-agent](#matching-agent) | Follows match-lists and separates items that need a decision. | Makes new files |
| [report-agent](#report-agent) | Follows fill-report. | Makes new files |
| [document-agent](#document-agent) | Answers from the documents you give, with page numbers. | Reads only |
| [checker-agent](#checker-agent) | Compares results with the source files. Reports problems and fixes nothing. | Reads only |
| [print-agent](#print-agent) | Follows print-ready and reports page problems. | Changes page setup |

!!! warning "Reads only is an instruction, not a lock"

    The reading agents have no Write or Edit tool. They do have Bash and PowerShell, because Excel files cannot be opened without them. These commands could still change a file. In our tests they changed nothing. Keep your versions and your backup.

## Install them all with one prompt

Install the [Skills](../skills.md#install-them-all-with-one-prompt) first, because four of these agents follow them.

1.  Click the download button above.
2.  Start Claude Code and paste this:

    ```text
    --8<-- "prompts/install-agents.txt"
    ```

3.  Read the list. Say yes only if it looks right.
4.  Type `@` and part of a name, such as `checker`. The agent should be in the list.

## intake-agent

Lists new files. Finds duplicates, missing and unreadable files.

**Ask for it like this:**

```text
Use the intake-agent for month [2083-09] in this folder. Expected files: [bank statement, cash book, 12 bills]. Show me its full report.
```

**The full file.** Save it as `intake-agent.md`.

````markdown
--8<-- "agents/intake-agent.md"
````

## bills-agent

Follows bills-to-excel and makes a draft table.

**Ask for it like this:**

```text
Use the bills-agent on 01_Original/[2083-09]/Bills. Dates are [BS], in the order [day, month, year]. Save the table as 02_Working/Bills_[2083-09].xlsx and its report as 04_Documents/Agent-Reports/[2083-09]_2_bills.md.
```

**The full file.** Save it as `bills-agent.md`.

````markdown
--8<-- "agents/bills-agent.md"
````

## matching-agent

Follows match-lists and separates items that need a decision.

**Ask for it like this:**

```text
Use the matching-agent. File 1 is [bank.xlsx] and file 2 is [cashbook.xlsx], both in 01_Original/[2083-09]/Bank. Dates may differ by [3] days. [Money out in file 1 equals payment in file 2.] Save the result as 02_Working/Match_[2083-09].xlsx.
```

**The full file.** Save it as `matching-agent.md`.

````markdown
--8<-- "agents/matching-agent.md"
````

## report-agent

Follows fill-report.

**Ask for it like this:**

```text
Use the report-agent. The template is 04_Documents/[template.xlsx] and the data is [01_Original/2083-09/Other/data.xlsx]. The mapping is: [Revenue = Sales, Staff cost = Salaries]. Save the result as 02_Working/Report_[2083-09].xlsx.
```

**The full file.** Save it as `report-agent.md`.

````markdown
--8<-- "agents/report-agent.md"
````

## document-agent

Answers from the documents you give, with page numbers.

**Ask for it like this:**

```text
Use the document-agent. Answer only from 04_Documents/[Lease.pdf]: [When is rent due, and is there a charge for late payment?] Show me the exact words and the pages.
```

**The full file.** Save it as `document-agent.md`.

````markdown
--8<-- "agents/document-agent.md"
````

## checker-agent

Compares results with the source files. Reports problems and fixes nothing.

**Ask for it like this:**

```text
Use the checker-agent. The finished file is 02_Working/[Bills_2083-09.xlsx]. The source files are in 01_Original/[2083-09]/Bills. Show me its full report. Do not fix anything.
```

**The full file.** Save it as `checker-agent.md`.

````markdown
--8<-- "agents/checker-agent.md"
````

## print-agent

Follows print-ready and reports page problems.

**Ask for it like this:**

```text
Use the print-agent on 02_Working/[Accounts.xlsx], sheet [Ledger], [portrait]. Leave out columns [J to M]. Show me the page count and the problem pages.
```

**The full file.** Save it as `print-agent.md`.

````markdown
--8<-- "agents/print-agent.md"
````

## How to check an agent's work

- [ ] The report names the files it used.
- [ ] The counts and totals agree with the files.
- [ ] You looked at two of its findings yourself.
- [ ] Original files have not changed.

!!! success "You are ready when"

    You can run bills-agent, then checker-agent, and explain any difference between their reports.
