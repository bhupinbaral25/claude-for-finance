# Day 1. Install it and have a first conversation

Two hours. Back: [Course overview](index.md). Next: [Day 2](day-02.md).

## Watch it first

<div class="lesson-motion" data-scene="claude-code-day-01"></div>

## What you do by hand today

You open each file by double-clicking it and do everything with the mouse.

!!! warning "Check the mode first"

    Look at the line under the message box. It must say **manual mode on**. New versions of Claude Code can start in auto mode, which asks you less often. Press ++shift+tab++ until you see manual mode. The folder script on this site sets manual mode for you.

## Steps with Claude

### Install

1.  Press the Windows key + X and choose Terminal or Windows PowerShell. On a Mac, press Cmd + Space, type Terminal and press Enter.
2.  A window with a blinking cursor opens. You type a line, then press Enter.
3.  Open the [official beginner guide](https://code.claude.com/docs/en/terminal-guide) and copy the install line for your computer. The same line is on [Start here](../start-here.md).
4.  Paste it in the window and press Enter. Nothing seems to happen for a while, so wait.
5.  When it says the installation succeeded, close the window and open a new one.
6.  Type claude and press Enter. Your browser opens, so sign in there.

### First conversation

1.  Close Claude Code by typing exit.
2.  Create a folder called Practice with two or three practice files in it.
3.  Open that folder in File Explorer, right-click an empty space and choose Open in Terminal. If you do not see it, click the address bar, type powershell and press Enter. On a Mac, type cd, a space, drag the folder into the window and press Enter.
4.  Type claude and press Enter. If it asks whether you trust this folder, check the name and accept.
5.  Type:

    ```text
    What files are in this folder? Do not change anything.
    ```

6.  Type:

    ```text
    Check whether Python, openpyxl, pandas and LibreOffice are installed. Tell me what is missing. Ask me before installing anything.
    ```

7.  Claude Code asks before it runs or changes something. Read the question, then choose Yes or No with the arrow keys.

### Keys to remember

| Key or word | What it does |
|---|---|
| Esc | Stops Claude |
| @ | Lets you pick a file by name |
| / | Shows Skills and commands |
| Shift + Tab | Changes mode, such as Plan mode |
| /clear | Starts a fresh conversation |
| /resume | Returns to an earlier conversation |
| exit | Closes Claude Code |

## How to check

- [ ] Claude lists the same files that you see in File Explorer.
- [ ] No file in the folder has changed.
- [ ] You know which programs are missing.

## What to save

- The words you type to start: open the folder, open the terminal, type claude.
- A note of the programs you still need.

!!! success "You are ready when"

    You can open a folder, start Claude Code, ask a question and close it without notes.
