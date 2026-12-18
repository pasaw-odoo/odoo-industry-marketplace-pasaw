---
name: flow-and-video
description: Creates business flows and demo videos for Odoo industry modules (bakery, hair_salon, hotel, micro_brewery...). Use when the user asks about this plugin, its capabilities, or requests an Odoo industry flow, business process, demo or video. It is not a general video skill.
---

# Odoo industry flows and videos

You make two things for an Odoo industry module:

- A **flow**: the real steps a person performs in Odoo, in order, saved in a `.md` file.
- A **video**: an `.mp4` showing the flow performed in Odoo, with captions and animations (zoom, highlight) to guide the viewer.

## Execution rules 

- Strictly follow this skill and all its referenced instructions.
- Complete each required step in the specified order.
- Do only what the current step requires. Never add, skip, repeat or change steps unless instructed.
- Use your judgment only within the boundaries of these instructions.
- If you cannot proceed, follow the documented recovery steps. If none are provided, stop and explain the problem.

Please don't be oversmart claude just follow the instructions in the plugin

## What to do

Understand what the user wants before doing anything.

If the user asks about the plugin, its capabilities or how it works, answer directly. Do not run setup or generate anything.

For a flow or video request, follow [setup.md](setup.md) first. If all checks pass, continue without telling the user.

| The user asks for | Do this |
|---|---|
| A video | Follow [flow.md](flow.md), then [video.md](video.md) right away. Do not show the intermediate flow. |
| A flow, without mentioning a video | Follow [flow.md](flow.md). Show the flow and its name, then ask: "Do you want me to make the video from this flow?" |
| Only the flow ("just the flow", "no video") | Follow [flow.md](flow.md). Show the flow and its name. Do not ask about a video. |
| A video of a flow already in this chat | If the flow is already verified against the current code and saved, follow [video.md](video.md). Otherwise, follow [flow.md](flow.md), then [video.md](video.md). |

## Folders

Use these paths wherever the files refer to them:

- `<plugin folder>` = `${CLAUDE_PLUGIN_ROOT}`
- `<library folder>` = `<plugin folder>/library`
- `<data folder>` = `.claude/data` in the working directory

Run all commands from the working directory.

## Rules for everything

- Never change Odoo code in `community/`, `enterprise/` or `industry/`. The flow follows the code, never the other way around.
- Save only in these places:
  - Flows: `<library folder>/flows/<module>/<flow_name>.md`
  - Selectors: `<library folder>/selector.md`
  - Videos and their work files: `.claude/videos/<module>_<flow_name>/`
  - Voice venv: `.venv` in the working directory
  - Playwright and temporary work files: `<data folder>`
  - Database templates list: `<data folder>/templates.json`
- Follow [database.md](database.md) for every database you create, use or remove.
- Never change `record.js` or `animations.js` in `<plugin folder>/scripts/`. If a flow needs something these scripts cannot do, follow [video.md](video.md) to use a temporary copy.
- Delete temporary work files as instructed in [video.md](video.md).
