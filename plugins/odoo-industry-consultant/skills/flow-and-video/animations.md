# Choose the animations

Add animations only where they help the viewer understand an important action or result. List them in the step's `"animation": [...]` key, always as a list, even for one name. They run in order, before the step's action. Leave the key out when no animation is needed.

| Animation | What it does |
|---|---|
| `frameOn` | Puts the page in a frame. Use it once, on the first suitable screen. The frame stays on, even after a page reload, until `frameOff`. |
| `frameOff` | Removes the frame. |
| `zoom` | Zooms in on a small element, such as a field, a total or a button. A large element is not zoomed. |
| `pan` | Moves to another element while zoomed. |
| `zoomOut` | Returns to the normal view, inside the frame if the frame is on. |
| `highlight` | Draws a ring around an element. |
| `spotlight` | Draws a ring and dims the rest of the page, for a major action. |

## Rules

- `zoom`, `pan`, `highlight` and `spotlight` act on the step's own selector. To show an element without acting on it, add a separate step with that selector and no `action`.
- Use `zoomOut` before leaving the screen or opening a pop-up, drop-down or date picker. `frameOn` and `frameOff` already reset the zoom.
- Never zoom on website pages or on elements inside a pop-up or drop-down.
- Keep the frame off on website pages and on screens with a menu at the right or bottom edge, such as the user menu.
- Use only one ring per step: `highlight` or `spotlight`, after any camera animation.
- End the video at the normal view: use `frameOff` on the last step if the frame is on, or `zoomOut` if only zoomed.

Captions, cursor, scrolling, typing and ring removal are automatic. Never change `animations.js`.
