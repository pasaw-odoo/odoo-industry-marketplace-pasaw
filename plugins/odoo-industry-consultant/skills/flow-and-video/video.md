# Make the video

The video shows the business flow in a real Odoo, with clicks, typing, captions, voice and animations.

Your job is to turn the verified flow into `steps.json`. The script `record.js` performs the steps and records the video.

Do not perform any walkthrough using Playwright MCP before recording. Use MCP only to find or verify a specific selector when it cannot be resolved from saved selectors, Odoo code or tours, or when a recording fails because of a selector.

Perform only the actions needed to reach the required element. Stop the inspection once the selector is verified.

The video is saved in `.claude/videos/<module>_<flow_name>/<module>_<flow_name>.mp4`. A new successful video replaces the old one.

Run `record.js` from `<plugin folder>/scripts/`. If the flow needs something it cannot do (like uploading a file), copy `record.js` and `animations.js` into `<data folder>/tmp/`. Change only the copy of `record.js` and use it for this video.

## How to work

**1. Prepare.**

Use the verified flow from the current request, with its actual values.

Create the video's work folder `.claude/videos/<module>_<flow_name>/`.

Use port 8070 or another free port, except 8099. Run only one Odoo server at a time. If another Odoo server is running that is not yours, tell the user and wait. Never stop it.

Follow part A of [database.md](database.md). Follow parts B and C when a database is needed. The login is `admin` / `admin`.

**2. Find the selectors.**

For each action that needs a selector, look in this order:

1. **Saved selectors:** Read the relevant sections of `<library folder>/selector.md`. Replace placeholders like `{product}` with the actual values of the flow.
2. **Odoo code:** Use the views, fields, buttons, JavaScript and other code mapped in [flow.md](flow.md). Read the relevant code again if needed.
3. **Odoo tours:** Read the tours of the industry module and the apps it depends on. Convert their selectors to Playwright selectors.
4. **Live Odoo:** If the selector is still unclear, use Playwright MCP. Follow parts B and C of [database.md](database.md) if no clone is running. Perform only the actions needed to reach the required screen. Inspect only the part of the page you need.

Stop looking when you have a reliable selector. Do not use MCP to check every saved or code-based selector.

Before using Playwright MCP, list the exact selectors you cannot resolve from saved selectors, code or tours. Use MCP only for those selectors. Never click Save, Confirm, Sign, Deliver, Create Invoice or any button that changes the record's state, unless that state is required to reach a listed selector. Stop MCP as soon as the last listed selector is verified.

Prefer stable selectors using technical names, IDs or classes. Use text when needed to identify the correct element. Never use changing database IDs. Each selector must find exactly one intended element. Do not use `nth` just to hide an ambiguous selector.

Use selectors accepted by `page.locator()`, not MCP references, JavaScript locator expressions or Odoo tour-only syntax.

When using MCP, check that the selector finds the correct element and the action gives the expected result.

**3. Write the steps file.**

Write `steps.json` in the video's work folder. Include every action of the verified flow, in the same order. Choose animations with [animations.md](animations.md).

```json
{
  "flow": "<module>_<flow_name>",
  "intro": true,
  "outro": true,
  "steps": [
    {
      "step": 1,
      "caption": "First, let's create a request for quotation.",
      "action": "goto",
      "value": "/odoo/action-purchase.purchase_rfq/new"
    },
    {
      "step": 2,
      "caption": "Now we choose our vendor.",
      "action": "fill",
      "selector": ".o_field_widget[name='partner_id'] input",
      "value": "My Care Vendor",
      "animation": ["highlight"]
    },
    {
      "step": 3,
      "caption": "Now we choose our vendor.",
      "action": "click",
      "selector": ".o-autocomplete--dropdown-item:not(.o_m2o_dropdown_option):text-is('My Care Vendor')"
    }
  ]
}
```

- `intro` and `outro`: both `true` for a full video, both `false` for a short clip.
- `step`: number each action in order, starting at 1.
- `caption`: explain the action naturally, as if showing Odoo to a colleague. Use "we" or "you". Say what we do and, when useful, why. Use one or two short sentences. Do not copy the flow word for word.
- `action`: use `click`, `fill`, `select`, `press` or `goto`.
- `selector`: the element to click, fill or select.
- `value`: the text to type, option label, key to press or URL path.
- `animation`: use only the names and rules in [animations.md](animations.md). Leave it out when not needed.

If a flow step needs several actions, make one entry for each action. Use the same caption or a short follow-on line.

`fill` types without clearing the field or pressing Enter. To replace an existing value, click the field, press `Control+a`, then press each key of the new value. Do not use `fill` after `Control+a`: it clicks the field again.

`select` works only on a native HTML `<select>`. For Odoo dropdowns, click the field and then the option. For autocomplete fields like Customer or Product, type the name and click the matching record. Use records that exist in the database or are created by earlier steps.

`press` sends a key to the currently focused element. Make sure the correct element has focus.

Use `goto` only when the path is verified and does not skip required actions in the flow.

Before recording, check that every action, selector, value and caption matches the flow. Check the animations against [animations.md](animations.md).

**4. Record the video.**

Always record on a fresh clone. If a clone was used for MCP or a previous recording, close the MCP browser if open and follow part D of [database.md](database.md). Follow parts B and C to start a fresh clone.

Before every recording, prepare the voice:

```bash
.venv/bin/python <plugin folder>/scripts/voice.py prepare .claude/videos/<module>_<flow_name>/steps.json
```

This makes one voice clip for each caption and sets `hold` in `steps.json`, so each caption stays on the screen until its voice clip ends. It reuses unchanged clips and clears the start times from the previous recording. Never set `hold` yourself.

The first run downloads the voice model. If a package is missing, follow [setup.md](setup.md) to fix the voice venv. Continue only when `prepare` succeeds.

Delete the old `report.json`, `fail.png` and recording `.webm` from the video folder. Keep any existing successful mp4.

Run:

```bash
NODE_PATH=<data folder>/node_modules PLAYWRIGHT_BROWSERS_PATH=<data folder>/ms-playwright \
node <plugin folder>/scripts/record.js .claude/videos/<module>_<flow_name>/steps.json http://localhost:<port> .claude/videos/<module>_<flow_name>
```

If a temporary copy of `record.js` was made for this video, run that copy instead.

Wait for the recording to finish and read `report.json`.

If the status is `passed`, check that the recording exists and verify the final business result using the recording or the clone's data. If needed, inspect the result with MCP.

If the recording failed or the business result is wrong, go to step 5.

Review the recording.

Review the entire WebM before finishing. If you cannot watch it directly, use FFmpeg to extract frames throughout the recording. Use the start times in steps.json to inspect frames before, during and after each animated step.

Review frames from every step of the final recording, including steps unchanged since an earlier attempt.

Check that:
- Important actions, information and results are clearly visible.
- Animations help the viewer without hiding context.
- UI elements do not overlap, disappear or get cut off.
- Typing, scrolling and cursor movement look natural.
- Captions match the actions.

If something is wrong, follow step 5 to fix the cause and repeat step 4. Review the new recording again.

Keep extracted frames in the video's work folder. Continue to step 6 only when the recording and business result are correct.

**5. Fix failures and record again.**

Read `report.json`, `fail.png` and the Odoo log. If a report or screenshot is missing, read the command output and available logs. Find the actual cause before changing anything.

- **Wrong selector:** Read the relevant code and saved selectors. Use MCP to inspect the required element, find the correct selector and verify the action.
- **Wrong timing:** Find what the action needs to wait for. Fix the affected steps without adding unnecessary delays.
- **Wrong animation:** Follow [animations.md](animations.md) and correct or remove the animation.
- **Wrong business step or missing data:** Follow [flow.md](flow.md) to correct and verify the flow. Update the saved flow according to its saving rules.
- **Server or tool error:** Read the error and follow [database.md](database.md) or [setup.md](setup.md) to fix it.

The failed clone may still be running, but `record.js` closes its browser. Use the clone for MCP only if the required screen and business state can be reached safely. Otherwise, clean up the failed clone, start a fresh one and replay only the actions needed to reach the failed step.

Fix the affected entries in `steps.json`. Recheck any later steps affected by the change. If actions were added or removed, correct the step numbers, captions and animations.

Do not change unrelated steps or save unverified selectors.

Close the MCP browser if open, follow part D of [database.md](database.md), then repeat step 4. Always use a fresh clone and run `voice.py prepare` again before recording.

Do not repeat the same failed attempt without a new fix. If you cannot fix the cause, close the MCP browser, clean up the clone, keep the files needed to diagnose the failure, tell the user what failed and stop.

**6. Finish.**

Continue only after a successful recording with the correct business result.

1. Merge the voice clips using the start times written by `record.js`:

   ```bash
   .venv/bin/python <plugin folder>/scripts/voice.py merge .claude/videos/<module>_<flow_name>/steps.json
   ```

   If it prints `Missing timing or clip`, repeat step 4 on a fresh clone, then merge again. If it prints `Warning: first caption not found`, continue but tell the user that the voice may be up to 1 second off the captions. For other errors, find and fix the cause before continuing.

2. Make the mp4 using the video, voice and music in `<plugin folder>/assets/`. The intro music fades into the middle music. The middle music repeats and becomes softer while the voice speaks. The outro music plays at the end, and the last video frame stays for 2 more seconds.

   Set `V` and `A` to the actual paths:

   ```bash
   V=".claude/videos/<module>_<flow_name>/<module>_<flow_name>"
   A="<plugin folder>/assets"
   ```

   For a full video:

   ```bash
   END=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$V.webm" | awk '{print $1 - 4}')

   ffmpeg -y -loglevel error -i "$V.webm" -i "$(dirname "$V")/voice.wav" \
     -i "$A/1_Intro_tune.mp3" -stream_loop -1 -i "$A/2_Middle_tune_E.mp3" -i "$A/3_Outro_tune.mp3" -filter_complex "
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
     -c:a aac -b:a 192k -movflags +faststart "$V.tmp.mp4"
   ```

   For a short clip, use only the voice:

   ```bash
   ffmpeg -y -loglevel error -i "$V.webm" -i "$(dirname "$V")/voice.wav" \
     -c:v libx264 -preset slow -crf 16 -aq-mode 3 -pix_fmt yuv420p \
     -c:a aac -b:a 192k -shortest -movflags +faststart "$V.tmp.mp4"
   ```

3. Check the final video.

   Check that the MP4 has valid video and audio, the voice is not silent or clipped, and the audio and video durations are consistent. Check the voice merge output for timing warnings.

   Review the audio and synchronization directly if possible. Fix any problems before replacing the old video.

   Tell the user which quality checks could not be completed.
4. Check that FFmpeg succeeded, then rename `$V.tmp.mp4` to `$V.mp4`, replacing the old video only after these checks.
5. Save the verified selectors from `steps.json` as described below.
6. Close the MCP browser if open. Follow part D of [database.md](database.md).
7. Delete everything in the video's work folder except the final mp4. Delete the temporary script copies, `odoo.log`, `build.log` and MCP output created by this task. Keep the templates, `templates.json`, Playwright setup and saved library.
8. Tell the user the path of the mp4.

If finishing fails, keep the files needed to fix it, close the MCP browser, clean up the clone and tell the user the error. Never delete an existing successful mp4 because a new attempt failed.

## Save the selectors

Update `<library folder>/selector.md` only after the recording succeeds and the business result is correct.

Use one section for each app, using its technical module name, and one row for each reusable selector.

```markdown
## point_of_sale

| Screen | Used for | Selector |
|---|---|---|
| Product screen | Product card | `article.product:has(.product-name:text-is('{product}'))` |
| Payment screen | Numpad key | `.payment-screen .numpad-button:text-is('{key}')` |
```

- Put selectors in backticks. Replace changing values with placeholders like `{product}`, `{shop}` or `{key}`.
- If a saved selector is correct, leave its row unchanged.
- If a saved selector was wrong, replace its row with the verified selector.
- If a selector is new, add it to the correct module section.
- Preserve unrelated selectors. Do not add duplicate rows or unverified selectors.
