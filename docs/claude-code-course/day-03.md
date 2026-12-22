# Day 3. Write CLAUDE.md so you stop repeating yourself

Two hours. Back: [Day 2](day-02.md). Next: [Day 4](day-04.md).

## Watch it first

<div class="lesson-motion" data-scene="claude-code-day-03"></div>

## What you do by hand today

You explain the client's rules at the start of every conversation.

!!! tip "Start from a template"

    You can copy the finished files from [Templates](../templates.md).

## Steps with Claude

### Write the rules by talking

1.  Open Client-A in the terminal and start claude.
2.  Type:

    ```text
    I want a CLAUDE.md file for this client. Ask me 10 short questions about the client, the files, the number format and what you must never do. Ask one at a time.
    ```

3.  Answer in your own words.
4.  Type:

    ```text
    Write CLAUDE.md from my answers. Keep it under one page, with one rule per line.
    ```

5.  Open the file in Notepad. Change any line you do not like and save it.
6.  Type /clear, then ask:

    ```text
    What are your rules for this client?
    ```

    Claude should repeat them.
7.  Do the same in the Firm folder for the rules that apply to every client. The [Templates](../templates.md) page shows what both files can look like.

### Bring in your documents

1.  Put a law, workflow or checklist PDF in 04_Documents. If all clients use it, put it in _Reference.
2.  Type:

    ```text
    Read @04_Documents/[file name]. Make a text version ending in .md, with headings, section numbers and page numbers. Put the document name and issue date at the top. Do not shorten or reword it.
    ```

3.  Open both files and compare three sections.
4.  Type:

    ```text
    Add a line to CLAUDE.md saying when to use this file.
    ```

5.  To use files from _Reference, type:

    ```text
    /add-dir ../_Reference
    ```

## How to check

- [ ] After /clear, Claude repeats your rules.
- [ ] Three sections of the .md file agree with the PDF, word for word.
- [ ] CLAUDE.md is shorter than one page.

## What to save

- CLAUDE.md in the client folder and in the Firm folder.
- The .md file next to its PDF.

!!! success "You are ready when"

    Claude answers from your document and names the section.
