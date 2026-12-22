# Data security

Use practice or masked data until your employer has approved Claude for real client files. A personal account does not give you permission to upload a client's data.

## What to share

| Level | Data | Rule |
|---|---|---|
| Safe to share | Blank templates, published laws and notices, public accounts, made-up practice data | Use freely |
| Share with care | Trial balances, ledgers, bank statements, invoices, draft statements | Firm account, client permission, names and numbers masked |
| Never share | Passwords, OTPs, tax portal logins, bank logins, card numbers, digital signatures, citizenship or passport scans | Keep out completely |

!!! warning "Working on your computer does not keep data on your computer"

    What Claude reads from a folder is sent to Anthropic to be processed. This is true for Claude Code in the terminal, a connected folder and Claude in Excel.

## Mask a file

Do this in Excel before you share the file.

1.  Save a copy with "masked" in its name. Work only on the copy.
2.  Press ++ctrl+h++. Replace the client name with Client-A. Click **Replace All**.
3.  Do the same for PAN, account numbers, phone numbers and people's names.
4.  Right-click a sheet tab. If **Unhide** is available, open and check the hidden sheets.
5.  Choose **File**, **Info**, **Check for Issues**, **Inspect Document**. Look for comments and hidden names.
6.  Check the file name and the names of the sheets.
7.  Write the code list, such as "Client-A means...", in a private file. Never share that file with Claude.

Search the copy for the real name with ++ctrl+f++. Excel should find nothing.

**Bills and photos:** cover the name, PAN and account number before you scan or photograph them, or use a PDF tool that removes the text. A black box drawn over text may leave the text underneath.

## Privacy settings

1.  Open claude.ai and click your name in the menu.
2.  Open **Settings**, then **Privacy**.
3.  Under **Help improve our AI models**, turn the switch off.

    If you do not see it, you may be on a firm account. Ask your administrator.

| Account | What happens |
|---|---|
| Free, Pro, Max or Ultra, switch on | Your chats and Claude Code sessions may be used for training and kept for up to five years |
| Free, Pro, Max or Ultra, switch off | New chats are not used for training. Claude Code data is kept for 30 days |
| Team or Enterprise | Not used for training by default. The firm controls the settings |

More about this:

- For client work, ask your firm for a Team plan. A Team plan needs at least two members.
- Do not press thumbs up or thumbs down on client work. Feedback can store the whole conversation.
- In Claude Code, do not use `/feedback`, `/bug` or `/share` on client work. They send a copy of the conversation.
- Claude Code keeps your past conversations as plain text on your computer, in the `.claude\projects` folder of your user folder, for 30 days by default. Lock your computer and do not share your Windows account.
- Keep connected apps on **Always ask**.

## Excel safety

- Work on a copy, and keep the original read-only.
- Look for hidden sheets, hidden columns, comments and old client names before you share a file.
- Remove links to other workbooks that Claude does not need.
- Be careful with a workbook you downloaded or received. It can contain hidden instructions aimed at Claude.
- Clearing the chat history in Claude for Excel removes only the copy on your computer.
- Do not schedule tasks on sensitive files.

In a VC firm, take the same care with founder data rooms and anything under an NDA. Check the agreement before you share a file with Claude.

## Work a person must always do

- Sign the audit opinion or any certificate
- Submit a tax return and enter portal passwords
- Approve payments and post final journals
- Decide materiality, estimates and tax positions
- Judge suspected fraud and speak to the client about it

## Where Claude goes wrong

- It can state a wrong rate, section number or total with full confidence.
- It can misread a poor scan, a Nepali-script digit or a Bikram Sambat date.
- It cannot know about a transaction nobody gave it.
- Hidden text in an outside file can try to give it instructions. Use files from sources you trust.

Anthropic itself advises against using Claude for Excel for audit-critical calculations or final client work without human review.

## Nepali law

The Individual Privacy Act, 2075 treats bank details and financial transaction documents as personal documents. It requires consent to collect personal data, limits use to the stated purpose, and makes disclosure without consent an offence.

Add an AI-use clause to the engagement letter, and have a lawyer confirm the wording. Chartered accountants should also check their professional confidentiality duties with ICAN.

!!! note "General information, not legal advice"

    This section comes from the original course notes. It was not checked against the text of the Act for this site. Ask a lawyer before you rely on it.

## Before you share any file

- [ ] My employer allows Claude for this type of file
- [ ] The client has agreed, if permission is needed
- [ ] Names, PAN, account and phone numbers are masked
- [ ] Hidden sheets, comments and links are checked
- [ ] The file has no password, OTP or login
- [ ] The privacy switch is off, or I use the firm's account
