# Day 7. Save the method as a Skill

Two hours. Back: [Day 6](day-06.md). Next: [Day 8](day-08.md).

## Watch it first

<div class="lesson-motion" data-scene="claude-day-07"></div>

## What you do by hand today

You repeat the same steps every month and remember the exceptions in your head.

!!! note "Where your Skills are"

    Click **Plugins** in the left menu to see them. Some accounts still show **Customize**. If you sign in to Claude Code with the same account, it can also load these Skills. See [Bringing Skills in](../skills-agents/bringing-skills-in.md).

## Steps with Claude

A Skill is a saved set of instructions. You teach the job once, then call it by name.

### Turn it on

1.  Open Settings, then Capabilities.
2.  Turn on Code execution and file creation. On some accounts it is called **Create and edit files**.

### Make the Skill

1.  Go back to the day 6 chat.
2.  Type:

    ```text
    Turn what we just did into a Skill called bills-to-excel. Include the columns, the date rule, the UNCLEAR rule, the duplicate check and the yellow rows. Ask me for the files at the start. Leave out all client names and amounts.
    ```

3.  Read what Claude wrote. It should sound like your own instructions to a junior.
4.  Ask for changes in plain words, such as "Also add a column for payment method."
5.  When it looks right, click Save skill on the card.

### Test the Skill

1.  Start a completely new chat.
2.  Type / and choose bills-to-excel.
3.  Add three bills it has never seen.
4.  If it makes a mistake, type:

    ```text
    Update the Skill so this does not happen again.
    ```

    Save it again.

From now on, follow this order for every new job: do it once in chat, correct it, save it as a Skill, test it in a new chat.

## How to check

- [ ] The Skill works on three new bills with no extra explanation.
- [ ] It contains no client name and no real amount.
- [ ] It still writes UNCLEAR and does not guess.

## What to save

- The Skill bills-to-excel.
- A note of each change you made to it.

!!! success "You are ready when"

    The Skill works on new files without any extra explanation.
