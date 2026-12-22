# Day 14. Ask questions to long documents

Two hours. Back: [Day 13](day-13.md). Next: [Day 15](day-15.md).

## Watch it first

<div class="lesson-motion" data-scene="claude-day-14"></div>

## What you do by hand today

You search a long document by eye and copy the section by hand.

!!! note "Long PDFs"

    Claude looks at the charts and pictures in PDFs of up to 100 pages. For 101 to 1,000 pages it reads the text only. Use the page number shown by your PDF reader.

## Steps with Claude

1.  Download the current official document, such as an act, notice, agreement or pitch deck.
2.  Create a project called Reference and add the file. Put the issue date in the file name.
3.  Type:

    ```text
    Answer only from this document. Give the section and page number. If the answer is not there, say so.
    ```

4.  Ask a question whose answer you already know. Check that Claude finds the right page.
5.  Ask your real question, then open the page and read the original words.
6.  Compare two versions:

    ```text
    List what changed between these two documents. Show old wording, new wording and page numbers.
    ```

7.  Make a checklist:

    ```text
    Turn this into a checklist with one action per line and its section number.
    ```

8.  When a new version is issued, remove the old file from the project first.

Never ask for a current rate or rule without giving the official document. Claude's general knowledge may be out of date.

## How to check

- [ ] Open the page. The words are the same as the quote.
- [ ] You read the exceptions near that section too.
- [ ] The issue date is the current one.

## What to save

- Make a Skill called ask-document with the rules from step 3.
- The document, with its issue date in the file name.
- The checklist, with section numbers.

!!! success "You are ready when"

    You find an answer, with its page, in under two minutes.
