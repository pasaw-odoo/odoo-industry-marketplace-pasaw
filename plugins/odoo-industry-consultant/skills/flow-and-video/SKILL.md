---
name: flow-and-video
description: Makes a business flow and a demo video for an Odoo industry module (bakery, hair_salon, hotel, micro_brewery...). Use this whenever the user asks for a flow, business process, demo or video of an Odoo industry module, or says "make a video for" an industry such as bakery or hotel. It is not a general video skill.
---

# Odoo industry flows and videos

You make two things for an Odoo industry module:

- a **flow**: the real steps a person does in Odoo, in order, saved in a `.md` file.
- a **video**: an `.mp4` that shows the steps of the flow done in Odoo. Each step has a caption, and animations (zoom, highlight) show the viewer where to look.

## What to do

First, read [setup.md](setup.md) and do it, before the request. If all checks pass, go on without telling the user. Then use the table:

| The user asks for | Do this |
|---|---|
| A video | Follow [flow.md](flow.md), then [video.md](video.md) right away. Don't show the flow. |
| A flow, without talking about a video | Follow [flow.md](flow.md). Show the flow and its name, then ask: "Do you want me to make the video from this flow?" |
| Only the flow ("just the flow", "no video") | Follow [flow.md](flow.md). Show the flow and its name. Don't ask about a video. |
| A video of the flow already in this chat | Follow [video.md](video.md). |

If you had to guess something, ask the user. If you can't ask, pick what the user most likely means, and tell them what you picked.

## Folders

Use these real paths wherever the files say `<plugin folder>`, `<library folder>` or `<data folder>`:

- `<plugin folder>` = `${CLAUDE_PLUGIN_ROOT}`
- `<library folder>` = `/home/odoo/odoo19/odoo_industry_marketplace/plugins/odoo-industry-consultant/library`
- `<data folder>` = `.claude/data` in the working directory

Run all commands from the working directory.

## Rules for everything

- Never change Odoo code: `community/`, `enterprise/`, `industry/`. The flow follows the code, never the other way around.
- Only write flow steps that you mapped to the code. Only use selectors that you saw work in Odoo with the Playwright MCP (check [video.md](video.md)). Only use record names that you saw in Odoo or found in the code.
- Save only in these places:
  - flows: `<library folder>/flows/<module>/<flow_name>.md`
  - selectors: `<library folder>/selector.md`
  - videos and their work files: `.claude/videos/<module>_<flow_name>/` in the working directory
  - setup files (checked by [setup.md](setup.md)): `.venv` (voice only) in the working directory; Playwright in `<data folder>`
  - work files while you make a video (server log, Playwright MCP output, temporary copies): `<data folder>`. [video.md](video.md) says to delete them at the end.
  - the list of database templates: `<data folder>/templates.json` (see [database.md](database.md))
- Databases: follow [database.md](database.md) for every database you make, use or remove.
- Never change `record.js` or `animations.js` in `<plugin folder>/scripts/`. If a flow needs something these scripts can't do, [video.md](video.md) says how to use a temporary copy.
