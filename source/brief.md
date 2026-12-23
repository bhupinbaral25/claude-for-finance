Build a complete MkDocs website and prepare it for GitHub Pages. Work in this folder. Follow every section below.

## 1. WHO IT IS FOR
A finance professional on Windows in a CA firm, VC firm or company finance team. She already knows finance, so do not teach finance principles. Teach only how to do her daily work with Claude and Claude Code and save time. She is not a programmer. She will return to this site whenever she forgets something and copy what she needs.

## 2. ASK ME FIRST
Ask these one at a time, then show me a short plan and wait for my approval:
1. Site name and GitHub repository name?
2. Public or private repository? Warn me that a GitHub Pages site is normally public even when the repository is private, and that private repositories need a paid GitHub plan for Pages.
3. English only, or English with short Nepali explanations?
4. Is there a "source" folder with my existing course notes? If yes, use that text as the main content and do not shorten it.

## 3. WRITING RULES
- Simple words, short sentences, one action per numbered step.
- Say exactly what to click, what to type and what she should see next.
- Every prompt, template and script goes in its own code block with a copy button.
- Mark the parts she must change in [square brackets].
- Each lesson has: what you do by hand today, steps with Claude, how to check, what to save, "You are ready when".
- Do not use em dashes or double hyphens in the text. Commands that need them are fine.
- Never include real client names, PAN, account numbers or passwords.
- Check Claude and Claude Code features against the official docs (code.claude.com/docs and support.claude.com). Do not invent buttons or commands. Mark anything you could not confirm.

## 4. SITE PAGES
1. Home: large links for "Start a new project", "I am joining midway", "I forgot how to...", "Copy a prompt", "Download the folder script".
2. Start here: installing Claude Code on Windows, opening a folder in the terminal, basic keys (Esc, @, /, Shift+Tab, /clear, /resume, exit).
3. Master blueprint: the prompt in section 5.
4. Folder script: section 6.
5. Prompt library: section 7.
6. Skills: section 8.
7. Templates: CLAUDE.md for the firm, CLAUDE.md for a client, workflow.md, checklist.md, STATUS.md, CHANGELOG.md.
8. Claude course, 18 days: section 9.
9. Claude Code course, 10 days: section 10.
10. Excel guide: editing safely, formulas in plain words, versions, printing, page breaks, preview.
11. Data security: what to share, what to mask, what never to upload, privacy settings.
12. I forgot: a table with "I want to...", "Copy this", "Full lesson".
13. When something goes wrong: stop, report changes, restore, log it, add a rule.

## 5. MASTER BLUEPRINT PROMPT
Write one complete prompt that she can copy into Claude Code at any time. It must make Claude do this:

A. Ask one question at a time, in simple words, and wait for each answer. Offer choices where possible. Accept "I don't know" and suggest a safe default. Change nothing until she approves the plan.

B. First ask which situation she is in:
  1. New client or project
  2. Joining a project that has already started
  3. New month for an existing client
  4. Coming back after a break
  5. Fixing a mistake

C. General questions: her role and type of firm; the job and its final result; who will read it; files she has and their types; software they come from; how often the job repeats; deadline; date format (BS or AD), currency and number format; her normal steps; what Claude must never change; who approves the work; whether the files are masked and she has permission to use them with Claude.

D. Extra questions when joining midway: what is finished; what is pending; who worked on it before; which file is the latest correct version; what has already been sent to the client; known problems; what must not be touched. Then Claude must list all files in read-only mode, find duplicates and unclear versions, and write a status report before doing anything. It must copy files into the new structure and never move, rename or delete the old ones.

E. When coming back: read CLAUDE.md, STATUS.md and CHANGELOG.md, then say what was done last, what is pending and the next step.

F. Show a one-page summary and plan. Ask "Shall I build this?"

G. After approval: create the folders, CLAUDE.md, workflow.md, checklist.md, STATUS.md, CHANGELOG.md and .claude/settings.json, and create any missing Skills. Never overwrite an existing file without asking.

H. Do the work one stage at a time. Before each Excel change, save a version. After it, report the changes and wait for approval.

I. At the end of each session, update STATUS.md with done, pending, questions and next step.

## 6. WINDOWS FOLDER SCRIPT
Create New-Client.bat, which she double-clicks. It asks for a client code (such as Client-A) and a month (such as 2083-09), then creates this beside itself:

Firm
  _Reference
  Client-A
    01_Original
      2083-09
        Bills
        Bank
        Other
    02_Working
    03_Versions
    04_Documents
    05_Final
    .claude
      settings.json
    CLAUDE.md
    STATUS.md
    CHANGELOG.md

Rules for the script:
- Accept only letters, numbers and hyphens. Explain politely and ask again if the input is wrong.
- Never delete or overwrite anything. Running it again with a new month only adds that month.
- Work from paths that contain spaces.
- Fill CLAUDE.md with the basic rules and make settings.json deny edits to 01_Original and 05_Final.
- Open the new Bills folder at the end so she can drag her bills in.
- Use plain batch with Windows line endings and no administrator rights.
- Put the file in the site as a download, and also show its full text with a copy button and steps for saving it from Notepad.
- Test it if this computer runs Windows: first run, second run, new month, wrong input. If it does not, tell me clearly that it is untested.

Then write the full bills walkthrough: double-click the script, type client and month, drop the bills into Bills, open the client folder in the terminal, start claude, paste the bills prompt, check the rows marked UNCLEAR, find the finished Excel file in 02_Working.

## 7. PROMPT LIBRARY
Write a ready prompt for each:
- Bills or photos to Excel, with duplicates and unclear rows marked
- Combine monthly Excel or CSV files
- Clean a messy sheet
- Match two lists: matched, only in file 1, only in file 2, needs my decision
- Fill a report template from data
- Change exact cells in a workbook
- Add a formula using plain words
- Save a version, report changes, restore a version
- Set up printing and page breaks, and make a PDF preview
- Turn a law or contract PDF into an .md file with section and page numbers
- Ask a document a question and get the page number
- Draft an email, meeting minutes or a working paper
- Turn a sheet into a one-page report
- Start a new month, continue from yesterday, end today's work
- Turn the finished job into a Skill

## 8. SKILLS
Give the full SKILL.md for each, plus one prompt that installs them all in her personal skills folder:
- bills-to-excel
- save-version: numbered, dated copy in 03_Versions, never overwrite, update CHANGELOG.md
- change-report: compare every sheet with the last version; show sheet, cell, before, after, reason; warn if a formula became a typed number or a row, column or sheet was added or removed
- check-formulas: report only, do not fix
- print-ready: A4, one page wide, repeated headings, page numbers, page breaks, PDF preview, list of problem pages
- match-lists
- fill-report
- client-month: runs the whole job and stops for approval after each stage

Explain these limits clearly:
- /rewind does not reliably undo Excel files changed by scripts, so the saved version is the real undo.
- CLAUDE.md is guidance, not a lock.
- Deny rules do not stop a script that opens files itself, so keep a backup outside the firm folder.
- Close the workbook in Excel before Claude edits it, and reopen it afterwards to recalculate.
- Do not convert a finished workbook to CSV and back, because formulas and print settings are lost.

## 9. CLAUDE COURSE: 18 DAYS, 2 HOURS EACH
One page per day, with full steps and prompts:
1 Set up Claude and do one small job. 2 Privacy settings and masking. 3 Writing a clear request. 4 One project per client. 5 Review 1. 6 Bills and PDFs to Excel. 7 Save the method as a Skill. 8 Claude inside Excel. 9 Connect a folder. 10 Review 2. 11 Match two lists. 12 Fill a report template. 13 Letters, notes and working papers. 14 Questions to long documents. 15 Review 3. 16 Reports and slides. 17 Connect email and schedule a task. 18 Final project.
Class rhythm: 10 minutes recall, 30 demonstration, 50 practice, 20 checking, 10 saving.
Add a table showing the same steps with files from a CA firm, a VC firm and a company finance team.

## 10. CLAUDE CODE COURSE: 10 DAYS, 2 HOURS EACH
One page per day, with full steps and prompts:
1 Install and first conversation. 2 Folder script and client folder. 3 CLAUDE.md and turning PDFs into .md files. 4 Change numbers in Excel and add CSV rows. 5 Versions, change reports and restore. 6 Review 1 and formulas in plain words. 7 Printing, page breaks and preview. 8 Run a full client job. 9 Review 2: recover from four planted mistakes. 10 Final project.

## 11. TECHNICAL SETUP
- Use mkdocs 1.6.1 and mkdocs-material 9.7.7, pinned in requirements.txt. Do not use MkDocs 2.
- Turn on search, code copy buttons, navigation tabs, light and dark mode, admonitions, content tabs, task lists and Mermaid. Make it work well on a phone.
- Add .gitignore, README.md with update steps, and a GitHub Actions workflow that builds with strict mode and deploys to GitHub Pages.
- Use one Mermaid diagram for the work cycle: put files in, Claude drafts, check, approve, save.

## 12. HOW TO WORK
1. Build in this order: setup, blueprint, script, prompts, Skills, templates, Claude Code course, Claude course, other pages.
2. Write every page in full. No placeholders, "coming soon" or "same as above".
3. Run a strict build and fix every warning and broken link.
4. Test the master blueprint in a temporary folder with made-up answers, once for a new client and once for joining midway. Fix what fails.
5. Search all files for real names, account numbers and secrets.
6. Start the local preview, give me the address and list anything unconfirmed or untested.
7. Wait for my approval. Then commit, create the repository if needed, push, tell me how to set Pages to GitHub Actions, and give me the final link.

Start with section 2.
