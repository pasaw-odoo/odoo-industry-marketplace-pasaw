# Make the video

## What the video is

The video shows the flow, step by step, in a real Odoo. A mouse moves, buttons are clicked, fields are typed, and the text of each flow step shows as a caption.

Normally you don't write code and you don't record by hand. Your job is to write a **steps file** (`steps.json`) for the flow. The script `record.js` plays the steps file in Odoo and records the video. Playwright MCP is only for finding selectors. You never use it to record.

The video is saved as `.claude/videos/<module>_<flow_name>/<module>_<flow_name>.mp4`. If a video for this flow already exists, the new one replaces it: there is never more than one video for a flow.

Run `record.js` straight from `<plugin folder>/scripts/`. Don't change it. Only if a flow needs something it can't do (like uploading a file), copy `record.js` and `animations.js` into `<data folder>/tmp/` (`record.js` needs `animations.js` next to it). Change only the copy of `record.js`, and run it for this video. Delete the copies when the video is made.

## How to work

**1. Run the server.**
Run all commands from the working directory. Use port 8070, or another free port (not 8099: it is for building templates), and use that port below (`<port>`). Run one Odoo server at a time: two servers on `localhost` share the login cookie, and the second login fails. So first check that no other Odoo server is running. If one is running that is not yours, tell the user and wait. Don't stop it.
Then follow parts A, B and C of [database.md](database.md): clean up, get the template of the module, make a clone, and start Odoo on the clone, in the background, with the log in `<data folder>`. The first time for a module takes a few minutes, because the template is built. After that it takes a few seconds.
- How to stop a server is in [database.md](database.md), "Names and commands".

Wait until it runs. Check every 2 seconds, for up to 1 minute:
```bash
curl -s -o /dev/null -w "%{http_code}" http://localhost:<port>/web/login
```
It must print `200`. If the log shows `Traceback` or `CRITICAL`, stop and show the user the error. The login is `admin` / `admin`.

**2. Do the flow once, and collect the selectors.**
Walk through the flow in the live Odoo with the Playwright MCP, one step at a time. For each step, find the selector of the thing to click or type in. Try the selector with the Playwright MCP (put it in the tool's `target`). If the action works, use the same selector in `steps.json`. If it doesn't, the selector is wrong: find another. Never write a selector you have not seen work.

Look for each selector in this order, and stop at the first one that works:
1. **`<library folder>/selector.md`.** Selectors that already worked in earlier videos. Change the value in the row to the real value of this flow, like `{product}` to `Croissant`, or one name to another.
2. **Odoo's own tours.** Industry modules almost never have one, but the apps they build on (like `sale`, `stock`, `point_of_sale`, listed in `depends`) do. Read them for a hint of what to click, and write the selector in Playwright style.
3. **The live page.** Use it when the library and the tours have no selector for the step. This is common for the industry's own screens, and for standard apps that have no saved selector yet. Look at only the part of the page you need. Don't take a snapshot of the whole page: it is huge and full of things you don't need.

Pick selectors that survive a language change, like `button[name='action_confirm']`. Use text, like `:has-text('Validate')`, only when the element has no `name` or id. Don't use a `name` that is only a number (like `name="932"`): it changes. Use the text. A selector must find exactly one element: if it finds two, narrow it down. Do only the steps in the flow, nothing extra.

While you walk through the flow:
- If a step does not work as written, change the step in the flow, and in its saved flow file. The code is right, the flow follows the code.
- If something in the flow is hidden, find out why. If a setting shows it, make turning it on the first step.
- If a saved selector no longer works, use the new one that works. When the recording works, replace the old row in `selector.md` with it. Don't keep both.

Your walk-through changes the data in Odoo, so record on a new clone: do part D of [database.md](database.md), then part C. It takes a few seconds.

**3. Write the steps file.**
Write `steps.json` new in the video's work folder: `.claude/videos/<module>_<flow_name>/steps.json`. Make one entry for each action of the flow, in the same order. Use the selectors that worked in step 2. Choose the animations with [animations.md](animations.md).

```json
{ "flow": "<module>_<flow_name>", "intro": true, "outro": true, "steps": [
  { "step": 1, "caption": "Let's start by creating a new request for quotation.", "action": "goto",
    "value": "/odoo/action-purchase.purchase_rfq/new" },
  { "step": 2, "caption": "Next, we choose who we want to buy from: our vendor.", "action": "fill",
    "selector": ".o_field_widget[name='partner_id'] input", "value": "My Care Vendor", "animation": ["highlight"] },
  { "step": 3, "caption": "Next, we choose who we want to buy from: our vendor.", "action": "click",
    "selector": ".o-autocomplete--dropdown-item:not(.o_m2o_dropdown_option):has-text('My Care Vendor') >> nth=0" }
]}
```

- `intro` and `outro`: `true` for a full video, `false` for a short clip.
- `caption`: read the flow step, then write a friendly caption for it, as if you were showing the flow to a colleague and explaining it as you go. Don't copy the flow step word for word. Use short, natural sentences in the second person or "we" ("First, let's create a new request for quotation", "Now we pick the vendor, and the price list fills in by itself"). Say what we do and, when it helps, why. One or two sentences at most: the caption must be easy to read while the action plays. If one flow step needs more than one action, write one entry for each action. Give them the same caption, or a short follow-on line, so the captions flow without repeating themselves.
- `action`: `click`, `fill`, `select`, `press` or `goto`. The `value` is the text to type (`fill`), the option name (`select`), the key (`press`, like `"Enter"`) or the path (`goto`, like `"/odoo"`).
- `fill` only types. It does not empty the field first, and it does not press Enter. To change a field that already has a value (like `0.00`): `click` the field, `press` `Control+a`, then `press` each key of the new value, one by one. Don't use `fill` here: it clicks the field again, and the old value is no longer selected.
- `select` only works on a simple `<select>` list. Most lists in Odoo are not like that: for those, `click` the field, then `click` the option.
- For a field like Customer: `fill` the name, then `click` the name in the list that opens (like steps 2 and 3 above). The name must exist in the database. If it doesn't, Odoo shows companies from the internet.

After you write `steps.json`, make the voice clips. Run from the working directory:
```bash
.venv/bin/python <plugin folder>/scripts/voice.py prepare .claude/videos/<module>_<flow_name>/steps.json
```
This makes one voice clip for each caption and saves it in the video folder. It also adds a `hold` time to `steps.json`, so each caption stays on the screen until its voice clip ends. Don't change `hold` yourself. The first time, it downloads the voice model, so it takes longer. If it says a package is missing, install the venv again as in [setup.md](setup.md).
Run it again before **every** recording, also after you fix, add or remove a step. It only makes clips for new or changed captions, so it takes a few seconds. It also clears the start times of the last recording, so the voice can never be put on a video made with other captions.

**4. Record the video.**
The server must be running on a new clone: the one you made at the end of step 2. First delete the old report: `rm -f .claude/videos/<module>_<flow_name>/report.json`. Run from the working directory:
```bash
NODE_PATH=<data folder>/node_modules PLAYWRIGHT_BROWSERS_PATH=<data folder>/ms-playwright \
node <plugin folder>/scripts/record.js .claude/videos/<module>_<flow_name>/steps.json http://localhost:<port> .claude/videos/<module>_<flow_name>
```
It takes about as long as the video (a flow with 70 actions takes about 3 minutes). It prints nothing: it writes the report in `report.json`, so read that file when it ends. `"status": "passed"` means every step worked.

**5. If it fails.**
Read `report.json` and look at `fail.png`. They show the step, the selector, the error and the page URL. Find the right selector as in step 2: the server and the clone of the failed run are still there, use them. Fix that one entry in `steps.json`, and run `voice.py prepare` again. Then do part D of [database.md](database.md), then part C for a new clone, and record again. Keep the files in the video folder until it passes.

**6. Finish.**
Do this only when the status is `passed`. Leave nothing behind except the mp4.
1. Make the voice file from the voice clips and the start times that `record.js` wrote: `.venv/bin/python <plugin folder>/scripts/voice.py merge .claude/videos/<module>_<flow_name>/steps.json`
   If it prints `Missing timing or clip`, don't make the mp4: run `prepare`, record again (step 4), then `merge`. If it prints `Warning: first caption not found`, the voice may be up to 1 s off the captions: make the mp4, but tell the user.
2. Make the mp4 from the video, the voice and the music in `<plugin folder>/assets/` (`-y` replaces an old one). The intro tune plays with the intro and fades into the middle tune. The middle tune plays under the voice, softer while the voice speaks, and repeats if the video is longer. The outro tune starts with the outro (its last 5 s), and the last frame stays 2 s more so the tune can end. Set `V` and `A` to the real paths:
   ```bash
   V=.claude/videos/<module>_<flow_name>/<module>_<flow_name>; A=<plugin folder>/assets
   END=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $V.webm | awk '{print $1 - 4}')
   ffmpeg -y -loglevel error -i $V.webm -i $(dirname $V)/voice.wav \
     -i $A/1_Intro_tune.mp3 -stream_loop -1 -i $A/2_Middle_tune_E.mp3 -i $A/3_Outro_tune.mp3 -filter_complex "
     [0:v]tpad=stop_mode=clone:stop_duration=2[v];
     [2:a]aformat=sample_rates=48000:channel_layouts=stereo[intro];
     [3:a]aformat=sample_rates=48000:channel_layouts=stereo[middle];
     [4:a]aformat=sample_rates=48000:channel_layouts=stereo[outro];
     [intro][middle]acrossfade=d=2,atrim=end=$END[start];
     [start][outro]acrossfade=d=1,volume=0.5[music];
     [1:a]aformat=sample_rates=48000:channel_layouts=stereo,apad,asplit[voice][key];
     [music][key]sidechaincompress=threshold=0.03:ratio=6:attack=50:release=600[soft];
     [voice][soft]amix=inputs=2:duration=shortest:normalize=0[a]" \
     -map "[v]" -map "[a]" -c:v libx264 -preset slow -crf 16 -aq-mode 3 -pix_fmt yuv420p \
     -c:a aac -b:a 192k -movflags +faststart $V.mp4
   ```
   For a short clip (`"intro": false, "outro": false`), make it with the voice only: `ffmpeg -y -loglevel error -i $V.webm -i $(dirname $V)/voice.wav -c:v libx264 -preset slow -crf 16 -aq-mode 3 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart $V.mp4`
3. Save the new selectors in `<library folder>/selector.md` (see below). Take them from `steps.json` before you delete it.
4. In the video folder, delete everything except the mp4.
5. Do part D of [database.md](database.md). It keeps the template: that makes the next video of this module fast.
6. Close the Playwright MCP browser. Then delete `<data folder>/odoo.log`, `<data folder>/build.log` (if there is one) and the files in `<data folder>/mcp-output/`. You only need them while you work. Keep `<data folder>/templates.json`, the `dep-` databases and the Playwright setup in `<data folder>`.
7. Tell the user the path of the mp4.

How to save selectors in `selector.md`: use one section for each app (its technical name, like `point_of_sale`), and one row for each selector. If the app has no section yet, add one. Example:

```markdown
## point_of_sale

| Screen | Used for | Selector |
|---|---|---|
| Product screen | Product card | `article.product:has(.product-name:text-is('{product}'))` |
| Payment screen | Numpad key | `.payment-screen .numpad-button:text-is('{key}')` |
```

Put the selector in backticks. Put a `{word}` in place of values that change, like `{product}`, `{shop}`, `{key}`. Add only the rows that are new. If a selector is already in a row, keep it as it is.
