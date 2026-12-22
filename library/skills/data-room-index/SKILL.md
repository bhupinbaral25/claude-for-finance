---
name: data-room-index
description: Lists every file in a data room folder, sorts them by topic, and finds missing, repeated and old documents. Use when I ask for a data room index or document list.
---

# Data room index

This Skill only reads the data room. Never move, rename or delete a file in it.

## Ask me first
1. Which folder is the data room?
2. Do we have a request list to compare with? If not, use the topics below.

## Steps
1. List every file, including the ones in subfolders. Tell me the count.
2. Open each file far enough to know what it is. Do not rely on the file name.
3. Make one row for each file: number, topic, document, date, period covered, signed or draft, pages, file path, note.
4. Use these topics: company, ownership, finance, tax, contracts, people, product, legal, other.
5. Mark files that are repeated, unsigned, out of date, password protected or unreadable.
6. Compare with the request list. Give each request one status: received, part received, missing.

## Result
Save 02_Working/DataRoom_Index.xlsx with three sheets: Index, Request list and Problems. If the name exists, ask me first.

## Check
- The number of rows in Index equals the number of files.
- List the files you could not open.
- Do not copy personal details, such as identity numbers, into the index.
