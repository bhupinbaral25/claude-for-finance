# Master blueprint

This is the one prompt to remember. Paste it into Claude Code at any time. It asks what you need, shows you a plan and does nothing until you say yes.

## How to use it

1.  Open the project folder in the terminal. See [Start here](start-here.md#open-a-folder-in-the-terminal).
2.  Type `claude` and press ++enter++.
3.  Check that the line under the message box says **manual mode on**. If not, press ++shift+tab++ until it does.
4.  Copy the prompt below with the copy button. Paste it and press ++enter++.
5.  Answer one question at a time. You can say "I don't know".
6.  Read the plan. Type `yes` only when it is right.

## The prompt

```text
--8<-- "prompts/master-blueprint.txt"
```

## Which number do I choose?

### 1. New client or project

Choose this when you have files but no tidy folder. Claude asks about the job, then builds the folders, the rules and the checklist.

**You should see:** about twelve questions, a one-page plan and the words "Shall I build this?"

### 2. Joining a project midway

Choose this when someone else started the work. Claude first looks at every file without changing anything. It then shows you what is finished, what is pending and which files look like copies.

**You should see:** a status report before any plan. Old files stay where they are. Claude makes copies in the new folders.

!!! warning "Check the latest file yourself"

    A file called "final" is not always the final one. Ask the person who worked on it before, or compare it with the file that was sent.

### 3. New month for an existing client

Claude reads the rules and the workflow. It asks only what is different this month.

### 4. Coming back after a break

Claude reads STATUS.md and CHANGELOG.md. It tells you what was done last, what is pending and the next step.

### 5. Fixing a mistake

Claude compares the file with the last good version. It shows every difference before it suggests a fix. See also [When something goes wrong](when-something-goes-wrong.md).

## How to check the result

- [ ] The new folders are there, and your old files have not moved.
- [ ] CLAUDE.md says what you told Claude, in one page.
- [ ] workflow.md has your steps in the right order.
- [ ] The plan says why each part is a Skill, an agent or your own work.
- [ ] Nothing was created before you said yes.

!!! success "You are ready when"

    You can start or continue any project by pasting this prompt and answering its questions.
