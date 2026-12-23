Add animated motion graphics to every lesson on this MkDocs site, so a beginner can watch each step happen before doing it herself.

## 1. LOAD SKILLS FIRST
1. Check which Skills and plugins are already installed.
2. If missing, show me these and ask before installing:
   - /plugin install frontend-design@claude-plugins-official
   - /plugin marketplace add greensock/gsap-skills, then install its plugin from /plugin
3. Read the installed Skills before writing any animation code.
4. Do not use Remotion for the site. Offer it only if I later ask for MP4 videos, and check its company licence terms first.

## 2. HOW TO BUILD IT
- Build one reusable animation player, not a separate program for each lesson.
- Use HTML, SVG, CSS and GSAP. Save GSAP inside the site and do not load it from another website.
- Describe each lesson in a small scene file: screens, cursor moves, clicks, typed text, captions and timing. A changed button name should need only one text edit.
- Embed a lesson in Markdown with one line, such as:
  <div class="lesson-motion" data-scene="claude-day-06"></div>
- Load an animation only when she scrolls near it.
- Make it work with MkDocs Material instant navigation, light and dark mode, and phones.

## 3. REUSABLE SCREENS
Create these as simple, clean illustrations:
1. Claude web and desktop app: sidebar, projects, message box, + button, file chips, reply, permission request, Save skill card
2. Windows File Explorer: folders, files, drag and drop, right-click menu
3. Windows Terminal running Claude Code: typing, thinking, reading files, permission question, finished report
4. Excel: sheets, cells, formula bar, highlighted changes, Claude side panel, page break preview, print preview
5. PDF, bill and photo viewer
6. Agent view: supervisor, helper agents, tasks going out and reports coming back

Also create a cursor, click ripple, key press badge, zoom, highlight box, moving file, progress bar, tick, warning and caption bar.

Rules for the screens:
- Check the current layout and button names in the official docs. List anything you could not confirm.
- Draw simplified versions. Do not copy logos, and do not make a working sign-in page.
- Show a small label: "Simplified illustration. Your screen may look different."
- Use made-up data only: Client-A, sample bills and sample amounts.

## 4. PLAYER CONTROLS
- Play, pause, restart, previous step, next step, and speed 0.5x, 1x, 1.5x
- Step list beside or below the animation. Clicking a step jumps to it.
- Pause at the end of each step in "Step by step" mode, or run without stopping in "Watch all" mode
- Short caption for every step
- "Copy this prompt" button whenever a prompt is typed on screen
- Large view button
- Keyboard control, and still pictures with text for people who turn motion off
- No automatic sound and no flashing

## 5. HOW EACH ANIMATION SHOULD TEACH
Use the same order every time:
1. The slow manual way, 3 to 5 seconds
2. Where the files are and where they go
3. What to click
4. What to type
5. What Claude does with the files
6. What result appears
7. How to check it
8. What to save for next time

One action at a time. Move the eye with the cursor, zoom and highlight. Keep each step 4 to 8 seconds and each lesson 45 to 90 seconds. Split longer lessons into parts. Movement must explain something, never decorate.

## 6. ANIMATIONS TO MAKE

### Claude course, 18 days
1. Open Claude, click +, choose a file, ask, get an answer with page numbers
2. Open Settings and Privacy