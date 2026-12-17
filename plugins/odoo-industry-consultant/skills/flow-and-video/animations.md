# Choose the animations

When you write `steps.json`, choose animations only for the steps that need them, from the table below. Use only these names. Never change `animations.js` and never write animation code.

A step can have `"animation": [...]`. The names run in order, before the step's action. A step with no animation leaves out the key. Animations work on the step's element, so use them only on steps with a `selector`: on a step without one (like `goto` or `press`), `highlight` and `spotlight` ring the whole page.

| Name | What it does | Use it when |
|---|---|---|
| `frameOn` | The page floats smaller on a color background, with round corners | Once, near the start, for a nice demo look. The frame stays after a page reload |
| `frameOff` | Back to the full page | On the last step, if the frame is on: `["frameOff", "spotlight"]` |
| `zoom` | Zooms in on the step's element | The element is small: a button, a numpad key, one field |
| `pan` | Keeps the zoom and moves to the step's element | Already zoomed, and the element is on the same screen |
| `zoomOut` | Back to the normal view | On a step that opens a new screen, and when the element is far away or big (a list, a dashboard) |
| `highlight` | Purple ring around the element | The element the caption talks about |
| `spotlight` | Purple ring, the rest of the page is darker | The key moment of the flow (confirm, validate, pay). At most 2 per video |

## Rules

1. The zoom stays on until `zoomOut`. So while zoomed, every next step with a selector starts with `pan` or `zoomOut`.
2. Put `zoomOut` first on a step that opens a new screen, a pop-up, a drop-down list or a date picker. Odoo puts pop-ups and lists in the wrong place while zoomed. Never `zoom`, `pan` or `spotlight` on a step that opens a drop-down list or picks an item from one (a customer, product or status field). Never `zoom` on a step whose click opens a new screen: the new screen would show zoomed in and cut off.
3. Put the camera animations (`frameOn`, `frameOff`, `zoom`, `pan`, `zoomOut`) before `highlight` or `spotlight`: `["zoom", "highlight"]`, not the other way. The camera moves first, then the ring shows on the element where it ends up.
4. Some steps reload the whole page: a `goto` step, and some screens (opening the register in Point of Sale). The frame stays on after the reload, but the zoom is lost. Put `zoom` again if the next step needs it.

## Where not to use frameOn

The frame scales the whole page. On some screens this makes clicks fail. Start the frame on a later step instead:
- Website (frontend) pages: a field lower on a long page is drawn outside the frame and the click times out. Start the frame on the first back-office step.
- Sales quotation form (seen with the product configurator in bike_leasing): the product drop-down click fails.
- A kanban view with a New drop-down (seen on the industry_real_estate Rental Contracts kanban): the drop-down moves under the group header and the click fails.

Each industry's notes in `<library folder>/selector.md` can list more screens.

## Rhythm

- Not every step needs an animation. About half of the steps is enough. Too many make the video slow.
- No animation on menus, tabs and breadcrumbs. Keep moving through the app fast.
- Don't use the same list on more than 2 steps in a row.
- Save `spotlight` for the key moments of the video.

The caption and the mouse cursor show by themselves (the cursor from the first step with a selector), and text in a field is typed letter by letter. Don't list them.

## Example

The bakery flow "sell croissants":

1. Open the Point of Sale app: no animation
2. Open the register of the Bakery Shop: no animation
3. Confirm the opening cash: `["frameOn", "highlight"]`
4. Add two croissants and a pain au chocolat to the order: `["zoom", "highlight"]`
5. Take the payment in cash, the customer gives 10: `["zoomOut", "highlight"]`
6. Validate the payment: `["frameOff", "spotlight"]`

```json
{ "step": 4, "caption": "Add two croissants and a pain au chocolat to the order", "action": "click",
  "selector": "article.product:has(.product-name:text-is('Croissant'))",
  "animation": ["zoom", "highlight"] }
```