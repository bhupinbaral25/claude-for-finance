# Skill or agent?

Use the simplest thing that works. Most jobs need only a clear request or a Skill.

## Think of an office

| In Claude | In an office | What it is |
|---|---|---|
| CLAUDE.md | The office rules on the wall | Rules that everyone follows, every day |
| Skill | A written method in a folder | The steps for one job |
| Agent | A helper with one role | Works at a separate desk and brings back a report. Claude Code calls it a **subagent**. |
| Main Claude | The supervisor | Gives out the work, reads the reports and talks to you |
| You | The person who signs | Decides and approves |

A helper can follow a written method. In the same way, an agent can follow a Skill.

## Which one do I need?

```mermaid
flowchart TD
  A[I have a job] --> B{Will I do it again?}
  B -->|No, once| C[Just ask]
  B -->|Yes, same steps| D[Make a Skill]
  A --> E{Many files, or a second check?}
  E -->|Yes| F[Use an agent]
  A --> G{Several independent jobs?}
  G -->|Yes| H[Use several agents]
```

## Examples

| Job | Best choice | Why |
|---|---|---|
| Explain one formula | Just ask | It happens once |
| Turn bills into a table each month | Skill | Same steps, new files |
| Check a finished table against 80 bills | Agent | Many files, and a fresh pair of eyes |
| Read twelve bank statements | Several agents | Each file is a separate job |
| Decide a tax position | You | It needs your judgement |
| Send the report to the client | You | Your name is on it |

## Ask Claude to choose

```text
My job is: [describe the job in two sentences].
Should I just ask, make a Skill, use an agent or do it myself? Choose the simplest option that works.
Look at the Skills and agents I already have. Give me the reason in one line. Do not create anything.
```

## How to check your choice

- [ ] You can say in one line why it is a Skill or an agent.
- [ ] You did not already have one that does the job.
- [ ] Judgement and approval stay with you.

!!! success "You are ready when"

    You can look at five jobs from your week and say "ask", "Skill", "agent" or "me" for each one.

Next: [See the pattern, then write the Skill](pattern-to-skill.md).
