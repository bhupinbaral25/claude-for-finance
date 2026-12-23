# I forgot how to

Find the job. Copy the line. Go back to work. Commands that start with `/` need the [Skills](skills.md) installed.

Press ++ctrl+f++ to search this page.

## Start with Claude

| I want to... | Copy this | Full lesson |
|---|---|---|
| Open Claude Code in a folder | Right-click in the folder, **Open in Terminal**, then `claude` | [Start here](start-here.md#open-a-folder-in-the-terminal) |
| Make Claude ask before it changes files | Press ++shift+tab++ until you see **manual mode on** | [Start here](start-here.md#check-that-claude-asks-before-it-changes-files) |
| Start a new project | Paste the master blueprint, choose 1 | [Master blueprint](blueprint.md#1-new-client-or-project) |
| Join a project midway | Paste the master blueprint, choose 2 | [Master blueprint](blueprint.md#2-joining-a-project-midway) |
| Make a client folder | Double-click New-Client.bat | [Folder script](folder-script.md) |
| Start a new month | `We are starting a new month: [2083-10]. Read CLAUDE.md, STATUS.md and workflow.md, then tell me what to put in each folder.` | [Prompt](prompts.md#start-a-new-month) |
| Continue from yesterday | `Read STATUS.md and CHANGELOG.md. Tell me what is done, what is pending and the next step. Do not change anything.` | [Prompt](prompts.md#continue-from-yesterday) |
| Stop for today | `I am done for today. Update STATUS.md with done, pending, questions and next step.` | [Prompt](prompts.md#end-todays-work) |
| Stop Claude now | Press ++esc++ | [When something goes wrong](when-something-goes-wrong.md) |
| Go back to an old conversation | `/resume` | [Start here](start-here.md#keys-to-remember) |

## Excel and bills

| I want to... | Copy this | Full lesson |
|---|---|---|
| Turn bills into Excel | `/bills-to-excel` | [Day 6](claude-course/day-06.md) |
| Save a version | `/save-version` | [Code day 5](claude-code-course/day-05.md) |
| See what changed | `/change-report` | [Code day 5](claude-code-course/day-05.md) |
| Go back to an old version | `Show me the versions of [Accounts.xlsx] in 03_Versions. I want to restore version [2]. Save the current file first.` | [Prompt](prompts.md#restore-a-version) |
| Change one cell | `In sheet [TB], change [D14] from [45,000] to [54,000]. Save a version first. Touch nothing else.` | [Code day 4](claude-code-course/day-04.md) |
| Add a formula | `In [Summary B2], show [the total for each party] with a formula. Do not type totals. Explain it to me.` | [Code day 6](claude-code-course/day-06.md) |
| Check formulas | `/check-formulas` | [Code day 6](claude-code-course/day-06.md) |
| Match two lists | `/match-lists` | [Day 11](claude-course/day-11.md) |
| Fill a report template | `/fill-report` | [Day 12](claude-course/day-12.md) |
| Combine monthly files | `/combine-months` | [Day 9](claude-course/day-09.md) |
| Clean a messy sheet | `/clean-sheet` | [Day 8](claude-course/day-08.md) |
| Print without cut columns | `/print-ready` | [Code day 7](claude-code-course/day-07.md) |

## Documents and safety

| I want to... | Copy this | Full lesson |
|---|---|---|
| Ask a long document a question | `/ask-document` | [Day 14](claude-course/day-14.md) |
| Hide client details in a file | Work on a copy. Press ++ctrl+h++ and replace the names | [Data security](security.md#mask-a-file) |
| Turn off model training | **Settings**, **Privacy**, **Help improve our AI models** | [Data security](security.md#privacy-settings) |
| Draft an email | `Draft an email to [the client] about [points]. Do not send it.` | [Prompt](prompts.md#draft-an-email) |
| Give Claude my rules | Fill in CLAUDE.md | [Templates](templates.md#claudemd-for-a-client) |

## Skills and agents

| I want to... | Copy this | Full lesson |
|---|---|---|
| Decide between a Skill and an agent | Same steps each time: Skill. Many files or a second check: agent | [Skill or agent?](skills-agents/skill-or-agent.md) |
| See my Skills | `/skills` | [Skills](skills.md) |
| Turn a job into a Skill | `Turn the job we just finished into a personal Skill called [name]. Show me the text first.` | [Pattern to Skill](skills-agents/pattern-to-skill.md) |
| Install a Skill | Check it first, then copy its folder to `.claude\skills` | [Bringing Skills in](skills-agents/bringing-skills-in.md) |
| Fix a missing Skill | `/reload-skills` | [When something goes wrong](when-something-goes-wrong.md#find-your-problem) |
| Call an agent | `Use the checker-agent to compare [file] with [source files]. Show me its full report.` | [First agent](skills-agents/first-agent.md#two-ways-to-call-an-agent) |
| Get a second check | `Use the checker-agent. Do not fix anything.` | [Ready agents](skills-agents/ready-agents.md#checker-agent) |
| Run the month with a team | `/month-end-team` | [Agents together](skills-agents/agents-together.md#the-month-end-team-skill) |

## Claude in Chrome

| I want to... | Copy this | Full lesson |
|---|---|---|
| Give Claude a tab | Drag the tab into Claude's coloured group. Then: `Which tabs can you see? Do not click anything.` | [The right tab](chrome/tabs.md) |
| Remove a tab | Drag it out of the group, or right-click it and choose **Remove from group** | [The right tab](chrome/tabs.md#steps) |
| Change the approval mode | Click the menu on the message box and choose **Manually approve** | [Set it up](chrome/setup.md#choose-the-approval-mode) |
| Fill in the blueprint | Type in the form and copy the finished prompt | [Blueprint](chrome/blueprint.md#fill-in-the-form) |
| Save a prompt | `Turn the job we just finished into a Skill called [name]. Show me the text before you save it.` | [Save and repeat](chrome/save-and-repeat.md) |
| Stop Claude | Press **Stop** in the panel. Then close the tab. | [Stay safe](chrome/safety.md#hidden-instructions) |
