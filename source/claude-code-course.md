Claude Code for finance: 10-day course
In 10 classes of two hours each, the learner runs client work from one folder in the terminal. Claude Code reads the documents in that folder, updates the Excel files, and reports every cell it changed.
Take this after the 18-day course, or at least after its days 1 to 9. No programming is needed: the learner writes instructions in plain English, and Claude Code writes any script it needs.
The main rule: Claude never changes the only copy of a file, and no change is accepted without a change report.
Course plan at a glance
Day    Class    You leave with
1    Terminal and setup    Claude Code running on your computer
2    One folder per client    A reusable client folder template
3    CLAUDE.md and reference files    Written rules, plus laws and checklists Claude can read
4    Editing Excel safely    A first edit, checked cell by cell
5    Version control for Excel    Skill: save a version and report changes
6    Review 1 and formulas    Skill: check formulas
7    Printing and page breaks    Skill: prepare for print
8    A full client job    Skill: monthly client run
9    Review 2: when Claude gets it wrong    A practised recovery routine
10    Final project    A finished client file and measured time saved
Each class keeps the same rhythm: 10 minutes recall, 30 minutes demonstration, 50 minutes practice, 20 minutes checking, 10 minutes saving the Skill and logging time.
Step-by-step lessons
Words in quotation marks are what you type to Claude Code. The steps are for Windows; Mac differences are noted.
Day 1: Install it and have a first conversation
Install
1.  Press the Windows key + X and choose Terminal or Windows PowerShell. On a Mac, press Cmd + Space, type Terminal and press Enter.
2.  A window with a blinking cursor opens. You type a line, then press Enter.
3.  Open the official beginner guide and copy the install line for your computer.
4.  Paste it in the window and press Enter. Nothing seems to happen for a while, so wait.
5.  When it says the installation succeeded, close the window and open a new one.
6.  Type claude and press Enter. Your browser opens, so sign in there.
First conversation
1.  Close Claude Code by typing exit.
2.  Create a folder called Practice with two or three practice files in it.
3.  Open that folder in File Explorer, right-click an empty space and choose Open in Terminal. If you do not see it, click the address bar, type powershell and press Enter. On a Mac, type cd, a space, drag the folder into the window and press Enter.
4.  Type claude and press Enter. If it asks whether you trust this folder, check the name and accept.
5.  Type: “What files are in this folder? Do not change anything.”
6.  Type: “Check whether Python, openpyxl, pandas and LibreOffice are installed. Tell me what is missing. Ask me before installing anything.”
7.  Claude Code asks before it runs or changes something. Read the question, then choose Yes or No with the arrow keys.
Keys to remember
Key or word    What it does
Esc    Stops Claude
@    Lets you pick a file by name
/    Shows Skills and commands
Shift + Tab    Changes mode, such as Plan mode
/clear    Starts a fresh conversation
/resume    Returns to an earlier conversation
exit    Closes Claude Code
You are ready when you can open a folder, start Claude Code, ask a question and close it without notes.
Day 2: Build one folder per client
1.  Create a folder called Firm and open it in the terminal, as on day 1.
2.  Type claude.
3.  Type: “Create a folder called _Client-Template. Inside it make 01_Original, 02_Working, 03_Versions, 04_Documents, 05_Final and an empty CHANGELOG.md. Also create a folder called _Reference next to it.”
4.  Read the request and choose Yes.
5.  Open File Explorer and look at the folders. They are normal folders that you can open and use as usual.
6.  Type: “Copy _Client-Template and name the copy Client-A.”
7.  Drag your practice Excel file into Client-A, 01_Original.
8.  Type exit. Then open the Client-A folder itself in the terminal and start claude again.
9.  Type: “Copy the Excel file from 01_Original to 02_Working and name it ClientA_Accounts.xlsx.”
Always start from inside one client’s folder. That keeps other clients’ files out of the conversation.
You are ready when you can set up a new client folder in five minutes.
Day 3: Write CLAUDE.md so you stop repeating yourself
Write the rules by talking
1.  Open Client-A in the terminal and start claude.
2.  Type: “I want a CLAUDE.md file for this client. Ask me 10 short questions about the client, the files, the number format and what you must never do. Ask one at a time.”
3.  Answer in your own words.
4.  Type: “Write CLAUDE.md from my answers. Keep it under one page, with one rule per line.”
5.  Open the file in Notepad. Change any line you do not like and save it.
6.  Type /clear, then ask: “What are your rules for this client?” Claude should repeat them.
7.  Do the same in the Firm folder for the rules that apply to every client. The examples below show what both files can look like.
Bring in your documents
1.  Put a law, workflow or checklist PDF in 04_Documents. If all clients use it, put it in _Reference.
2.  Type: “Read @04_Documents/[file name]. Make a text version ending in .md, with headings, section numbers and page numbers. Put the document name and issue date at the top. Do not shorten or reword it.”
3.  Open both files and compare three sections.
4.  Type: “Add a line to CLAUDE.md saying when to use this file.”
5.  To use files from _Reference, type /add-dir ../_Reference.
You are ready when Claude answers from your document and names the section.
Day 4: Change numbers in an Excel sheet
1.  Close the workbook in Excel. An open file can block Claude from saving.
2.  Make a copy in 03_Versions yourself. Tomorrow a Skill will do this.
3.  Type: “Look at @02_Working/ClientA_Accounts.xlsx. Tell me the sheets, which cells are typed in and which are formulas. Do not change anything.”
4.  Press Shift + Tab until the screen shows plan mode. In this mode Claude explains before it changes anything.
5.  Type the change exactly: “In sheet TB, change D14 from 45,000 to 54,000. Add 12,500 in D22. Do not touch any other cell.”
6.  Read the plan. If it is right, approve it. If not, say what to change.
7.  When it finishes, type: “Show me each changed cell, with the old value and the new value.”
8.  Open the file in Excel and look at those cells and the totals.
Now use a CSV file
1.  Export a list from your software as CSV and save it in 01_Original.
2.  Type: “Add the rows from this CSV to the Ledger sheet, below the last row. Match the columns by heading. Show me the first five rows before you write anything.”
3.  Approve, then type: “Compare the row count and total in the CSV with what you added.”
You are ready when only the cells you asked for have changed.
Day 5: Make versions and change reports automatic
Skill 1: save a version
1.  Type: “Create a personal Skill called save-version. When I run it, copy the workbook from 02_Working to 03_Versions. Add the next version number and today’s date to the name. Never overwrite an old version. Then add a line to CHANGELOG.md with the version, date and reason. Ask me for the reason.”
2.  Approve the files it creates.
3.  Type /save-version. If it is not listed, close Claude Code and start it again.
4.  Look in 03_Versions to see the new copy.
Skill 2: report what changed
1.  Paste the change-report request from “Skills to build” below.
2.  Open the workbook in Excel, change three cells secretly and save. Turn one formula into a typed number.
3.  Type /change-report. It must find all three and warn you about the formula.
Practise going back
1.  Type: “Restore version 1 into 02_Working. First save the current file as a new version.”
2.  Open the file and check that the old figures are back.
Your new habit: /save-version, ask for the change, /change-report, then approve or restore.
You are ready when you can go back to any old version in two minutes.
Day 6: Review 1, then formulas
Review (40 minutes)
1.  Without notes, create Client-B and its CLAUDE.md.
2.  Bring in a workbook, save a version, change two cells and run the change report.
Formulas (80 minutes)
1.  Run /save-version.
2.  Type: “Add a sheet called Summary. For each party, show the total from the Ledger sheet with a formula. Do not type any totals.”
3.  Open it in Excel. Change one number in the ledger. The summary should change too.
4.  Type: “Explain the formula in Summary cell B2 in simple words.”
5.  Type: “Add a cell that shows OK if the summary total equals the ledger total, and CHECK if not.”
6.  Create the Skill: “Create a personal Skill called check-formulas. List cells with errors, totals that are typed instead of calculated, formulas that differ from their neighbours, and links to other files. Only report. Do not fix.”
7.  Type over one formula with a number, then run /check-formulas to see if it is found.
You are ready when you can describe a formula in words and prove it works.
Day 7: Get printing right without trial and error
1.  Run /save-version.
2.  Type: “Set up the Ledger sheet for printing. A4 portrait, one page wide, as many pages long as needed. Repeat the heading row on every page. Leave out columns J to M. Put the page number and total pages at the bottom.”
3.  Type: “Add a page break before each new party, but do not leave a page with fewer than five rows.”
4.  Type: “Make a PDF preview with LibreOffice and save it in 02_Working. Tell me the page count. Look at each page for cut columns, #### and blank pages.”
5.  Open the PDF yourself and look at the first, middle and last page.
6.  Correct it in plain words: “Page 3 has only a heading. Move it to page 4.”
7.  Open the workbook in Excel and choose View, Page Break Preview. Then choose File, Print for the last look.
8.  Create the Skill: “Create a personal Skill called print-ready using these settings. Ask me which sheets to print. Always make a preview and list any problem pages.”
9.  Run /print-ready on a different workbook.
The PDF preview and Excel can break pages in slightly different places. Always trust the Excel print screen for the final check.
You are ready when a long sheet and a one-page sheet both print correctly the first time.
Day 8: Run a full client job
1.  Put this month’s files in 01_Original.
2.  Write your normal steps in plain words in 04_Documents/workflow.md. You can also tell Claude the steps and ask it to write the file.
3.  Type: “Read workflow.md. Tell me which steps you can do, which I must do, and anything unclear.”
4.  Answer the unclear points and ask Claude to update the file.
5.  Run the job one step at a time: “Do step 1 only, then stop.”
6.  After each step, check the result before you say “continue”.
7.  Type: “Create a personal Skill called client-month. Follow workflow.md, use save-version before changes, run change-report and check-formulas after them, and finish with print-ready. Stop for my approval after each stage.”
8.  Run /client-month in Client-B.
You are ready when the same Skill works for both clients.
Day 9: Review 2, when Claude gets it wrong
1.  Draw the folder structure and name the five Skills from memory.
2.  The teacher damages your practice workbook in four ways: a formula becomes a number, a sign is reversed, a row is deleted and another client’s file is added.
3.  Run /change-report and /check-formulas.
4.  For each problem, type: “Show the original value from the last good version.”
5.  Restore the good version.
6.  Type: “Add a check to the Skill so this problem is reported next time.”
7.  Ask the teacher to repeat one problem. Confirm the Skill now catches it.
You are ready when you find every problem from the reports, not by searching the sheet.
Day 10: Final project
1.  Choose one real job and mask the files.
2.  Create the client folder and CLAUDE.md.
3.  Run /client-month from original files to print PDF.
4.  Open CHANGELOG.md and explain each line to the teacher.
5.  Restore an older version in front of the teacher, then return to the latest one.
6.  Write down the total time and compare it with doing the job by hand.
7.  List the next three jobs you want to turn into Skills.
One folder per client
Keep one main folder for the firm, and one folder inside it for each client. Always start Claude Code inside a single client’s folder, so work for different clients stays apart.
Firm
  CLAUDE.md                 rules for every client
  _Reference                laws, notices, blank checklists
  _Client-Template          copy this for each new client
  Client-A
    CLAUDE.md               facts and rules for this client
    01_Original             files as received, never edited
    02_Working              the Excel files Claude may edit
    03_Versions             numbered copies made before each change
    04_Documents            contracts, PDFs, workflow, checklists
    05_Final                approved files and print PDFs
    CHANGELOG.md            what changed, when, why, who checked
    .claude
      settings.json         blocked folders
      skills                methods used only for this client
Skills used for every client go in the personal skills folder, .claude/skills inside the user’s home folder. They then work in every folder on that computer.
Keep a second backup outside the firm folder, on a drive Claude Code is not using.
Which file format to use
Material    Keep as    Why
Working papers, statements, models    .xlsx    Keeps formulas, formats and print settings
Bank or software exports, long ledgers    .csv    Quick to read and compare, but holds one sheet and no formulas
Workflow, checklist, client notes    .md    Plain text that is easy for people and Claude to edit
Laws, notices, contracts    Original .pdf plus an .md extract    Claude reads the extract; the PDF remains the proof
Do not convert a finished workbook to CSV and back. The formulas, formats and print setup would be lost.
For each law or notice, record the source, issue date and section numbers at the top of the extract. Compare it with the PDF once before using it.
Writing CLAUDE.md
CLAUDE.md is a plain text file that Claude Code reads at the start of every session. It also reads the one in the folders above, so firm rules and client rules work together. Keep each file under 200 lines.
Firm file
# Firm rules
- Never edit files in 01_Original or 05_Final.
- Before changing any Excel file, save a numbered copy in 03_Versions.
- After each change, compare with the copy and list every changed cell:
  sheet, cell, old value, new value, reason.
- Use formulas for totals. Never type a calculated number.
- Never change a formula unless I ask for that change.
- If a figure is missing or unclear, stop and ask. Do not guess.
- Take tax rates and law only from _Reference. Name the file and section.
- Do not submit, send or delete anything.
Client file
# Client A
- Business: trading company. VAT registered.
- Fiscal year: Shrawan to Ashadh. Dates are in Bikram Sambat.
- Currency: NPR, no decimals. Show negatives in brackets.
- Main workbook: 02_Working/ClientA_Accounts.xlsx
- Sheet "TB" is input. Sheets "BS" and "PL" are formulas only.
- Workflow: 04_Documents/workflow.md
- Checklist: 04_Documents/checklist.md
- Bank balances must agree with the bank statement, to the rupee.
Longer rules belong in a checklist or a Skill. CLAUDE.md should only point to them.
Version control for Excel
The working method is simple: copy, change, compare, approve. Git is not required.
1.  Copy. Save the current file as ClientA_Accounts_v03_2026-12-22.xlsx in 03_Versions.
2.  Change. Claude edits only the file in 02_Working.
3.  Compare. Claude checks the new file against the copy, cell by cell, for both values and formulas.
4.  Report. Claude lists the changes and adds one line to CHANGELOG.md.
5.  Approve or go back. You accept the change, or restore the copy.
A change report looks like this:
Sheet    Cell    Before    After    Reason    Approved
TB    D14    45,000    54,000    Digits swapped; invoice 118    Yes
TB    D22    blank    12,500    Bank charge from statement    Yes
BS    F9    =SUM(F4:F8)    310,000    None given    No, restore
The third row is the kind of mistake this catches. A formula was replaced by a typed number, so the sheet looks right today and goes wrong next month.
Three limits to teach clearly
• Undo may not cover Excel. Claude Code has /rewind, but files changed only by commands or scripts are not tracked. Excel edits normally happen that way, so the saved copy is the real undo.
• CLAUDE.md is guidance, not a lock. Claude usually follows it, but it is not enforced.
• Blocking a folder is not complete protection. Rules in settings.json stop Claude’s own file tools, but not a script that opens files itself. That is why the outside backup matters.
To block edits to the original files, put this in .claude/settings.json:
{
  "permissions": {
    "deny": ["Edit(/01_Original/**)", "Edit(/05_Final/**)"]
  }
}
Asking for formulas in plain words
You do not need to write formulas in Claude Code. Say where the data is, what you want and where to put it.
Say this    Not this
“In BS cell F9, add up F4 to F8 with a formula”    “Fix the total”
“In column H, bring the party name from the Parties sheet using the code in column B”    “Link the sheets”
“Put the rate in cell F1 and make every row use that cell”    “Apply the rate”
“If nothing is found, show CHECK in red”    “Handle errors”
After Claude edits a workbook, open it in Excel and let it recalculate before trusting any figure. A file changed by a script can hold formulas whose results have not been worked out yet.
Printing and page breaks
Set up printing once as a Skill, then reuse it for every client. Claude can set all of these in the workbook:
• Paper size A4, portrait or landscape
• Print area, so notes and working columns stay out
• Fit to one page wide, with as many pages long as needed
• Page breaks between sections, never in the middle of a total or signature block
• Heading rows repeated on every page
• Footer with client code, sheet name, version and “Page 1 of 3”
• Margins wide enough for binding
Then check in this order:
1.  Ask Claude to export a PDF preview and list the page count for each sheet.
2.  Look for cut columns, ####, blank pages and a heading left alone at the bottom.
3.  Open File, then Print in Excel for the last look. Page breaks can shift between programs and printers.
4.  Save the approved PDF in 05_Final.
Skills to build
Skill    What it does    Built on
/save-version    Copies the workbook and updates the log    Day 5
/change-report    Compares two versions cell by cell    Day 5
/check-formulas    Finds errors, typed-over formulas and broken links    Day 6
/print-ready    Sets pages and exports a PDF preview    Day 7
/client-month    Runs the full monthly job with stops for approval    Day 8
The learner does not write code for these. On day 5, for example, the request is:
Create a personal Skill called change-report. It compares the workbook in 02_Working with the latest copy in 03_Versions. Check every sheet, and check values and formulas separately. Report sheet, cell, before, after and reason in a table. Warn me clearly if a formula became a typed number, or if a sheet, row or column was added or removed. Never edit either file. Test it on a practice file where I have changed three cells.
For general Excel, Word and PDF work, Anthropic publishes a document Skills package. It is offered as an example, so test it before relying on it.
When something goes wrong
1.  Stop. Press Esc and do not ask for another fix yet.
2.  Run /change-report to see exactly what changed.
3.  Restore the last good copy from 03_Versions.
4.  Write one line in CHANGELOG.md: what went wrong and which cells.
5.  Add a rule to CLAUDE.md or a check to the Skill, then try again.
Before day 1
[ ] A paid Claude plan. The free plan does not include Claude Code
[ ] Windows 10 (version 1809 or later) or macOS 13 or later, with at least 4 GB of memory
[ ] Claude Code, installed with the command on the official setup page
[ ] Python, with the openpyxl and pandas packages, for Excel work
[ ] LibreOffice, which is free, for recalculation checks and PDF previews
[ ] Permission from the employer to install these and to use Claude with client data
[ ] Two practice clients with made-up data
[ ] A backup drive or folder outside the firm folder
Working in the terminal does not keep data on the computer. What Claude Code reads is sent to Anthropic to be processed, so the data security rules from the 18-day course still apply.
