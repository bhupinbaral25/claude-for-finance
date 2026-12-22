# Claude for Finance

A simple website that teaches finance professionals to use Claude and Claude Code. Built with MkDocs Material.

Website: https://bhupinbaral25.github.io/claude-for-finance/

## Change a page

1. Open the `docs` folder on GitHub and click the page.
2. Click the pencil, change the text and click **Commit changes**.
3. Wait about two minutes. The website updates by itself.

If the website does not change, open the **Actions** tab. A red cross means that the build found a problem, such as a broken link. Open it to read the message.

## Where things are

| Folder | What is inside |
|---|---|
| `docs` | The pages of the website |
| `library` | The Skills, agents, prompts, templates and script. Pages show these files, so change them here. |
| `docs/downloads` | The zip files. Made by `tools/make_downloads.py`. |
| `docs/javascripts/motion-scenes.js` | The animations, one list of steps for each lesson |
| `mkdocs.yml` | The menu and settings |

After a change in `library`, run `python tools/make_downloads.py`, so that the downloads match the pages.

## Change an animation

Open `docs/javascripts/motion-scenes.js` and find the lesson, such as `claude-day-06`. Each line is one step: kind, title, caption, screen. If Claude renames a button, change it once in `LESSON_LABELS` at the top.

## See the website on your computer

You need Python 3.10 or later.

    python -m venv .venv
    .venv/bin/pip install -r requirements.txt      (Windows: .venv\Scripts\pip)
    .venv/bin/mkdocs serve                         (Windows: .venv\Scripts\mkdocs)

Then open http://127.0.0.1:8000/claude-for-finance/ in your browser.

## Rules for this repository

- It is public. Never add real client names, PAN, account numbers or passwords.
- Use made-up data only.

GSAP, the animation library in `docs/assets/gsap.min.js`, is used under the GreenSock standard licence: https://gsap.com/standard-license
