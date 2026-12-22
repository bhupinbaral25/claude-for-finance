# Day 7. Get printing right without trial and error

Two hours. Back: [Day 6](day-06.md). Next: [Day 8](day-08.md).

## Watch it first

<div class="lesson-motion" data-scene="claude-code-day-07"></div>

## What you do by hand today

You print, find a cut column, change the margins and print again.

!!! note "You need LibreOffice for the preview"

    It is free. If it is missing, ask Claude to tell you how to install it. You can still use the print screen in Excel.

## Steps with Claude

1.  Run /save-version.
2.  Type:

    ```text
    Set up the Ledger sheet for printing. A4 portrait, one page wide, as many pages long as needed. Repeat the heading row on every page. Leave out columns J to M. Put the page number and total pages at the bottom.
    ```

3.  Type:

    ```text
    Add a page break before each new party, but do not leave a page with fewer than five rows.
    ```

4.  Type:

    ```text
    Make a PDF preview with LibreOffice and save it in 02_Working. Tell me the page count. Look at each page for cut columns, #### and blank pages.
    ```

5.  Open the PDF yourself and look at the first, middle and last page.
6.  Correct it in plain words:

    ```text
    Page 3 has only a heading. Move it to page 4.
    ```

7.  Open the workbook in Excel and choose View, Page Break Preview. Then choose File, Print for the last look.
8.  Create the Skill:

    ```text
    Create a personal Skill called print-ready using these settings. Ask me which sheets to print. Always make a preview and list any problem pages.
    ```

9.  Run /print-ready on a different workbook.

The PDF preview and Excel can break pages in slightly different places. Always trust the Excel print screen for the final check.

## How to check

- [ ] No cut columns, no #### and no blank pages.
- [ ] The heading is on every page.
- [ ] File, then Print, in Excel shows the same number of pages.

## What to save

- The Skill print-ready.
- The approved PDF. You copy it to 05_Final yourself.

!!! success "You are ready when"

    A long sheet and a one-page sheet both print correctly the first time.
