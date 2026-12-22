# Bills walkthrough

From a pile of bills to a checked Excel file, with every click. Use made-up bills the first time.

## 1. Make the folder

1.  Double-click **New-Client.bat**. If you do not have it, get it from [Folder script](folder-script.md).
2.  Type `Client-A` and press ++enter++.
3.  Type `2083-09` and press ++enter++.

    You should see "Done", and a folder called Bills opens.

## 2. Put the bills in

1.  Drag your PDF bills and photos into the **Bills** folder.
2.  Count them. Write the number down. You need it later.

    Photos should be straight, bright and easy to read. Use JPEG or PNG.

3.  Close the window of the script.

## 3. Start Claude Code in the client folder

1.  In File Explorer, open **Firm**, then **Client-A**.
2.  Right-click an empty space and choose **Open in Terminal**.
3.  Type `claude` and press ++enter++.
4.  If it asks whether you trust the folder, check that the name ends in Client-A. Then accept.
5.  Check that you see **manual mode on**.

## 4. Paste the bills prompt

1.  Copy this. Change the parts in [square brackets].

    ```text
    Read every bill in 01_Original/[2083-09]/Bills and make one Excel table.

    Columns: file name, page, date, bill number, supplier, amount before tax, tax, total, status, note.

    Rules:
    - Dates are [BS], in the order [day, month, year]. Keep the bill number as text.
    - Copy what each bill shows. Write UNCLEAR if you cannot read something. Do not guess.
    - Status is DUPLICATE if the same supplier and bill number appears more than once. Keep both rows.
    - Status is CHECK TOTAL if amount plus tax does not equal the total.
    - Otherwise the status is OK.
    - Colour every row that is not OK in yellow.
    - Add a Summary sheet with formulas for the row count and the totals.
    - Save the file as 02_Working/Bills_[2083-09].xlsx. If that name exists, ask me first.
    - Do not change, move or rename the bills.

    First tell me how many files you found and wait for my yes.
    At the end, list every row that I must decide.
    ```

2.  Paste it into Claude Code and press ++enter++.
3.  Claude tells you how many files it found. Compare it with your number. If it is the same, type `yes`.
4.  Claude asks before it runs or saves something. Read the question and choose **Yes**.

!!! tip "If you installed the Skills"

    Type `/bills-to-excel` instead. It has the same rules. See [Skills](skills.md).

## 5. Check the yellow rows

1.  Open **02_Working** in File Explorer. Double-click **Bills_2083-09.xlsx**.
2.  Look at each yellow row and read its note.
3.  Open the bill with that file name. Read the true value.
4.  Close the workbook in Excel.
5.  Tell Claude your decisions:

    ```text
    My decisions for the marked rows:
    - [photo5.jpg]: the bill number is [921].
    - [bill3.pdf]: it is a repeat copy. Keep the row, mark it "repeat, not counted" and leave it out of the final total.
    - [bill4.pdf]: the bill has a mistake. Keep the figures as shown and add it to the questions for the client.

    First save a copy of the workbook in 03_Versions with the next version number. Then make only these changes. Show me each changed cell with the old and new value.
    ```

## 6. Final check

- [ ] The row count equals the number of files you counted.
- [ ] The total agrees with your own total of the bills.
- [ ] Two rows picked at random agree with their bills.
- [ ] No yellow row is left without your decision.

Your finished Excel file is **02_Working/Bills_2083-09.xlsx**.

## 7. End the session

```text
Update STATUS.md with done, pending, questions and next step. Then show me the open questions for the client.
```

Then type `exit`.

!!! success "You are ready when"

    You can go from a pile of bills to a checked Excel file without this page.
