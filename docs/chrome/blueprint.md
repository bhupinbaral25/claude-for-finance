# Prompt blueprint

One prompt for every job on a website. Fill in the boxes, copy the result and paste it into the side panel.

[Fill in the form](#fill-in-the-form){ .md-button .md-button--primary }
[Small job? Use the short version](#short-version-for-small-jobs){ .md-button }

## Watch it first

<div class="lesson-motion" data-scene="chrome-blueprint"></div>

## The blueprint

```text
--8<-- "prompts/chrome-blueprint.txt"
```

## Fill in the form

Type in the boxes. The finished prompt below changes as you type. An empty box keeps its [square brackets].

!!! note "Private"

    The form works inside this page. It sends nothing and saves nothing. When you close or reload the page, your text is gone. Still, never type a password, a real client name or an account number here.

<div id="chrome-form" class="cf"><p>The form needs JavaScript. You can also copy the blueprint above and change it by hand.</p></div>

## What each part means

| Part to change | What it means | Example |
|---|---|---|
| `[what you want done]` | The job, in a few words | copy the notice list into a table |
| `[website name]` | The site's name | the practice website |
| `[table / list / filled form / draft / downloaded files]` | The form of the result | table |
| `[tab 1]` | The first tab Claude may use | Practice notices |
| `[tab 2]` | The second tab. Write "none" if there is only one. | none |
| `[page name or link]` | Where to begin | the page called Practice notices |
| `[yes / no / not needed]` | Whether you have signed in yourself | not needed |
| `[Paste the details here, or name the file or tab that has them]` | Facts that Claude needs. Never a password. | Notices from month 2083-09 only |
| `[First step]` | What to do first | Read the list of notices |
| `[Second step]` | What to do next | Copy the date, number and title of each notice |
| `[Third step]` | What to do last | Copy the link of each notice |
| `[every row / every page / the first 5 items only]` | How much to do | the first 5 items only |
| `[BS or AD, such as 2083-09-07]` | The date format you want | BS, such as 2083-09-07 |
| `[such as 1,25,000 with no decimals]` | The number format you want | 1,25,000 with no decimals |
| `[what to include]` | What belongs in the result | notices with a date in 2083-09 |
| `[what to ignore]` | What to leave out | notices from other months |
| `[ask me / keep both / mark them]` | What to do with repeats | mark them |
| `[Any other action that needs my approval]` | One more action that needs your yes | Opening a link to another page |
| `[Anything else that must not be touched]` | One more thing that is off limits | The search box and the page settings |
| `[column 1]` | The first column | date |
| `[column 2]` | The second column | title |
| `[column 3]` | The third column | number |
| `[3]` | How many items to do before the first stop | 3 |

If a line does not fit your job, write "none". Do not delete the lines under **STOP AND ASK ME BEFORE** and **NEVER**. They protect you.

## Short version for small jobs

Use this to read one page. It does not change anything on the website.

```text
--8<-- "prompts/chrome-short.txt"
```

## Help me fill this in

Paste this into Claude. It asks you one question at a time and gives you the finished blueprint. You can do this in the Claude app, before you open any website.

```text
--8<-- "prompts/chrome-fill-in.txt"
```

## How to use the finished prompt

1.  Put the right tabs in Claude's group. See [Give Claude the right tab](tabs.md).
2.  Check that the mode is **Manually approve**.
3.  Paste the prompt. Read the plan.
4.  Type `Start` only if the plan is right.
5.  Check the first items against the page. Type `Continue` if they are correct.

!!! success "You are ready when"

    You can fill in the blueprint for one job in five minutes, and Claude stops after the first items.
