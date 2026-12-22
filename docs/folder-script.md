# Folder script

Double-click one file, type a client code and a month, and Windows makes a tidy folder for you. Run it again next month. It adds the new month and leaves everything else alone.

[Download New-Client.bat](downloads/New-Client.bat){ .md-button .md-button--primary download="New-Client.bat" }

!!! warning "Not yet tested on Windows"

    This script was written and checked on a Mac, so it has not been run on a Windows computer yet. Try it first in an empty practice folder. Run the [four tests](#test-it-first) below before you use it for real work.

## Use it

1.  Make a place for your work, such as `Documents\Work`. Do not put it inside an existing Firm folder.
2.  Move New-Client.bat there.
3.  Double-click it.

    Windows may show **Windows protected your PC**, because the file came from the internet. Read the full text below first. If you are happy with it, click **More info**, then **Run anyway**. If your firm blocks it, ask your IT team, or use the Notepad steps.

4.  Type the client code, such as `Client-A`. Press ++enter++.
5.  Type the month, such as `2083-09`. Press ++enter++.
6.  The new Bills folder opens. Drag your bills into it.

## What it makes

```text
Firm
  _Reference            laws, notices, blank checklists
  Client-A
    01_Original         files as received, never edited
      2083-09
        Bills
        Bank
        Other
    02_Working          the Excel files Claude may edit
    03_Versions         numbered copies made before each change
    04_Documents        contracts, workflow, checklists
    05_Final            approved files and print PDFs
    .claude
      settings.json     manual mode, and a block on editing 01_Original and 05_Final
    CLAUDE.md           rules for this client
    STATUS.md           done, pending, questions, next step
    CHANGELOG.md        what changed, when and why
```

The folder `.claude` starts with a dot. If you cannot see it, open **View**, then **Show**, then **Hidden items** in File Explorer.

## Rules it follows

- It accepts only letters, numbers and hyphens. If you type something else, it explains and asks again.
- It never deletes or overwrites a file.
- With a new month, it adds only that month.
- It needs no administrator rights.

## Test it first

| Test | What to type | What you should see |
|---|---|---|
| First run | `Client-A`, then `2083-09` | All the folders above. The Bills folder opens. |
| Second run | The same two answers | Nothing changes. Write a word in CLAUDE.md before you run it. The word must still be there. |
| New month | `Client-A`, then `2083-10` | A new folder 2083-10 beside 2083-09 |
| Wrong input | `Client A!` | A polite message, and the question again |

## Make the file yourself with Notepad

Use this if the download is blocked.

1.  Click the copy button on the text below.
2.  Open **Notepad**. Press ++ctrl+v++.
3.  Choose **File**, then **Save as**.
4.  Next to **Save as type**, choose **All files**.
5.  Next to **Encoding**, choose **ANSI** or **UTF-8**. Do not choose UTF-8 with BOM.
6.  Type the name `New-Client.bat`. Choose your work folder. Click **Save**.
7.  Look at the file in File Explorer. Its icon should show small gears, not a page of text.

??? question "It was saved as New-Client.bat.txt"

    In File Explorer, open **View**, then **Show**, then **File name extensions**. Rename the file and remove `.txt` from the end.

```bat
--8<-- "script/New-Client.lf"
```

## After the script

1.  Open CLAUDE.md in Notepad. Fill in the facts in [square brackets].
2.  Go to the [bills walkthrough](bills-walkthrough.md).
