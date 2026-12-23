Add the following to the site plan and build it in the same style. It extends the earlier sections and removes nothing.

## 13. SKILLS AND AGENTS FOR FINANCE WORK

### 13.1 Page: Skill or agent?
Explain in simple words, with a small office comparison:
- CLAUDE.md = the office rules everyone follows.
- Skill = a written method for one job.
- Agent (called a subagent in Claude Code) = a helper with one role, working separately and reporting back.
- Main Claude = the supervisor who gives out work and talks to you.
Add a Mermaid decision chart:
- Do it once: just ask.
- Repeat the same steps: make a Skill.
- A separate job with many files, or a second pair of eyes: use an agent.
- Several independent jobs: use several agents.

### 13.2 Page: See the pattern, then write the Skill
Teach how to notice work that should become a Skill:
- I did it three times or more.
- I gave Claude the same correction twice.
- The steps stay the same and only the files change.
- I can say what a correct result looks like.

Give a one-page pattern sheet to copy: name, when to use it, files needed, steps, rules, output, checks, when to stop and ask me, common mistakes.

Then show five steps with prompts: do the job once, correct it, ask Claude to list the pattern, turn it into a Skill, test it on new files.

Write a "Find my patterns" prompt. It asks about her week one question at a time, lists repeated jobs, ranks them by time saved and risk, and suggests which should be a Skill, an agent or stay manual.

Write a "Skill builder" prompt. It interviews her using the pattern sheet, shows the draft, creates the Skill after approval, and tests it with a normal file, a messy file and a file with something missing.

### 13.3 Page: Bringing Skills in
Show step by step how to:
- Keep a Skill for every client in ~/.claude/skills/<name>/SKILL.md, and explain where that is on Windows.
- Keep a Skill for one client in .claude/skills/<name>/SKILL.md inside that client folder.
- Move a Skill made in the Claude app into Claude Code by downloading it and placing it in the right folder.
- Install a Skill or plugin from a trusted source.
- Check, update, share and remove a Skill.
Include a prompt that reads a downloaded Skill and explains what it does, which files it touches and whether it runs scripts, before it is installed. Warn her never to install one she has not checked.

### 13.4 Page: Skill ideas
A table with job, Skill name, files in, result out, and what she must check. Cover at least 25 ideas across:
- Bills, receipts and expense claims
- Matching and comparing lists
- Excel cleaning, formulas, versions and printing
- Report templates and month-end packs
- Working papers, checklists and client queries
- Emails, minutes and follow-ups
- Laws, contracts and notices
- VC work: pitch deck summary, data room index, portfolio update, investment memo draft
Mark each one Easy, Medium or Advanced, and give full SKILL.md files for the ten most useful.

### 13.5 Page: Build your first agent
Explain that an agent is a text file with a name, a description, the tools it may use and its instructions. Show both locations: .claude/agents for one client folder and ~/.claude/agents for all work on this computer.

Teach the easy way first: ask Claude to write the agent, read it, then test it. Show how to call it by name and with @.

Explain clearly:
- An agent does not see the main conversation, so give it the file names, the task and the result you want.
- It sends back only its report.
- A checking agent should be allowed to read but not edit. Explain that access to shell commands could still let it change files.
- An agent can be given Skills to follow.

Write an "Agent builder" prompt that asks: what is its one job, which files it may read, what it may change, which Skill it follows, what its report looks like, and when it must stop.

### 13.6 Page: Ready agents
Give a complete, copyable file for each, with the fewest tools it needs:
- intake-agent: lists new files, finds duplicates, missing and unreadable files
- bills-agent: follows bills-to-excel and creates a draft table
- matching-agent: follows match-lists and separates items that need a decision
- report-agent: follows fill-report
- document-agent: answers from supplied documents with page numbers
- checker-agent: compares results with the source files and reports problems without fixing them
- print-agent: follows print-ready and reports page problems
Add one prompt that installs them all after showing her the list.

### 13.7 Page: Several agents working together
Show three patterns, each with a Mermaid diagram, an example and a full prompt:
1. One after another: intake, bills, matching, report, checker.
2. At the same time: one agent per month or document, each saving its own file, then main Claude combines them.
3. Maker and checker: one agent prepares, another checks, and main Claude shows her the differences.

Build a Skill called month-end-team that runs the first pattern:
- Main Claude is the supervisor.
- Save a version before any change.
- Stop for her approval after each stage.
- Each agent writes a short report into 04_Documents/Agent-Reports.
- Update STATUS.md and CHANGELOG.md at the end.

Rules to explain:
- Never let two agents edit the same workbook at the same time.
- Start with two agents and add more only when needed.
- More agents use more of the plan's usage limit.
- An agent saying "checked" is not approval. She approves.
- Keep each client in a separate folder and session.

Mention agent teams only in a short "Advanced" box: they are experimental, off by default, use more tokens, and are not needed for this course.

### 13.8 Add to the master blueprint
After understanding her work, the blueprint must suggest which parts should be a Skill, an agent or done by her, and explain why in one line each. It must ask for approval before creating them. It must reuse existing Skills and agents, and use the simplest option that works.

### 13.9 Add three days to the Claude Code course
- Day 11: Find patterns and build two Skills from her own work.
- Day 12: Build one working agent and one checker agent.
- Day 13: Join them into month-end-team, run it for two practice clients, and recover from one planted mistake.
Give each day full steps, prompts, checks and "You are ready when".

### 13.10 Test before showing me
- Check the current format in code.claude.com/docs/en/skills and code.claude.com/docs/en/sub-agents.
- Test every Skill and agent with made-up files, including a messy file.
- Confirm that checker-agent changes nothing by comparing the files before and after.
- Run month-end-team from start to finish and confirm that it stops for approval.
- Give me a table of what passed, what failed and what was not tested.
- Add these pages to the menu, the home page and the "I forgot" table.
