# Bringing Skills in

Where Skills live, how to install one safely, and how to change, share or remove it.

## Where a Skill lives

A Skill is a folder with a file called `SKILL.md` inside. The folder name is the command you type.

| I want it for | Put it here | On Windows |
|---|---|---|
| Every client | `~/.claude/skills/[name]/SKILL.md` | `C:\Users\[your user name]\.claude\skills\[name]\SKILL.md` |
| One client only | `.claude/skills/[name]/SKILL.md` in that client folder | `Firm\Client-A\.claude\skills\[name]\SKILL.md` |

The sign `~` means your own user folder.

**To open your personal folder:** press ++windows+r++, type `%USERPROFILE%\.claude` and press ++enter++. Open **skills**. If it is not there, create it.

If the same name is in both places, Claude Code uses the personal one.

## Add a Skill for every client

1.  Open your personal **skills** folder.
2.  Make a new folder with the Skill's name, such as `match-lists`.
3.  Open Notepad and paste the text of the Skill.
4.  Choose **File**, then **Save as**. Choose **All files**. Name it `SKILL.md`. Save it in the new folder.
5.  In Claude Code, type `/skills`. The name should be in the list.

If it is not there, type `/reload-skills`. If that does not help, type `exit` and start again.

## Add a Skill for one client

Do the same, but use the `.claude\skills` folder inside that client folder. Then start Claude Code in that client folder. Use this for a method that only this client needs.

## Move a Skill from the Claude app to Claude Code

**The easy way.** If you sign in to Claude Code with the same Claude account, it can load your Skills by itself.

1.  Close Claude Code and start it again.
2.  Type `/skills`.
3.  Look for the group **claude.ai sync**.

Change such a Skill in the Claude app, not on your computer. A later sync can overwrite changes you make to the copy on your computer.

**By hand.** Use this if it is not in the list.

1.  In the Claude app, click **Plugins** in the left menu. Some accounts show **Customize**, then **Skills**.
2.  Open your Skill and look for a download choice.
3.  Open the zip file in your Downloads folder. Choose **Extract all**.
4.  Check that you see a folder with `SKILL.md` inside.
5.  Copy that folder into your personal **skills** folder.
6.  Type `/skills` in Claude Code.

!!! note "Not confirmed"

    The help pages describe uploading and sharing a Skill. We could not confirm the exact name of the download button. If you cannot find it, open the Skill in the app, copy its text and use the Notepad steps above.

**The other way round.** To use a Skill from this site in the Claude app, download its zip file from [Skill ideas](skill-ideas.md#download-one-skill). Click **Plugins**, **Add**, then **Upload plugin**. If you still see **Customize**, open **Skills**, click **+**, then **Create skill**, then **Upload a skill**.

## Check a Skill before you install it

!!! danger "Never install a Skill you have not checked"

    A Skill is a set of instructions that Claude will follow on your files. It can also contain scripts that run on your computer. A bad one could change, delete or send your data. Install only from people and firms you trust.

```text
--8<-- "prompts/check-skill.txt"
```

Then open `SKILL.md` in Notepad and read it yourself. It should sound like instructions to a junior. If you cannot understand a part, do not install it.

## Install from a trusted source

A **plugin** is a package that can hold several Skills and agents. A **marketplace** is a list of plugins.

1.  In Claude Code, type:

    ```text
    /plugin
    ```

2.  On the **Discover** tab, type to search. The first list comes from Anthropic.
3.  Press ++enter++ on a plugin to open its details. Read what it adds.
4.  Install it only if you trust it and need it.
5.  Look at the **Installed** tab to see that it is there.

Another marketplace is made by someone else. Ask your IT team before you add one. Plugins can update themselves later, so a plugin you checked today can change.

## Update a Skill

```text
Open my personal Skill [match-lists]. I want this change: [ask me for the date limit every time].
Show me the old and new wording. Save it only after my yes. Keep a copy of the old text in a file called SKILL_old.txt in the same folder.
```

Test it on a practice file after each change.

## Share a Skill

1.  Read it once more. Remove client names, amounts and file paths.
2.  Right-click the Skill's folder. Choose **Compress to**, then **ZIP file**. On Windows 10, choose **Send to**, then **Compressed (zipped) folder**.
3.  Give the zip file to your colleague. They should check it with the prompt above.

On Team and Enterprise plans, you can also share a Skill inside the Claude app, if your firm allows it.

## Remove a Skill

1.  Open the **skills** folder.
2.  Move the Skill's folder to another place, such as your Desktop. This is safer than deleting it.
3.  Type `/skills` and check that it is gone.

To remove a plugin, type `/plugin`, open the **Installed** tab, choose the plugin and choose to uninstall it.

## How to check

- [ ] `/skills` shows the Skill.
- [ ] You read SKILL.md and understood every line.
- [ ] It worked on a practice file.
- [ ] Your original files did not change.

!!! success "You are ready when"

    You can check, install, update and remove a Skill without help.
