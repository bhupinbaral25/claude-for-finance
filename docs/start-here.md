# Start here

This page helps you install Claude Code on Windows, open a folder and learn the few keys you need. It takes about 30 minutes, and you do it once.

## Before you install

- [ ] You have a paid Claude plan. The free plan does not include Claude Code.
- [ ] You have Windows 10 (version 1809 or later) or Windows 11, with at least 4 GB of memory.
- [ ] You have permission from your employer to install it.

## Install Claude Code on Windows

1.  Press ++windows+x++. Choose **Terminal** or **Windows PowerShell**.

    A window with a blinking cursor opens. The line should start with `PS`.

2.  Copy this line:

    ```powershell
    irm https://claude.ai/install.ps1 | iex
    ```

3.  Click in the window. Press ++ctrl+v++, then ++enter++.

    Nothing seems to happen for a while. Leave the window open and wait.

4.  Wait for the words **Claude Code successfully installed!**
5.  Close the window. Open a new one in the same way.
6.  Type this and press ++enter++:

    ```text
    claude
    ```

    Your browser opens.

7.  Sign in with your Claude account. Then go back to the window.

??? question "It says 'irm' is not recognized"

    You are in the other Windows window, called CMD. Close it. Press ++windows+x++ and choose **Windows PowerShell**. Then try again from step 2.

??? question "It says 'claude' is not recognized"

    Close the window and open a new one. If it still fails, follow "claude is not recognized" in the [official guide](https://code.claude.com/docs/en/terminal-guide).

??? question "It says that 32-bit Windows is not supported"

    You may have opened **Windows PowerShell (x86)**. Close it and open the one without (x86).

## Install the helpers for Excel and printing

Claude Code uses these free programs: Python with openpyxl and pandas for Excel files, and LibreOffice for PDF previews. Let Claude check what you have.

1.  Start Claude Code, as in step 6 above.
2.  Paste this:

    ```text
    Check whether Python, openpyxl, pandas and LibreOffice are installed on this computer. Tell me what is missing and what each one is for. Ask me before installing anything.
    ```

3.  Read the answer. Say yes only if your employer allows it.

## Open a folder in the terminal

Always start Claude Code from inside one client's folder. It then works with that client's files.

1.  Open the client folder in File Explorer.
2.  Right-click an empty space. Choose **Open in Terminal**.

    If you do not see it, click the address bar, type `powershell` and press ++enter++.

3.  Check the folder name at the start of the line.
4.  Type `claude` and press ++enter++.
5.  If it asks whether you trust this folder, check the name. Then accept.

## Check that Claude asks before it changes files

New versions of Claude Code can start in **auto mode**. In that mode Claude asks you less often. For client work, use **manual mode**, so that Claude asks first.

1.  Look at the line under the message box.
2.  If it does not say **manual mode on**, press ++shift+tab++ until it does.

The [folder script](folder-script.md) and the [settings.json template](templates.md#settingsjson) set manual mode for each client folder.

When Claude asks for permission, read what it wants to do. Move with the arrow keys and press ++enter++. Choose **Yes** for one action. Avoid the choices that say "don't ask again" or "switch to auto mode" when you work with client files.

## Keys to remember

| Key or word | What it does |
|---|---|
| ++esc++ | Stops Claude |
| `@` | Lets you pick a file or an agent by name |
| `/` | Shows Skills and commands |
| ++shift+tab++ | Changes the mode: manual, accept edits, plan, and auto if you have it |
| `/clear` | Starts a fresh conversation |
| `/resume` | Returns to an earlier conversation |
| `exit` | Closes Claude Code |

!!! note "Copy and paste in the terminal"

    Press ++ctrl+v++ to paste. If that does not work, right-click in the window. The copy button on this site works for every prompt.

## Try it now

1.  Make a folder called Practice. Put two or three made-up files in it.
2.  Open it in the terminal and start Claude Code.
3.  Paste this:

    ```text
    What files are in this folder? Tell me what each one contains. Do not change anything.
    ```

4.  Compare the answer with File Explorer. The files should be the same.
5.  Type `exit` and press ++enter++.

!!! success "You are ready when"

    You can open a folder, start Claude Code, ask a question and close it without looking at this page.

Next: make a tidy client folder with the [folder script](folder-script.md), or paste the [master blueprint](blueprint.md).
