# Monthly workflow for [Client-A]

Final result: [monthly report in Excel, with a print PDF]
Reader: [the manager, then the client]
Deadline: [day 10 of the next month]
Approved by: [role, not a name]

| Stage | What happens | Files in | Result | Who |
|---|---|---|---|---|
| 1 | List new files, duplicates and missing files | 01_Original/[2083-09] | File list | Claude |
| 2 | Turn bills into a table | Bills | 02_Working/[Bills_2083-09.xlsx] | Claude |
| 3 | Decide the UNCLEAR rows | Bills table | Corrected table | Me |
| 4 | Match [bank] with [cash book] | Bank, cash book | 02_Working/[Match_2083-09.xlsx] | Claude |
| 5 | Decide the unmatched rows | Match file | My decisions | Me |
| 6 | Fill the report | Data and template | 02_Working/[Report_2083-09.xlsx] | Claude |
| 7 | Check, print preview | Report | PDF and list of problems | Claude |
| 8 | Approve and copy to 05_Final | Report and PDF | Final files | Me |

Stop after every stage and wait for my approval.

## Exceptions
- [If a bill has no number, write UNCLEAR and keep the row.]
- [If the bank file has two accounts, match each account separately.]
