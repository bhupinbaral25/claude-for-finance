# Test results

We tested the Skills, agents and prompts on this site with made-up files on 22 December 2026. The tests ran in Claude Code on a Mac. **Test each one with your own practice files before you use it for real work.**

Claude can answer differently each time. A pass here means that it worked in our test, not that it will always work.

## Skills

| Skill | Test | Result |
|---|---|---|
| bills-to-excel | Four PDFs and one blurred photo, with a repeat bill and a wrong total | Pass. All three problems were marked. |
| save-version | Save, then restore a damaged workbook | Pass. The restored file was identical. |
| change-report | A typed-over formula, a changed sign, a lost row and a sheet from another client | Pass. It found all four. |
| check-formulas | A workbook with a typed total and broken formulas | Pass |
| print-ready | A long ledger with five parties | Failed the first time, because dates were cut off. We changed the Skill. The new version passed through print-agent. |
| match-lists | A bank list and a cash book with unclear rows | Pass. The proof agreed. |
| fill-report | A template with one empty line and one unused account | Pass |
| month-end-team | One full month with five agents | Pass. It stopped for approval after each stage. |
| clean-sheet, combine-months | Mixed dates, text numbers, one different heading | Pass |
| expense-claims | Five claims with four problems | Pass. It found all four. |
| ask-document, law-to-md | A lease with an exception on a later page | Pass |
| client-queries, meeting-minutes | Open questions and rough notes | Pass |
| pitch-summary, data-room-index, one-page-report | A deck with two different revenue figures, and a folder with a broken file | Pass |
| client-month | | Not run from start to finish. Its parts were tested. |

## Agents

| Agent | Test | Result |
|---|---|---|
| intake-agent | A folder with a repeat bill and too few bills | Pass. It changed no files. |
| bills-agent, matching-agent, report-agent | As part of month-end-team | Pass |
| checker-agent | A table with one planted wrong total | Pass. It found the mistake. The files were identical before and after. |
| document-agent | A question about a lease | Pass. It changed no files. |
| print-agent | A long ledger with five parties | Pass. Five pages, no cut dates. |

## Prompts and script

| Item | Test | Result |
|---|---|---|
| Master blueprint, new client | Full conversation. We hid a missing bill and bills with another client's code | Pass. It found both and waited for approval. |
| Master blueprint, joining midway | Old files, a note and a "final" file that was not the latest | Pass. The old files did not change. |
| Master blueprint, situations 3, 4 and 5 | | Not tested |
| Install Skills, install agents | In a practice folder, with one Skill that already existed | Pass. It did not overwrite the existing Skill. |
| Skill builder | An interview for a late invoice list, then three test files | Pass. The Skill stopped and asked when a due date was missing. |
| Agent builder | An agent that lists dates in contracts | Pass. The new agent changed no files. |
| Find my patterns | First part of the interview only | Asked one question at a time and changed nothing. We did not reach the final ranking. |
| Check a Skill prompt | | Not tested |
| New-Client.bat | First run, second run, new month and wrong input, on a Windows computer | Pass. The second run changed nothing. |

## Not tested

- The lesson steps on a Windows computer. Only the folder script was tested there.
- Claude for Excel, connected apps and scheduled tasks. We compared these steps with the official help pages only.
- Large files, such as hundreds of bills
