# Templates

Copy these files into your folders. Change the parts in [square brackets]. The [folder script](folder-script.md) already makes a short version of most of them.

[Download all templates](downloads/client-templates.zip){ .md-button download="client-templates.zip" }

## How to save a template

1.  Click the copy button.
2.  Open Notepad and press ++ctrl+v++.
3.  Change the parts in [square brackets].
4.  Choose **File**, then **Save as**. Next to **Save as type**, choose **All files**.
5.  Type the exact name shown below, such as `CLAUDE.md`.

!!! tip "Or let Claude do it"

    Paste the template into Claude Code and add: "Save this as CLAUDE.md in this folder. Ask me for each part in square brackets. If the file exists, show me the difference first."

## Where each file goes

| File | Folder | What it is for |
|---|---|---|
| CLAUDE.md for the firm | Firm | Rules for every client |
| CLAUDE.md for a client | Client-A | Facts and rules for one client |
| workflow.md | Client-A, 04_Documents | The steps of the monthly job |
| checklist.md | Client-A, 04_Documents | What to check |
| STATUS.md | Client-A | Where you stopped |
| CHANGELOG.md | Client-A | What changed and why |
| settings.json | Client-A, .claude | Manual mode and blocked folders |

Claude Code reads the CLAUDE.md in the client folder and also the ones in the folders above it. The firm rules and the client rules work together. Keep each file under 200 lines. Longer rules belong in a checklist or a Skill.

## CLAUDE.md for the firm

```markdown
--8<-- "templates/CLAUDE-firm.md"
```

## CLAUDE.md for a client

```markdown
--8<-- "templates/CLAUDE-client.md"
```

## workflow.md

```markdown
--8<-- "templates/workflow.md"
```

## checklist.md

```markdown
--8<-- "templates/checklist.md"
```

## STATUS.md

```markdown
--8<-- "templates/STATUS.md"
```

## CHANGELOG.md

```markdown
--8<-- "templates/CHANGELOG.md"
```

## settings.json

```json
--8<-- "templates/settings.json"
```

This file does two things. It starts Claude Code in manual mode, so that Claude asks before it changes files. It also stops Claude's own editing tools in 01_Original and 05_Final. A script can still change those files, so keep a backup outside the Firm folder.

## How to check

1.  Open the client folder in the terminal and start Claude Code.
2.  Paste this:

    ```text
    What are your rules for this client? Which folders may you not edit? Do not change anything.
    ```

3.  Claude should repeat your rules and name 01_Original and 05_Final.
