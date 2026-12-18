# Choose the animations

When writing `steps.json`, choose animations that help the viewer understand the business flow. Keep the video smooth, clear and professional.

Use only the names below. Never change `animations.js` or write animation code.

A step can have `"animation": [...]`. Animations run in order, before the step's action. If no animation is needed, leave out the key.

| Name | What it does | Use it when |
|---|---|---|
| `frameOn` | Shows the page at 86% size on a colored background | Near the start, on a suitable screen |
| `frameOff` | Restores the full page and resets zoom | Before an unsafe screen or at the end |
| `zoom` | Magnifies the element up to 170% | Small buttons, fields, numpad keys or important details |
| `pan` | Moves the existing zoom to another element | Already zoomed, with related elements on the same screen |
| `zoomOut` | Returns to the normal view, keeping the frame if on | Before navigation, pop-ups, dropdowns or large elements |
| `highlight` | Shows a purple ring around the element | Important buttons, fields or records mentioned in the caption |
| `spotlight` | Highlights the element and darkens the rest of the page | Key moments such as confirming, validating or paying |

## Rules

1. Track the frame and zoom throughout the video. Zoom stays on until `zoomOut`, `frameOn`, `frameOff` or a full page reload. The frame stays on after a reload.
2. While zoomed, every next step with a selector starts with `pan` or a camera reset. Use `pan` only for related elements on the same screen.
3. Reset zoom before opening a new screen, pop-up, dropdown or date picker. Never use `zoom`, `pan` or `spotlight` when opening a dropdown or selecting an item from it. Never zoom into an element that opens a new screen.
4. Put camera animations before `highlight` or `spotlight`: `["zoom", "highlight"]`. Never combine both rings on one step.
5. Use `zoom`, `pan`, `highlight` and `spotlight` only on steps with a selector. Camera resets and frame animations do not require one.
6. Do not use unnecessary camera resets. `frameOn` and `frameOff` already reset zoom.
7. On the last step, use `frameOff` if framed, or `zoomOut` if only zoomed. Add `spotlight` only if the element is suitable.

## Where not to use the frame

Keep the frame off on screens where scaling can cause clicks to fail:

- Website frontend pages, especially long forms.
- Sales quotation forms with product configurators, such as `bike_leasing`.
- Kanban views with a New dropdown, such as Rental Contracts in `industry_real_estate`.

Use `frameOff` before entering these screens if the frame is on. Use `frameOn` again only when a suitable screen is reached.

Check the industry's notes in `<library folder>/selector.md` for other restrictions.

## Rhythm

- Animate important business actions, not every step.
- No decorative animations on menus, tabs, breadcrumbs or routine navigation. Required camera resets still apply.
- Use `highlight` for important fields, buttons and records.
- Use `zoom` for small elements that are difficult to see.
- Use `pan` for related actions while zoomed.
- Use `spotlight` at most twice per video.
- Avoid repeating the same animation list more than twice in a row, unless required by the camera rules.

Captions, cursor movement, scrolling, typing and ring removal are automatic. Do not list them.

## Example

| Step | Animation |
|---|---|
| Open an app | None |
| Open a record | None |
| Enter an important value | `["frameOn", "zoom", "highlight"]` |
| Fill a nearby field | `["pan"]` |
| Open a customer dropdown | `["zoomOut"]` |
| Select the customer | None |
| Confirm the quotation | `["spotlight"]` |
| Open the invoice | None |
| Confirm the invoice | `["frameOff", "spotlight"]` |

Before saving `steps.json`, check the animation order, camera state, screen restrictions and spotlight count. Remove unnecessary animations and correct any that could interfere with an action.
