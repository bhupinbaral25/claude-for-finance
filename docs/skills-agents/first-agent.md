# Build your first agent

An agent is a helper with one job. Claude Code calls it a **subagent**. It works on its own and sends back a report.

## What an agent is

An agent is one text file. It has four parts:

| Part | What it says | Example |
|---|---|---|
| name | What you call it | `checker-agent` |
| description | What it does and when to use it | Compares finished work with the source files |
| tools | What it is allowed to do | Read files, search files |
| instructions | How to do the job and what to report | Check every row, list the problems, fix nothing |

## Where the file goes

| I want it for | Folder | On Windows |
|---|---|---|
| One client | `.claude/agents` in that client folder | `Firm\Client-A\.claude\agents` |
| All my work on this computer | `~/.claude/agents` | `C:\Users\[your user name]\.claude\agents` |

## The easy way: ask Claude to write it

1.  Start Claude Code in a practice client folder.
2.  Paste this:

    ```text
    Create an agent for this client only, in .claude/agents. Its one job is to list the files in a folder and tell me what each one contains.
    It may read files. It must not create, change or delete anything.
    Its report is a table: file name, type, what it contains, any problem.
    Show me the file before you save it.
    ```

3.  Read the file. Check the name, the tools and the instructions.
4.  Type `yes` when it is right.
5.  Test it:

    ```text
    Use the [file-lister] agent on the folder 01_Original/[2083-09]. Show me its report.
    ```

6.  Compare the report with File Explorer.

If Claude cannot find the new agent, type `exit` and start Claude Code again.

## Two ways to call an agent

**By name.** Write its name in a normal request:

```text
Use the checker-agent to compare 02_Working/[Bills_2083-09.xlsx] with the bills in 01_Original/[2083-09]/Bills. Show me its full report.
```

**With @.** Type `@`, start typing the name and pick the agent from the list. Then write the task. This makes sure that Claude uses that agent. You can also type the whole name:

```text
@agent-checker-agent Compare 02_Working/[Bills_2083-09.xlsx] with the bills in 01_Original/[2083-09]/Bills.
```

An agent often works in the background. You can wait, or type `/tasks` to look at it. If it needs your permission, the question appears in your main window with the name of the agent.

## Four things to understand

1.  **An agent does not see your conversation.** Give it the file names, the task and the result you want.
2.  **You get only its report.** It reads the files in its own space. Ask for the report you need, with counts and file names.
3.  **A checking agent should read, not edit.** Leave out the Edit and Write tools. But an Excel file needs a small command to open it, through Bash or PowerShell. A command could still change a file. So compare the files before and after, and keep your versions.
4.  **An agent can follow a Skill.** Add the Skill's name under `skills:` in its file. Then both use the same method.

## The tools, in simple words

| Tool | What it allows |
|---|---|
| Read | Open text, PDF and picture files |
| Glob, Grep | Find files by name, and find words in files |
| Write | Make new files, or replace a file |
| Edit | Change part of a file |
| Bash, PowerShell | Run commands. Needed for Excel files. Can also change files. |
| Skill | Use a saved method |

Give an agent the fewest tools that work.

## Agent builder prompt

```text
--8<-- "prompts/agent-builder.txt"
```

## How to check

- [ ] The agent has one job.
- [ ] You can explain each tool in its list.
- [ ] Its report names the files it read.
- [ ] A reading agent changed nothing. The dates and sizes of the files are the same.

!!! success "You are ready when"

    You have built one agent, called it by name and with @, and checked its report yourself.

Next: copy a finished one from [Ready agents](ready-agents.md).
