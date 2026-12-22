# Day 9. Connect a folder

Two hours. Back: [Day 8](day-08.md). Next: [Day 10](day-10.md).

## Watch it first

<div class="lesson-motion" data-scene="claude-day-09"></div>

## What you do by hand today

You open each file, copy the rows, paste them into one sheet and hope that nothing is missed.

!!! note "If your screen looks different"

    Claude is joining "Chat" and "Cowork" into one message box. If you still see both words, choose **Cowork** for work with a folder or a schedule, and **Chat** for the rest. If you see neither, just type.

!!! warning "A connected folder can be changed"

    Claude can read, edit and create files in a folder you connect. Connect only the folder for one job, and put copies in it.

## Steps with Claude

With a connected folder, Claude can open many files and save results back, so you stop uploading and downloading.

1.  On your computer, create a folder called Practice Client.
2.  Inside it, create 1 Input, 2 Working and 3 Final.
3.  Put copies of three monthly Excel files in 1 Input.
4.  Open the Claude desktop app and start a new chat.
5.  From the message box, add the Practice Client folder. Do not add your whole Documents folder.
6.  Type:

    ```text
    List the files in this folder and what each contains. Do not change anything.
    ```

7.  Type:

    ```text
    Combine the three files in 1 Input into one workbook. Add a column showing which file each row came from. Save it in 2 Working. Do not edit anything in 1 Input.
    ```

8.  When Claude asks permission, read what it wants to do before you accept.
9.  Type:

    ```text
    Show the row count and total for each original file and for the combined file.
    ```

10.  If they match, copy the file to 3 Final yourself.

## How to check

- [ ] The row count of each file adds up to the combined count.
- [ ] The totals add up in the same way.
- [ ] The files in 1 Input have the same date and size as before.

## What to save

- Make a Skill called combine-months.
- The combined file, which you copy to 3 Final.
- The method as a Skill.

!!! success "You are ready when"

    The counts match and the original files are unchanged.
