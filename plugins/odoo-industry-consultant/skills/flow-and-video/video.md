Make the video
Every video shows the business flow in Odoo with an intro, clicks, typing, captions, narration, animations, background music and an outro.

Your job is to turn the verified flow into steps.json. The script record.js performs the steps and records the video.

Do not perform any walkthrough using Playwright MCP before recording. Use MCP only to find or verify a specific selector when it cannot be resolved from saved selectors, Odoo code or tours, or when a recording fails because of a selector.

Perform only the actions needed to reach the required element. Stop the inspection once the selector is verified.

The video is saved in .claude/videos/<module>_<flow_name>/<module>_<flow_name>.mp4. A new successful video replaces the old one.

Run <plugin folder>/scripts/record.js from the working directory. If the flow needs something it cannot do (like uploading a file), copy record.js and animations.js into <data folder>/tmp/. Change only the copy of record.js and use it for this video.
How to work
1. Prepare.

Use the verified flow from the current request, with its actual values.

Create the video's work folder .claude/videos/<module>_<flow_name>/.

Use port 8070 or another free port, except 8099. Run only one Odoo server at a time. If another Odoo server is running that is not yours, tell the user and wait. Never stop it.

Follow part A of [database.md](database.md). Follow parts B and C when a database is needed. The login is admin / admin.

2. Find the selectors.

For each action that needs a selector, look in this order:
1. Saved selectors: Read the relevant sections of <library folder>/selector.md. Replace placeholders like {product} with the actual values of the flow.
2. Odoo code: Use the views, fields, buttons, JavaScript and other code mapped in [flow.md](flow.md). Read the relevant code again if needed.
3. Odoo tours: Read the tours of the industry module and the apps it depends on. Convert their selectors to Playwright selectors.
4. Live Odoo: If the selector is still unclear, use Playwright MCP. Follow parts B and C of [database.md](database.md) if no clone is running. Perform only the actions needed to reach the required screen. Inspect only the part of the page you need.
Stop looking when you have a reliable selector. Do not use MCP to check every saved or code-based selector.

Prefer stable selectors using technical names, IDs or classes. Use text when needed to identify the correct element. Never use changing database IDs. Each selector must find exactly one intended element. Do not use nth just to hide an ambiguous selector.

Use selectors accepted by page.locator(), not MCP references, JavaScript locator expressions or Odoo tour-only syntax.

When using MCP, check that the selector finds the correct element and the action gives the expected result.

3. Write the steps file.

Write steps.json in the video's work folder. Include every action of the verified flow, in the same order. Choose animations with [animations.md](animations.md).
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
- Always set both intro and outro to true.
- step: number each action in order, starting at 1.
- caption: explain the action naturally, as if showing Odoo to a colleague. Use "we" or "you". Say what we do and, when useful, why. Use one or two short sentences. Do not copy the flow word for word.
- action: use click, fill, select, press or goto.
- selector: the element to click, fill or select.
- value: the text to type, option label, key to press or URL path.
- animation: use only the names and rules in [animations.md](animations.md). Leave it out when not needed.
If a flow step needs several actions, make one entry for each action. Use the same caption or a short follow-on line.

fill types without clearing the field or pressing Enter. To replace an existing value, click the field, press Control+a, then press each key of the new value. Do not use fill after Control+a: it clicks the field again.

select works only on a native HTML <select>. For Odoo dropdowns, click the field and then the option. For autocomplete fields like Customer or Product, type the name and click the matching record. Use records that exist in the database or are created by earlier steps.

press sends a key to the currently focused element. Make sure the correct element has focus.

Use goto only when the path is verified and does not skip required actions in the flow.

Before recording, check that every action, selector, value and caption matches the flow. Check the animations against [animations.md](animations.md).

4. Record the video.

Always record on a fresh clone. If a clone was used for MCP or a previous recording, close the MCP browser if open and follow part D of [database.md](database.md). Follow parts B and C to start a fresh clone.

Run this command before every recording to prepare the voice.
.venv/bin/python "<plugin folder>/scripts/voice.py" prepare .claude/videos/<module>_<flow_name>/steps.json
Write each caption in English on one line. If consecutive steps share a caption, the voice reads it once. Each run clears old timings, generates fresh clips and sets hold on the steps that speak. Let record.js set start. Never set either value yourself.

The first run downloads the voice model. If a package is missing, follow [setup.md](setup.md) to fix the voice venv. Continue only when prepare succeeds.

Delete the old report.json, fail.png and recording .webm from the video folder. Keep any existing successful mp4.

Start the recording.
NODE_PATH=<data folder>/node_modules PLAYWRIGHT_BROWSERS_PATH=<data folder>/ms-playwright \
node "<plugin folder>/scripts/record.js" .claude/videos/<module>_<flow_name>/steps.json http://localhost:<port> .claude/videos/<module>_<flow_name>
If a temporary copy of record.js was made for this video, run that copy instead.

Wait for the recording to finish and read report.json.

If the status is passed, verify the final business result using the clone's data. If the result is correct, go to step 6.

If the recording failed or the business result is wrong, go to step 5.

5. Fix failures and record again.

Read report.json, fail.png and the Odoo log. If a report or screenshot is missing, read the command output and available logs. Find the actual cause before changing anything.
- Wrong selector: Read the relevant code and saved selectors. Use MCP to inspect the required element, find the correct selector and verify the action.
- Wrong timing: Find what the action needs to wait for. Fix the affected steps without adding unnecessary delays.
- Wrong animation: Follow [animations.md](animations.md) and correct or remove the animation.
- Wrong business step or missing data: Follow [flow.md](flow.md) to correct and verify the flow. Update the saved flow according to its saving rules.
- Server or tool error: Read the error and follow [database.md](database.md) or [setup.md](setup.md) to fix it.
The failed clone may still be running, but record.js closes its browser. Use the clone for MCP only if the required screen and business state can be reached safely. Otherwise, clean up the failed clone, start a fresh one and replay only the actions needed to reach the failed step.

Fix the affected entries in steps.json. Recheck any later steps affected by the change. If actions were added or removed, correct the step numbers, captions and animations.

Do not change unrelated steps or save unverified selectors.

Close the MCP browser if open, follow part D of [database.md](database.md), then repeat step 4. Always use a fresh clone and run voice.py prepare again before recording.

Do not repeat the same failed attempt without a new fix. If you cannot fix the cause, close the MCP browser, clean up the clone, keep the files needed to diagnose the failure, tell the user what failed and stop.

6. Finish.

Continue only after a successful recording with the correct business result.
1. Merge the voice clips using the start times written by record.js.
   .venv/bin/python "<plugin folder>/scripts/voice.py" merge .claude/videos/<module>_<flow_name>/steps.json
   If the merge fails, find and fix the cause before continuing. Never use an old voice.wav.
2. Make the MP4 from the WebM, voice.wav and the three music tracks in <plugin folder>/assets/. The intro music fades into the middle music. The middle music repeats and becomes softer while the voice speaks. The outro music plays at the end, and the last video frame stays for 2 more seconds.
   Replace the placeholders with the actual paths and names. Run the whole block in one Bash session. The one-second crossfade starts five seconds before the WebM ends, so the seven-second outro finishes with the last frame.
   set -euo pipefail
   V=".claude/videos/<module>_<flow_name>/<module>_<flow_name>"
   A="<plugin folder>/assets"
   END=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$V.webm" | awk '$1 + 0 > 5 {printf "%.6f", $1 - 4; exit} {exit 1}')
   
   ffmpeg -y -loglevel error -i "$V.webm" -i "$(dirname "$V")/voice.wav" \
     -i "$A/1_Intro_tune.mp3" -stream_loop -1 -i "$A/2_Middle_tune_E.mp3" -i "$A/3_Outro_tune.mp3" -filter_complex "
     [0:v]tpad=stop_mode=clone:stop_duration=2[v];
     [2:a]aformat=sample_rates=48000:channel_layouts=stereo[intro];
     [3:a]aformat=sample_rates=48000:channel_layouts=stereo[middle];
     [4:a]aformat=sample_rates=48000:channel_layouts=stereo,atrim=duration=7[outro];
     [intro][middle]acrossfade=d=2,atrim=end=$END[start];
     [start][outro]acrossfade=d=1,volume=0.5[music];
     [1:a]aformat=sample_rates=48000:channel_layouts=stereo,apad,asplit[voice][key];
     [music][key]sidechaincompress=threshold=0.03:ratio=6:attack=50:release=600[soft];
     [voice][soft]amix=inputs=2:duration=shortest:normalize=0[a]" \
     -map "[v]" -map "[a]" -c:v libx264 -preset slow -crf 16 -aq-mode 3 -pix_fmt yuv420p \
     -c:a aac -b:a 192k -movflags +faststart "$V.tmp.mp4"
   
   mv -f "$V.tmp.mp4" "$V.mp4"
3. Continue only if the export and rename both succeeded.
4. Save the verified selectors from steps.json as described below.
5. Close the MCP browser if open. Follow part D of [database.md](database.md).
6. Delete everything in the video's work folder except the final mp4. Delete the temporary script copies, odoo.log, build.log and MCP output created by this task. Keep the templates, templates.json, Playwright setup and saved library.
7. Tell the user the path of the mp4.
If finishing fails, keep the files needed to fix it, close the MCP browser, clean up the clone and tell the user the error. Never delete an existing successful mp4 because a new attempt failed.
Save the selectors
Update <library folder>/selector.md only after the recording succeeds and the business result is correct.

Use one section for each app, using its technical module name, and one row for each reusable selector.
## point_of_sale

| Screen | Used for | Selector |
|---|---|---|
| Product screen | Product card | `article.product:has(.product-name:text-is('{product}'))` |
| Payment screen | Numpad key | `.payment-screen .numpad-button:text-is('{key}')` |
- Put selectors in backticks. Replace changing values with placeholders like {product}, {shop} or {key}.
- If a saved selector is correct, leave its row unchanged.
- If a saved selector was wrong, replace its row with the verified selector.
- If a selector is new, add it to the correct module section.
- Preserve unrelated selectors. Do not add duplicate rows or unverified selectors.