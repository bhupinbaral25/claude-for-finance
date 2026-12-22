# Excel and connected folders

For most people the best setup has two connections: Claude for Excel for the open workbook, and one connected folder for jobs that use several files.

## Choose the right way

| Option | Best for | What you need | Watch out for |
|---|---|---|---|
| Upload the file to a chat | First lessons, one-off questions | Any Claude account | Claude returns a new copy, so track your versions |
| Claude for Excel | Working inside one open workbook | Paid plan. Microsoft 365 or Excel on the web | No Excel 2016 or 2019 perpetual, iPad or Android. No macros. |
| Folder in Claude Desktop | Many files at once, such as 12 bank statements | Paid plan, desktop app open | Claude can read and change everything in the folder, so share only one job's folder |
| OneDrive or SharePoint | Files the firm already keeps in Microsoft 365 | Microsoft 365 connector | Work accounts need approval from the firm's Microsoft administrator |
| Google Sheets | Teams on Google Workspace | Paid plan for the sidebar | In beta, according to the course notes |

## Set up Claude for Excel

1.  Check the version. In Excel, open **File**, then **Account**. You need Microsoft 365.
2.  Open the [Claude listing in Microsoft Marketplace](https://marketplace.microsoft.com/en-us/product/office/WA200010725?tab=Overview). It is called **Claude for Microsoft 365**.
3.  Click **Get it now**.
4.  In Excel, open **Home**, then **Add-ins**, and choose Claude. On a Mac, open **Tools**, then **Add-ins**.
5.  Sign in with your Claude account.
6.  Open a copy of a workbook. Paste this:

    ```text
    Explain what each sheet does and list any formula errors. Do not change anything.
    ```

If your firm manages your computer, your administrator may need to add it for you.

## Set up a connected folder

1.  Create one folder for each job. Make three folders inside: **1 Input**, **2 Working**, **3 Final**.
2.  Put copies in 1 Input, never the only original.
3.  In the Claude desktop app, add that job folder from the message box.
4.  Paste this:

    ```text
    Read only from 1 Input. Save your work in 2 Working. Do not change anything in 1 Input or 3 Final. First list the files you can see.
    ```

!!! warning "This is an instruction, not a lock"

    Claude can also change files in a connected folder. Keep the originals somewhere else.

## Connect Excel files to each other

Use Power Query for this. It is built into Excel for Windows. It refreshes with one click, and it does not use AI each month.

1.  Export from Tally or your accounting software to Excel or CSV each month.
2.  Save the monthly files in one folder.
3.  In Excel, choose **Data**, **Get Data**, **From File**, **From Folder**.
4.  Choose the folder and combine the files.
5.  Ask Claude to write or fix the Power Query steps.
6.  Check the row count and the total against the source files.

Let Excel do what must be identical every time, such as totals and lookups. Let Claude do what needs reading or explaining.

!!! success "You are ready when"

    Claude can explain a workbook inside Excel, and can list the files in one connected job folder.
