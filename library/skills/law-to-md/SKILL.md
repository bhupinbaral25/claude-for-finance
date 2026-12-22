---
name: law-to-md
description: Turns a law, notice or contract PDF into a searchable .md text file with section and page numbers, without rewording it. Use when I ask for a text version of a PDF.
---

# PDF to .md file

## Steps
1. Ask which PDF, unless I already said it.
2. Check whether the PDF has real text or is a scan. If it is a scan, read the page images and tell me that mistakes are more likely.
3. Write the file next to the PDF, in 04_Documents or _Reference, with the same name and .md at the end. If it exists, ask me first.
4. Start the file with: document name, issue date, source PDF, number of pages and the date you made it. If the issue date is not in the document, write "Not found".
5. Put "[Page 1]" on its own line where each page begins.
6. Keep every heading, section number, table and footnote. Do not shorten, correct or reword anything.
7. Write UNCLEAR where you cannot read the words, with the page number.
8. For a long document, work ten pages at a time and add to the file.

## Check
- Every page number from the first to the last is there.
- Section numbers run in order. List any gaps.
- Show me three sections from different parts, with their pages, so I can compare them with the PDF.

## End with
Suggest one line for CLAUDE.md that says when to use this file. Remind me that the PDF is still the proof.
