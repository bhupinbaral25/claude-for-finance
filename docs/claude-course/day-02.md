# Day 2. Protect client information

Two hours. Back: [Day 1](day-01.md). Next: [Day 3](day-03.md).

## Watch it first

<div class="lesson-motion" data-scene="claude-day-02"></div>

## What you do by hand today

You attach a file and send it, without looking for hidden sheets, names or comments inside.

## Steps with Claude

### Set your account first

1.  Click your name in the menu, open Settings, then Privacy.
2.  Find **Help improve our AI models** and turn it off. If you do not see it, you may be on a firm account, so ask your administrator.

### Then hide client details in a file

Do this in Excel before uploading, because Claude sees whatever you upload.

1.  Save a copy of the file with "masked" in its name. Work only on the copy.
2.  Press Ctrl + H to open Find and Replace.
3.  Replace the client name with Client A, then Replace All.
4.  Do the same for PAN, account numbers, phone numbers and people's names.
5.  Right-click any sheet tab. If Unhide is available, open the hidden sheets and check them too.
6.  Open File, Info, Check for Issues, Inspect Document to find hidden names and comments.
7.  Keep a private list showing that Client A means the real client. Never upload that list.
8.  Upload the masked file and type:

    ```text
    Look for any names, account numbers, phone numbers or addresses still in this file. Tell me the cell for each one.
    ```

The last step is only a second check on practice data. For a real file, finish the masking before you upload.

## How to check

- [ ] Search the masked file for the real name with ++ctrl+f++. Excel should find nothing.
- [ ] Every sheet is visible, and each one is masked.
- [ ] The file name has no real name in it.

## What to save

- The masked copy, with "masked" in its name.
- The private code list. Keep it outside Claude and outside the shared folder.

!!! success "You are ready when"

    Claude finds nothing left in your masked file.
