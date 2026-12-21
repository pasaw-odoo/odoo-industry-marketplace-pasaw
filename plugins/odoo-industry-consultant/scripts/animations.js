// Loaded into every page by record.js. Playwright does the real clicks and typing;
// this file only draws: cursor, caption, zoom, highlight, intro, outro.

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

// ---------- cursor ----------

const CURSOR_SVG =
    "data:image/svg+xml," +
    encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="32" viewBox="0 0 13 20">' +
            '<path d="M1 1 L1 17 L5 13 L8 19.5 L10.2 18.5 L7.2 12 L12 12 Z" ' +
            'fill="#000" stroke="#fff" stroke-width="1.2" stroke-linejoin="round"/></svg>'
    );

let cursorX = window.innerWidth / 2;
let cursorY = window.innerHeight / 2;
try {
    // a reload (goto, a click that loads a new page) must not send the cursor back to the center
    const saved = JSON.parse(sessionStorage.getItem("o_tour_cursor"));
    if (saved) {
        cursorX = saved.x;
        cursorY = saved.y;
    }
} catch {}

function getCursor() {
    let cursor = document.querySelector(".o_tour_fake_cursor");
    if (!cursor) {
        cursor = document.createElement("div");
        cursor.className = "o_tour_fake_cursor";
        // left/top put the arrow's tip, not the image's corner, on the position
        cursor.style.cssText = `position: fixed; left: -2px; top: -2px; width: 22px; height: 32px;
            z-index: 2147483647; pointer-events: none;
            filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.35));
            background: url("${CURSOR_SVG}") no-repeat;
            transform: translate(${cursorX}px, ${cursorY}px);`;
        // on <html>, not <body>: the zoom scales <body> and would move the cursor too
        document.documentElement.appendChild(cursor);
    }
    return cursor;
}

// the headless recording does not show the real mouse pointer:
// draw one and move it to the element before each action
async function moveCursor(element) {
    await smoothScroll(element);
    // safety net, for a case smoothScroll missed: "nearest" does nothing when the element is already in view
    element.scrollIntoView({ block: "nearest" });
    // with the frame or zoom on, scrollIntoView can scroll the whole page; keepPageStill puts it back,
    // but only on the next scroll event. Put it back now, or we measure the element where it was
    // during the scroll and the cursor stops far from it.
    keepPageStill();
    // the element can still move while the cursor travels (a list scrolls, a pop-up settles):
    // measure again after the move and follow it, so the cursor always ends on the element
    for (let i = 0; i < 3; i++) {
        const rect = element.getBoundingClientRect();
        if (!(await glide(rect.left + rect.width / 2, rect.top + rect.height / 2))) {
            break; // already there
        }
        await wait(80);
    }
}

// ---------- scroll ----------

// scroll gently, like a person with a mouse wheel, and only when the element is not fully in view.
// (scrollIntoView jumps at once, and it recenters even an element that is already visible.)
const SCROLL_MARGIN = 40; // px kept free around the element

// the boxes that scroll the element, from the closest one up to the page
function scrollBoxes(element) {
    const boxes = [];
    const root = document.scrollingElement;
    for (let box = element.parentElement; box; box = box.parentElement) {
        if (box === root || box === document.body) {
            continue;
        }
        const overflowY = getComputedStyle(box).overflowY;
        if ((overflowY === "auto" || overflowY === "scroll") && box.scrollHeight > box.clientHeight + 1) {
            boxes.push(box);
        }
    }
    // the page itself scrolls only when the camera is at rest: with the frame or zoom, keepPageStill holds it
    const camAtRest = cam.s === 1 && cam.x === 0 && cam.y === 0 && !framed;
    if (camAtRest && root && root.scrollHeight > root.clientHeight + 1) {
        boxes.push(root);
    }
    return boxes;
}

// the part of the screen where the box shows its content
function visibleArea(box) {
    if (box === document.scrollingElement) {
        return { top: 0, bottom: innerHeight };
    }
    const rect = box.getBoundingClientRect();
    return { top: Math.max(rect.top, 0), bottom: Math.min(rect.bottom, innerHeight) };
}

function animateScroll(box, to) {
    const from = box.scrollTop;
    const distance = to - from;
    // about 1 s per 1000 px, never a flash, never a crawl
    const duration = Math.min(1200, Math.max(450, Math.abs(distance)));
    const start = performance.now();
    return new Promise((resolve) => {
        const step = (now) => {
            const t = Math.min(1, (now - start) / duration);
            const eased = t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2; // slow start, slow end
            box.scrollTop = from + distance * eased;
            t < 1 ? requestAnimationFrame(step) : resolve();
        };
        requestAnimationFrame(step);
    });
}

async function smoothScroll(element) {
    for (const box of scrollBoxes(element)) {
        const rect = element.getBoundingClientRect();
        const area = visibleArea(box);
        if (rect.top >= area.top + SCROLL_MARGIN && rect.bottom <= area.bottom - SCROLL_MARGIN) {
            continue; // already in view in this box
        }
        // screen pixels -> page pixels: inside the zoomed or framed <body>, the screen is scaled by cam.s
        const scale = box === document.scrollingElement ? 1 : cam.s;
        const delta = (rect.top + rect.height / 2 - (area.top + area.bottom) / 2) / scale;
        const max = box.scrollHeight - box.clientHeight;
        const to = Math.min(max, Math.max(0, box.scrollTop + delta));
        if (Math.abs(to - box.scrollTop) >= 1) {
            await animateScroll(box, to);
        }
    }
}

// slide the cursor to x, y; false when it is already there
async function glide(x, y) {
    const cursor = getCursor();
    if (Math.abs(x - cursorX) < 2 && Math.abs(y - cursorY) < 2) {
        return false;
    }
    const fromX = cursorX;
    const fromY = cursorY;
    const duration = Math.min(900, Math.max(400, 250 + Math.hypot(x - fromX, y - fromY) * 0.6));
    // a point beside the straight line bends the path into a curve, like a real hand
    const bendX = (fromX + x) / 2 - (y - fromY) * 0.1;
    const bendY = (fromY + y) / 2 + (x - fromX) * 0.1;

    const points = [];
    for (let i = 0; i <= 60; i++) {
        const s = i / 60;
        const t = s * s * s * (s * (6 * s - 15) + 10); // slow start, slow end, no jump
        const u = 1 - t;
        const px = u * u * fromX + 2 * u * t * bendX + t * t * x;
        const py = u * u * fromY + 2 * u * t * bendY + t * t * y;
        points.push({ transform: `translate(${px}px, ${py}px)` });
    }
    cursor.style.transform = `translate(${x}px, ${y}px)`;
    await cursor.animate(points, duration).finished;
    cursorX = x;
    cursorY = y;
    try {
        sessionStorage.setItem("o_tour_cursor", JSON.stringify({ x, y }));
    } catch {}
    return true;
}

// ---------- caption ----------

// the step's content in a pill at the bottom center; on <html> so the zoom doesn't scale it
// called on every step: one pill stays, only its text changes
function caption(text, animate = true) {
    let pill = document.querySelector(".o_tour_caption");
    try {
        // remembered for the next page: a step that loads a new page wipes the pill (see the end of this file)
        text ? sessionStorage.setItem("o_tour_caption", text) : sessionStorage.removeItem("o_tour_caption");
    } catch {}
    if (!text) {
        pill?.remove();
        return;
    }
    if (pill?.textContent === text) {
        return;
    }
    if (!pill) {
        pill = document.createElement("div");
        pill.className = "o_tour_caption";
        pill.style.cssText = `position: fixed; z-index: 2147483647; pointer-events: none;
            left: 50%; bottom: 44px; transform: translateX(-50%);
            padding: 14px 26px; border-radius: 999px;
            background: rgba(20, 20, 30, 0.75); backdrop-filter: blur(12px);
            color: #fff; font: 600 20px system-ui;`;
        document.documentElement.appendChild(pill);
    }
    pill.textContent = text;
    if (!animate) {
        return; // redrawn after a page reload: same caption, no second slide-in
    }
    pill.animate(
        [
            { opacity: 0, transform: "translate(-50%, 20px)" },
            { opacity: 1, transform: "translate(-50%, 0)" },
        ],
        { duration: 400, easing: "cubic-bezier(.22,1,.36,1)" }
    );
}

// ---------- zoom, pan, zoom out, frame ----------

const ZOOM = 1.7; // how much zoom magnifies
const FRAME = 0.86; // page size inside the frame
let framed = false; // frame on: the page floats on a gradient, a bit smaller
let cam = { s: 1, x: 0, y: 0 }; // current zoom of the page

// normal page size: 1, or a bit smaller inside the frame
function baseScale() {
    return framed ? FRAME : 1;
}

// Odoo draws drop-down lists, date pickers and pop-ups in .o-main-components-container, inside <body>.
// It places them with screen coordinates, so inside the zoomed <body> they would be scaled twice and
// land far from their field. This container gets the exact opposite transform: its inside is the real screen again.
function syncOverlay() {
    const overlay = document.body && document.body.querySelector(":scope > .o-main-components-container");
    if (!overlay) {
        return;
    }
    const still = cam.s === 1 && cam.x === 0 && cam.y === 0;
    overlay.style.transformOrigin = "0 0";
    overlay.style.transition = "none";
    // out of the page flow while the camera moves: in the backend <body> is a flex column, and the
    // screen-size container below would take half of the height from the action manager (form cut in half)
    overlay.style.position = still ? "" : "absolute";
    overlay.style.top = still ? "" : "0";
    overlay.style.left = still ? "" : "0";
    // the container sits at the end of <body> (offsetTop, not 0): its own corner is not the screen corner
    const ox = overlay.offsetLeft;
    const oy = overlay.offsetTop;
    overlay.style.transform = still
        ? ""
        : `translate(${-ox}px, ${-oy}px) scale(${1 / cam.s}) translate(${-cam.x}px, ${-cam.y}px)`;
    // with a transform, the container becomes the box of its `position: fixed` pop-ups. Its own height
    // can be 0 (Point of Sale), which gives the pop-up no height: it is cut off and can't be clicked.
    // Give it the size of the screen, so the pop-ups get the whole screen again.
    overlay.style.width = still ? "" : `${innerWidth}px`;
    overlay.style.height = still ? "" : `${innerHeight}px`;
    // A screen-size box would now cover the page and take its clicks: let clicks pass through it.
    // Its children (0 px high) take clicks again, so the pop-ups inside them can still be clicked.
    // Only the children Odoo lets take clicks: some are `pointer-events: none` on purpose (website's
    // full-screen indication covers the top of the screen) and would block the clicks there.
    for (const child of overlay.children) {
        if (child.__tourPointer) {
            child.style.pointerEvents = ""; // undo ours first, to read Odoo's own value below
            child.__tourPointer = false;
        }
    }
    overlay.style.pointerEvents = "";
    if (!still) {
        const children = [...overlay.children];
        const own = children.map((child) => getComputedStyle(child).pointerEvents);
        overlay.style.pointerEvents = "none";
        children.forEach((child, i) => {
            if (own[i] !== "none") {
                child.style.pointerEvents = "auto";
                child.__tourPointer = true;
            }
        });
    }
    // a child added later (while zoomed) would inherit `none` from the container: sync it too
    if (!overlay.__tourWatched) {
        overlay.__tourWatched = true;
        new MutationObserver(syncOverlay).observe(overlay, { childList: true });
    }
}

// the container may be created after the page starts: fix it as soon as it exists
function watchOverlay() {
    syncOverlay();
    const observer = new MutationObserver(syncOverlay);
    observer.observe(document.body, { childList: true });
}

// Odoo places drop-down lists (and similar poppers) inside the page with `position: fixed` and top / left
// in screen pixels. Inside the zoomed <body> those pixels are multiplied by the zoom, so the list lands
// far from its field. Right after Odoo writes top / left, divide them by the zoom: the list is then
// drawn where Odoo wanted it. (Poppers inside .o-main-components-container are handled by syncOverlay.)
function fixFixedPoppers(records) {
    const k = cam.s;
    if (k === 1 || !document.body) {
        return;
    }
    for (const record of records) {
        const el = record.target;
        if (!(el instanceof HTMLElement) || !document.body.contains(el)) {
            continue;
        }
        if (el.style.position !== "fixed" || el.closest(".o-main-components-container")) {
            continue;
        }
        el.__tourFixed = el.__tourFixed || {};
        for (const prop of ["top", "left"]) {
            const value = el.style[prop];
            if (!value.endsWith("px") || el.__tourFixed[prop] === value) {
                continue; // not in pixels, or this is our own value
            }
            el.style[prop] = `${parseFloat(value) / k}px`;
            el.__tourFixed[prop] = el.style[prop];
        }
    }
}
new MutationObserver(fixFixedPoppers).observe(document, { subtree: true, attributes: true, attributeFilter: ["style"] });

// the page edge (<html>) cannot be clipped, so a focus or a scrollIntoView can still slide the whole
// screen away from the camera: while the camera is not at rest, put the page scroll back at once
function keepPageStill() {
    if (cam.s === 1 && !framed) {
        return;
    }
    const root = document.scrollingElement;
    if (root && (root.scrollLeft || root.scrollTop)) {
        root.scrollTo(0, 0);
    }
}
document.addEventListener("scroll", keepPageStill, { capture: true, passive: true });

function setCamera(s, x, y) {
    if (s === cam.s && x === cam.x && y === cam.y) {
        return; // camera doesn't move: no wait
    }
    cam = { s, x, y };
    const body = document.body;
    document.documentElement.style.background = framed ? "linear-gradient(135deg, #667eea, #764ba2 50%, #f093fb)" : "";
    // <html> must clip too, otherwise <body> passes its overflow up and the round corners don't cut.
    // "clip", not "hidden": a hidden page can still be scrolled by a focus or a scrollIntoView,
    // and then the whole screen slides away from the camera.
    const clipped = framed || s !== 1;
    document.documentElement.style.overflow = clipped ? "clip" : "";
    body.style.overflow = clipped ? "clip" : "";
    body.style.transformOrigin = "0 0";
    body.style.transition = "transform 1s cubic-bezier(.22,1,.36,1), border-radius .6s, box-shadow .6s";
    body.style.borderRadius = framed ? "18px" : "";
    body.style.boxShadow = framed ? "0 30px 80px rgba(0, 0, 0, 0.45)" : "";
    body.style.transform = `translate(${x}px, ${y}px) scale(${s})`;
    syncOverlay();
    if (!body.__overlayWatched) {
        body.__overlayWatched = true;
        watchOverlay();
    }
    const thisCam = cam;
    return wait(1000).then(() => {
        // back at rest: remove the transform itself, not only its values. Any transform on <body>, even
        // scale(1), makes it the box of every `position: fixed` element: on a website page that scrolls,
        // the fixed header, pop-ups and modals would then scroll away with the page.
        if (cam === thisCam && s === 1 && x === 0 && y === 0) {
            body.style.transform = "";
            body.style.transition = "";
            body.style.transformOrigin = "";
        }
    });
}

// keep the page edge right: page bigger than the screen -> no empty space,
// page smaller (frame) -> the whole page stays visible
function clamp(value, size, s) {
    const free = size - size * s;
    return Math.min(Math.max(value, Math.min(0, free)), Math.max(0, free));
}

// move the camera so the element is at the screen center, at zoom s
function focusOn(element, s) {
    keepPageStill(); // a scroll of the whole page not yet put back would make us aim at the wrong place
    const rect = element.getBoundingClientRect();
    // element center on the normal (unzoomed) page
    const cx = (rect.left + rect.width / 2 - cam.x) / cam.s;
    const cy = (rect.top + rect.height / 2 - cam.y) / cam.s;
    const x = clamp(innerWidth / 2 - cx * s, innerWidth, s);
    const y = clamp(innerHeight / 2 - cy * s, innerHeight, s);
    return setCamera(s, x, y);
}

async function zoomIn(element) {
    const rect = element.getBoundingClientRect();
    const width = rect.width / cam.s;
    const height = rect.height / cam.s;
    // zoom less on big elements, so the whole element stays on screen
    const s = Math.max(baseScale(), Math.min(ZOOM, (0.8 * innerWidth) / width, (0.8 * innerHeight) / height));
    if (s <= baseScale()) {
        return zoomOut(); // too big to zoom: stay at the normal view, centered (the frame must not slide)
    }
    await focusOn(element, s);
}

// pan: keep the current zoom, slide the camera to another element
async function panTo(element) {
    if (cam.s === baseScale()) {
        return zoomIn(element); // not zoomed yet: zoom in instead
    }
    await focusOn(element, cam.s);
}

// back to the normal view (inside the frame when it is on)
async function zoomOut() {
    const s = baseScale();
    await setCamera(s, (innerWidth - innerWidth * s) / 2, (innerHeight - innerHeight * s) / 2);
}

// frame: the page floats on a gradient with round corners and a shadow
function rememberFrame() {
    try {
        framed ? sessionStorage.setItem("o_tour_frame", "1") : sessionStorage.removeItem("o_tour_frame");
    } catch {}
}

async function frameOn() {
    framed = true;
    rememberFrame();
    await zoomOut();
}

async function frameOff() {
    framed = false;
    rememberFrame();
    await zoomOut();
}

// a new page (goto, a reload) is drawn framed again at once, without the 1 s transition,
// so the viewer does not see the frame jump away and slide back
function restoreFrame() {
    framed = true;
    const s = FRAME;
    const x = (innerWidth - innerWidth * s) / 2;
    const y = (innerHeight - innerHeight * s) / 2;
    cam = { s, x, y };
    const body = document.body;
    document.documentElement.style.background = "linear-gradient(135deg, #667eea, #764ba2 50%, #f093fb)";
    document.documentElement.style.overflow = "clip";
    body.style.overflow = "clip";
    body.style.transformOrigin = "0 0";
    body.style.borderRadius = "18px";
    body.style.boxShadow = "0 30px 80px rgba(0, 0, 0, 0.45)";
    body.style.transform = `translate(${x}px, ${y}px) scale(${s})`;
    body.__overlayWatched = true;
    watchOverlay();
}

// ---------- highlight / spotlight ----------

// purple box around the element with the given shadow; on <html> so the zoom doesn't scale it
function drawRing(element, shadow) {
    const box = document.createElement("div");
    box.className = "o_tour_ring";
    box.style.cssText = `position: fixed; z-index: 2147483646; pointer-events: none;
        border: 3px solid #7E4A75; border-radius: 12px;
        box-shadow: ${shadow};`;
    const place = () => {
        const rect = element.getBoundingClientRect();
        box.style.left = `${rect.left - 8}px`;
        box.style.top = `${rect.top - 8}px`;
        box.style.width = `${rect.width + 16}px`;
        box.style.height = `${rect.height + 16}px`;
    };
    place();
    document.documentElement.appendChild(box);
    box.animate([{ opacity: 0 }, { opacity: 1 }], 400);
    // the ring follows the element until the ring is removed: the cursor scrolls the element
    // to the center after the ring is drawn. If the element is gone, the ring goes too.
    const follow = () => {
        if (!box.isConnected) {
            return;
        }
        if (!element.isConnected) {
            box.remove(); // the click removed the element (a pop-up closed, a list changed): no ring in empty space
            return;
        }
        place();
        // the click often opens a pop-up over the element: hide the ring while something covers it,
        // or it shines through the pop-up on a button nobody is looking at
        box.style.visibility = isCovered(element) ? "hidden" : "";
        requestAnimationFrame(follow);
    };
    requestAnimationFrame(follow);
}

// true when another element (a pop-up, its dark backdrop, a drop-down) is drawn over the element's center.
// Our own cursor, ring and caption let clicks through (pointer-events: none), so they are never "on top".
function isCovered(element) {
    const rect = element.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    if (x < 0 || y < 0 || x >= innerWidth || y >= innerHeight) {
        return false; // off screen: cannot tell, keep the ring
    }
    const top = document.elementFromPoint(x, y);
    return !!top && top !== element && !element.contains(top) && !top.contains(element);
}

// highlight: ring with a small glow
function highlight(element) {
    drawRing(element, "0 0 12px 2px #B07AA599");
}

// spotlight: ring, and the rest of the page is dimmed
function spotlight(element) {
    drawRing(element, "0 0 0 9999px rgba(0, 0, 0, 0.45)");
}

// after the step's action: remove the ring (highlight or spotlight)
function ringOff() {
    document.querySelectorAll(".o_tour_ring").forEach((ring) => ring.remove()); // every ring, whatever drew it
}

// ---------- animations by name: the step's `animation` key lists them ----------

const animations = {
    zoom: zoomIn,
    pan: panTo,
    zoomOut: zoomOut,
    highlight: highlight,
    spotlight: spotlight,
    frameOn: frameOn,
    frameOff: frameOff,
};

// ---------- intro / outro ----------

const EASE = "cubic-bezier(.22,1,.36,1)";
const BOUNCE = "cubic-bezier(.34,1.56,.64,1)";

// INTRO, logo only: purple sparks rush to the center on a white screen, the four letters of the
// Odoo logo bounce in one by one from different sides, a shine, then the camera dives
// through the purple "o" into the page.
// The logo is Odoo's own image file, cut into its letters with clip-path, not drawn here.
async function intro() {
    const W = 520; // logo width on screen
    const H = W * 196 / 621; // logo file is 621 x 196
    // where each letter sits in the logo file, as clip-path insets (left / right cut, in %)
    const letters = [
        { cut: "inset(0 75.3% 0 0)", from: "scale(0) rotate(-200deg)" }, // purple o: spins in
        { cut: "inset(0 50% 0 24.7%)", from: "translateY(-420px)" }, // d: drops from the top
        { cut: "inset(0 24.7% 0 50%)", from: "translateX(520px)" }, // o: from the right
        { cut: "inset(0 0 0 75.3%)", from: "translateY(420px)" }, // o: from the bottom
    ];

    const stage = document.createElement("div");
    stage.className = "o_tour_intro";
    stage.style.cssText = `position: fixed; inset: 0; z-index: 2147483647; overflow: hidden; background: #fff;`;
    let html = `<div class="ring" style="position: absolute; left: 50%; top: 50%; width: 200px; height: 200px; margin: -100px;
            border-radius: 50%; border: 6px solid #714B67; opacity: 0;"></div>
        <div class="logo" style="position: absolute; left: 50%; top: 50%; width: ${W}px; height: ${H}px;
            margin: ${-H / 2}px 0 0 ${-W / 2}px;">`;
    for (const letter of letters) {
        html += `<div class="letter" style="position: absolute; inset: 0; clip-path: ${letter.cut}; opacity: 0;">
            <img src="/web/static/img/odoo_logo.svg" style="width: 100%; display: block;"></div>`;
    }
    html += `<div class="shine" style="position: absolute; inset: 0;
            -webkit-mask: url(/web/static/img/odoo_logo.svg) center / contain no-repeat; mask: url(/web/static/img/odoo_logo.svg) center / contain no-repeat;
            background: linear-gradient(110deg, transparent 35%, #ffffffdd 50%, transparent 65%);
            background-size: 250% 100%; background-position: 150% 0;"></div></div>`;
    stage.innerHTML = html;
    document.documentElement.appendChild(stage);
    const ring = stage.querySelector(".ring");
    const logo = stage.querySelector(".logo");
    const parts = stage.querySelectorAll(".letter");
    const shine = stage.querySelector(".shine");

    // 1. purple sparks rush in from every side to the center
    const sparks = [];
    for (let i = 0; i < 28; i++) {
        const angle = (i / 28) * Math.PI * 2;
        const dist = 650 + Math.random() * 250;
        const size = 4 + Math.random() * 8;
        const spark = document.createElement("div");
        spark.style.cssText = `position: absolute; left: 50%; top: 50%; width: ${size}px; height: ${size}px;
            border-radius: 50%; background: ${i % 3 ? "#714B67" : "#a0587f"}; will-change: transform, opacity;`;
        stage.appendChild(spark);
        sparks.push(spark.animate([
            { transform: `translate3d(${Math.cos(angle) * dist}px, ${Math.sin(angle) * dist}px, 0)`, opacity: 0 },
            { opacity: 1, offset: 0.25 },
            { transform: "translate3d(0, 0, 0)", opacity: 1 },
        ], { duration: 1400 + Math.random() * 200, easing: "cubic-bezier(.45,0,.2,1)", fill: "forwards" }));
    }
    for (const spark of sparks) {
        await spark.finished;
    }
    for (const spark of sparks) {
        spark.effect.target.remove();
    }

    // 2. impact: a purple ring bursts out
    ring.animate([{ opacity: 1, transform: "scale(.2)" }, { opacity: 0, transform: "scale(6)", borderWidth: "1px" }],
        { duration: 1300, easing: "cubic-bezier(.2,.7,.3,1)", fill: "forwards" });

    // 3. the letters bounce in one by one
    for (let i = 0; i < parts.length; i++) {
        parts[i].animate([
            { opacity: 0, transform: letters[i].from },
            { opacity: 1, transform: "none" },
        ], { duration: 950, delay: i * 200, easing: BOUNCE, fill: "forwards" });
    }
    await wait(950 + 3 * 200);

    // 4. a small pop, then a light sweeps across the logo
    logo.animate([{ transform: "scale(1)" }, { transform: "scale(1.06)" }, { transform: "scale(1)" }], { duration: 600, easing: EASE });
    await shine.animate([{ backgroundPosition: "150% 0" }, { backgroundPosition: "-50% 0" }],
        { duration: 1300, easing: "ease-in-out", fill: "forwards" }).finished;
    await wait(700);

    // 5. the camera dives through the purple "o" into the page
    logo.style.transformOrigin = "12.1% 61.7%"; // center of the purple "o" in the logo file
    logo.animate([{ transform: "scale(1)" }, { transform: "scale(40)" }],
        { duration: 900, easing: "cubic-bezier(.7,0,.9,.6)", fill: "forwards" });
    await stage.animate([{ opacity: 1 }, { opacity: 1, offset: 0.50 }, { opacity: 0 }],
        { duration: 900, fill: "forwards" }).finished;
    stage.remove();
}

// OUTRO: the Odoo logo with a soft glow and a light sweep, a purple footer with the website, then a fade
// the logo is Odoo's own image file, not drawn here
async function odooOutro() {
    const logoUrl = "/web/static/img/odoo_logo.svg";
    const stage = document.createElement("div");
    stage.className = "o_tour_outro";
    stage.style.cssText = `position: fixed; inset: 0; z-index: 2147483647; overflow: hidden;
        background: radial-gradient(circle at 50% 50%, #ffffff 0%, #f6f1f5 60%, #ece3ea 100%);
        display: flex; align-items: center; justify-content: center;`;
    stage.innerHTML = `
        <div class="glow" style="position: absolute; width: 520px; height: 520px; border-radius: 50%;
            background: radial-gradient(circle, #714B6733 0%, #714B6700 70%); opacity: 0;"></div>
        <div class="logo" style="position: relative; width: 420px; height: 133px; opacity: 0;">
            <img src="${logoUrl}" style="width: 100%; display: block;">
            <div class="shine" style="position: absolute; inset: 0;
                -webkit-mask: url(${logoUrl}) center / contain no-repeat; mask: url(${logoUrl}) center / contain no-repeat;
                background: linear-gradient(110deg, transparent 35%, #ffffffcc 50%, transparent 65%);
                background-size: 250% 100%; background-position: 150% 0;"></div>
        </div>
        <div class="footer" style="position: absolute; left: -10%; width: 120%; height: 200px; bottom: 0;
            background: #714B67;
            border-radius: 50% 50% 0 0 / 70px 70px 0 0; transform: translateY(100%);
            display: flex; align-items: center; justify-content: center;">
            <span class="site" style="color: #fff; font: 600 32px system-ui; letter-spacing: 1px; margin-top: 30px; opacity: 0;">www.odoo.com</span>
        </div>`;
    document.documentElement.appendChild(stage);
    const glow = stage.querySelector(".glow");
    const logo = stage.querySelector(".logo");
    const shine = stage.querySelector(".shine");
    const footer = stage.querySelector(".footer");
    const site = stage.querySelector(".site");

    // The outro lasts 5 s in the video (5.8 s here: the recording loses ~0.8 s of it)
    // 1. soft background fades in
    await stage.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 500, fill: "forwards" }).finished;

    // 2. logo comes in: small and blurred -> sharp, with the glow behind it
    glow.animate([{ opacity: 0, transform: "scale(.6)" }, { opacity: 1, transform: "scale(1)" }],
        { duration: 1800, easing: EASE, fill: "forwards" });
    await logo.animate([
        { opacity: 0, transform: "scale(.85)", filter: "blur(10px)" },
        { opacity: 1, transform: "scale(1)", filter: "blur(0)" },
    ], { duration: 1200, easing: EASE, fill: "forwards" }).finished;

    // 3. purple footer rises from the bottom, then the light sweeps across the logo
    footer.animate([{ transform: "translateY(100%)" }, { transform: "translateY(0)" }],
        { duration: 1000, easing: EASE, fill: "forwards" });
    site.animate([{ opacity: 0, transform: "translateY(10px)" }, { opacity: 1, transform: "translateY(0)" }],
        { duration: 800, delay: 700, easing: EASE, fill: "forwards" });
    await shine.animate([{ backgroundPosition: "150% 0" }, { backgroundPosition: "-50% 0" }],
        { duration: 1500, easing: "ease-in-out", fill: "forwards" }).finished;

    // 4. hold, while the logo grows very slowly, so the screen is never fully still.
    // No fade and no remove: the outro is the video's last screen, and record.js stops
    // the recording right after it, so removing the outro would show the page again at the end
    await logo.animate([{ transform: "scale(1)" }, { transform: "scale(1.05)" }],
        { duration: 2600, easing: "ease-out", fill: "forwards" }).finished;
}

// what record.js can call
window.odooAnim = { moveCursor, smoothScroll, caption, ringOff, intro, odooOutro, animations };

// a new page (goto, a click that reloads) starts without the pill and the cursor: draw them again
// at once, as soon as <html> exists, and without the slide-in, so the viewer sees no second animation
function restoreAfterReload() {
    if (window.top !== window) {
        return; // an iframe would draw its own second pill and cursor
    }
    try {
        const lastCaption = sessionStorage.getItem("o_tour_caption");
        if (lastCaption) {
            caption(lastCaption, false);
        }
        if (sessionStorage.getItem("o_tour_cursor")) {
            getCursor();
        }
        if (sessionStorage.getItem("o_tour_frame")) {
            if (document.body) {
                restoreFrame();
            } else {
                const bodyObserver = new MutationObserver(() => {
                    if (document.body) {
                        bodyObserver.disconnect();
                        restoreFrame();
                    }
                });
                bodyObserver.observe(document.documentElement, { childList: true });
            }
        }
    } catch {}
}
if (document.documentElement) {
    restoreAfterReload();
} else {
    const observer = new MutationObserver(() => {
        if (document.documentElement) {
            observer.disconnect();
            restoreAfterReload();
        }
    });
    observer.observe(document, { childList: true });
}
