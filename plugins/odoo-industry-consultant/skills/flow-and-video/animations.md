# Choose the animations

Use animations to make the business flow easy to understand. Read the whole flow before choosing animations. Focus on important actions, changes and results, not routine navigation.

Use only the animation names below in `"animation": [...]`. They run in order before the step's action. Leave out the key when no animation is needed.

| Animation | When to use |
|---|---|
| `frameOn` | Add the frame once, on the first suitable screen. |
| `frameOff` | Remove the frame before an unsuitable screen or on the last step. |
| `zoom` | Make small, important information easier to see. |
| `pan` | Move to a nearby element while already zoomed in. |
| `zoomOut` | Return to the normal view. |
| `highlight` | Draw attention to an important field, button or record. |
| `spotlight` | Emphasize a major business action. |

## Rules

- Use `frameOn` only once per video, on the first suitable screen, even if that screen comes late in the flow. The frame stays on until `frameOff`.
- Keep the frame off on long forms, website pages, pop-ups and screens where scaling causes problems. Also keep it off on screens where a menu or pop-up opens near the right or bottom edge, such as the user menu: Odoo opens it toward the real screen edge, and the frame cuts it off.
- Never zoom inside pop-ups, dropdowns or near the bottom of a long page.
- Never zoom on website pages. While zoomed, the page itself cannot scroll, so elements further down cannot be reached.
- When zooming, keep the element and its context visible, such as the product name, field label or record name.
- While zoomed, use `pan` for nearby related elements or `zoomOut` before moving elsewhere.
- Reset zoom before opening another screen, pop-up, dropdown or date picker.
- `frameOn` and `frameOff` already reset zoom. Do not add unnecessary resets.
- Put camera animations before `highlight` or `spotlight`. Never combine both rings in one step.
- `zoom`, `pan`, `highlight` and `spotlight` require a selector.
- On the last step, use `frameOff` if the frame is active, or `zoomOut` if only zoomed. If neither is active, no reset is needed.

## Screen exceptions

- `bike_leasing`: do not use `frameOn` on the quotation form. It breaks the product drop-down click.
- `industry_real_estate`: do not use `frameOn` on the Rental Contracts kanban. The New drop-down moves under the group header and the template click fails.

## Final check

Review the animation choices across the whole flow before saving `steps.json`. Use animations only where they help the viewer. Keep important information visible and never let an animation interfere with an action.

Captions, cursor movement, scrolling, typing and ring removal are automatic. Never change `animations.js` in `<plugin folder>/scripts/`. If a flow needs something it cannot do, follow [video.md](video.md) to use a temporary copy.