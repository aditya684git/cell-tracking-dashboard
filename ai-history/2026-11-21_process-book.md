# Write the process book

- **Date:** 2026-11-21
- **Tool:** Claude Code
- **Model:** Claude Opus 5.5, high effort
- **Covers:** Creating process.html from the milestone reports, sketches and screenshots.

Prompts and responses are word for word. Each tool call is shortened to one line; file contents, diffs, command output and internal system messages are left out. The user's Windows home folder is shown as `~`.

---

## Prompt 1

*2026-11-21 05:01*

> Now create the process book as process.html in the site, linked from the dashboard header. Document our design process concisely, with many images:  
> - the use case and data  
> - Milestone 1 sketches and alternatives  
> - Milestone 2 views and their failed prototypes (take these from the Milestone 2 PDF and our folders)  
> - the instructor's feedback and the one-screen redesign  
> - the D3 implementation, with before/after screenshots  
> - the insights the dashboard reveals  
> Use text for the reasons behind decisions, not step-by-step diaries. Credit each view's original designer: View 1 Aditya, View 2 Akshay, View 3 Daniel.  

### Response 1

I'll start by looking at what's in the Milestone 1 sketch decks and the Milestone 2 PDF images, so I know which figures I can use.

- *Ran a command: List images and text in the Milestone 1 slide decks*

Most Milestone 1 sketches are drawn as PowerPoint shapes, not embedded images, so I need to render the slides. Checking for PowerPoint or LibreOffice:

- *Ran a command: Check for LibreOffice or PowerPoint to render slides*

PowerPoint is available, so I'll export every slide to PNG in the scratchpad:

- *Ran a command: Export Milestone 1 slides to PNG via PowerPoint*
- *Read `<scratchpad>/slides/Milestone1-slide3.png`*
- *Read `<scratchpad>/slides/Milestone1-slide4.png`*
- *Read `<scratchpad>/slides/Milestone1-slide9.png`*
- *Read `<scratchpad>/slides/Milestone1-slide7.png`*

The slides render cleanly. Next I'll pull the embedded figures out of the Milestone 2 PDF. Its final View 3 and the composite dashboard figure only exist there.

- *Ran a command: Extract PDF images and compare with folder images*
- *Read `<scratchpad>/pdfimg/p17_0.png`*
- *Read `materials/Daniel_Milestone2/Daniel_Milestone2/view3_plot_fail1.png`*
- *Read `materials/Daniel_Milestone2/Daniel_Milestone2/view3_plot_fail2.png`*

Every image I need is available. Next I'll compute a few numbers for the insights section so each claim is backed by the data:

- *Ran a command: Compute supporting numbers for the insights section*
- *Ran a command: Check link file sizes and PIL availability*

Adding the process-book link to the dashboard header first, so the screenshots I take include it:

- *Ran a command: Add process book link to dashboard header*

Now the screenshots for the book: the default view at both sizes, per-view crops, the linked states, and the same window under LAP versus LineageMapper.

- *Wrote `<scratchpad>/book.json`*
- *Ran a command: Take process book screenshots of the dashboard*
- *Read `<scratchpad>/book/b_hover_wrong_1440x900.png`*
- *Read `<scratchpad>/book/b_timeline_jump_1440x900.png`*

The screenshots look right, and the header now carries the Process book link. Next I'll build `img/` with only the images the book uses: resized, cropped per view, and compressed.

- *Ran a command: Copy, crop and compress process book images into img*

The `rm` wasn't needed (`img/` is empty), so I'll run the same thing without it:

- *Ran a command: Copy, crop and compress process book images into img*

All 29 images are in `img/`, 3.9 MB in total. Now the page itself, with its own stylesheet so the dashboard CSS (full-screen and fixed-height) doesn't apply.

- *Wrote `css/process.css`*
- *Wrote `process.html`*
- *Ran a command: Verify timeline claim and fix process page HTML and wording*
- *Wrote `prep/crowding.py`*
- *Ran `python prep/crowding.py`*
- *Ran a command: Count transitions without errors in the example sequence*

286 of 288 transitions have errors. Correcting the text, then screenshotting the process page:

- *Edited `process.html`*
- *Edited `process.html`*
- *Wrote `<scratchpad>/pb.json`*
- *Ran `node shoot.mjs pb.json pb 2>&1 | grep -v "Tracking Prevention"`*

The first list only flagged lazy images that hadn't loaded yet; the real check (finished but empty) finds nothing broken. To be sure, I'll request every image path over HTTP, then look at the pages.

- *Ran a command: Check every process book image returns HTTP 200*
- *Read `<scratchpad>/pb/pb_top_1440x900.png`*
- *Read `<scratchpad>/pb/pb_m2_1440x900.png`*
- *Read `<scratchpad>/pb/pb_insights_1440x900.png`*
- *Read `<scratchpad>/pb/pb_d3_1440x900.png`*
- *Ran a command: Move width limits to figures and update README file list*

Written for: Dr. Iuricich and the graders, as the process book that goes with the prototype submission.

The process book is at [process.html](process.html), and the dashboard header now links to it ("Process book", top right). It has six sections, each with figures and the reasons behind decisions rather than a diary:

1. **Use case and data:** the tasks from the brief and which view answers each, the data volume, how links are labelled, and why we switched to F1.
2. **Milestone 1:** the prototype, each view's sketch, and the discarded alternatives with why they were dropped. I exported the slides from your `.pptx` files with PowerPoint.
3. **Milestone 2:** every failed version and its revision for each view (2 for View 1, 3 for View 2, 3 for View 3), plus the assembled dashboard figure. The revised View 3 and its failed version 3 only existed inside the PDF, so I extracted them from there.
4. **Feedback and redesign:** the instructor's quote, the three rules we took from it, the decisions each rule led to, a before/after of the whole dashboard, and the table of interactions.
5. **D3 build:** the code structure, before/after pairs for each view (Milestone 2 Python vs D3), linked-view and hover screenshots, and the layout at 1920×1080 and 1366×768.
6. **Insights:** six findings, each with numbers from the data, and a recommendation.

Each view section names its original designer: View 1 Aditya, View 2 Akshay, View 3 Daniel. View 3 failed version 3 is credited as Aditya's revision, as the PDF says.

**New result.** The crowding finding is new analysis, not something from Milestone 2. Among the most crowded quarter of cells, LineageMapper gets 29% of cells wrong and Trackastra 23%, against 9% and 6% for isolated cells; LAP stays at 5–8% throughout. [prep/crowding.py](prep/crowding.py) reproduces it.

**Correction to Milestone 2.** The PDF says every transition of U87 / FLD_2 / LineageMapper has errors. The data shows 2 of the 288 have none, so the process book says 286 of 288.

**Images:** `img/` holds only the 29 images the page uses, about 3.9 MB, and all of them load.

The README's file list now includes `process.html`, `prep/crowding.py` and `img/`. Nothing is committed.
