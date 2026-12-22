# Day 2. Build one folder per client

Two hours. Back: [Day 1](day-01.md). Next: [Day 3](day-03.md).

## Watch it first

<div class="lesson-motion" data-scene="claude-code-day-02"></div>

## What you do by hand today

You make folders by hand, and each client has a different layout.

## Steps with Claude

1.  Create a folder called Firm and open it in the terminal, as on day 1.
2.  Type claude.
3.  Type:

    ```text
    Create a folder called _Client-Template. Inside it make 01_Original, 02_Working, 03_Versions, 04_Documents, 05_Final and an empty CHANGELOG.md. Also create a folder called _Reference next to it.
    ```

4.  Read the request and choose Yes.
5.  Open File Explorer and look at the folders. They are normal folders that you can open and use as usual.
6.  Type:

    ```text
    Copy _Client-Template and name the copy Client-A.
    ```

7.  Drag your practice Excel file into Client-A, 01_Original.
8.  Type exit. Then open the Client-A folder itself in the terminal and start claude again.
9.  Type:

    ```text
    Copy the Excel file from 01_Original to 02_Working and name it ClientA_Accounts.xlsx.
    ```

Always start from inside one client's folder. That keeps other clients' files out of the conversation.

## How to check

- [ ] The folders are the same as the picture on the [folder script page](../folder-script.md).
- [ ] The original Excel file is still in 01_Original.
- [ ] The copy in 02_Working opens in Excel.

## What to save

- New-Client.bat, kept beside your Firm folder.
- A backup of Firm on another drive.

!!! success "You are ready when"

    You can set up a new client folder in five minutes.
