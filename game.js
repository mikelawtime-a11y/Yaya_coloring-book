
// Brush radius. Change this to make the brush bigger or smaller.
let brushSize = 10;

let regionId = 0;

// Each region has its own clipped painting layer.
const region = (tag, attrs, color, name) => {
    const id = `clip-${++regionId}`;

    return `
        <g>
            <defs>
                <clipPath id="${id}">
                    <${tag} ${attrs} />
                </clipPath>
            </defs>

            <${tag} ${attrs}
                fill="#ffffff"
                data-color="${color}"
                tabindex="0"
                role="button"
                aria-label="${name}">
            </${tag}>

            <g class="brush-layer"
               clip-path="url(#${id})"
               pointer-events="none">
            </g>

            <${tag} ${attrs}
                fill="none"
                pointer-events="none">
            </${tag}>
        </g>
    `;
};

const path = (d, color, name) =>
    region("path", `d="${d}"`, color, name);

const circle = (cx, cy, r, color, name) =>
    region(
        "circle",
        `cx="${cx}" cy="${cy}" r="${r}"`,
        color,
        name
    );

const detail = markup =>
    `<g pointer-events="none">${markup}</g>`;

// Background scenery.
function scenery(road = false) {
    return region(
        "rect",
        'x="0" y="0" width="640" height="400" stroke="none"',
        "#B9E8FF",
        "Sky"
    )
        + circle(547, 64, 32, "#FFD75D", "Sun")

        + path(
            "M45 77 Q29 62 47 49 Q54 28 76 40 Q97 17 115 39 Q141 34 149 56 Q165 67 150 80 Z",
            "#E5F3FF",
            "Cloud"
        )

        + path(
            "M0 326 Q170 314 320 326 T640 326 L640 400 L0 400 Z",
            road ? "#ADB9CB" : "#A9DF8B",
            road ? "Road" : "Grass"
        )

        + (
            road
                ? detail(
                    '<path d="M0 365 H640" stroke="#fff" stroke-width="5" stroke-dasharray="35 28"/>'
                )
                : ""
        );
}

// Unicorn and horse.
function pony(unicorn) {
    const body = unicorn ? "#FCE7FF" : "#D99B60";
    const legs = unicorn ? "#E8C4FF" : "#BD8051";
    const mane = unicorn ? "#F9A7DA" : "#8F5434";
    const tail = unicorn ? "#BCACF8" : "#8F5434";
    const hooves = unicorn ? "#A88AE0" : "#78533F";

    return scenery()

        // Tail.
        + path(
            "M434 205 C495 171 534 194 539 235 C543 267 520 297 493 309 C508 274 474 260 458 246 Z",
            tail,
            "Tail"
        )

        // Legs.
        + path(
            "M286 258 H321 L322 327 H282 Z",
            legs,
            "Back front leg"
        )

        + path(
            "M404 261 H439 L448 327 H407 Z",
            legs,
            "Back hind leg"
        )

        + path(
            "M246 250 H281 L278 327 H239 Z",
            body,
            "Front leg"
        )

        + path(
            "M374 258 H412 L415 327 H373 Z",
            body,
            "Hind leg"
        )

        // Hooves.
        + path(
            "M282 314 H322 V330 H280 Z",
            hooves,
            "Far front hoof"
        )

        + path(
            "M407 314 H446 L449 330 H408 Z",
            hooves,
            "Far back hoof"
        )

        + path(
            "M241 314 H279 V330 H238 Z",
            hooves,
            "Front hoof"
        )

        + path(
            "M373 314 H414 V330 H372 Z",
            hooves,
            "Back hoof"
        )

        // Body.
        + path(
            "M244 196 C294 169 381 178 428 197 C469 214 469 261 435 279 C393 302 286 299 244 276 C217 260 216 221 244 196 Z",
            body,
            "Body"
        )

        // Neck.
        + path(
            "M207 135 Q238 130 267 148 L298 214 Q279 249 233 237 Q213 194 207 135 Z",
            body,
            "Neck"
        )

        // Mane.
        + path(
            "M214 94 C255 68 286 90 287 128 Q304 154 285 171 Q311 191 291 218 Q270 205 267 185 Q250 178 252 153 Q228 142 214 94 Z",
            mane,
            "Mane"
        )

        // Ear.
        + path(
            "M200 112 Q177 77 196 50 Q219 67 224 108 Z",
            body,
            "Ear"
        )

        // Unicorn horn.
        + (
            unicorn
                ? path(
                    "M171 105 L163 34 L207 96 Z",
                    "#FFD75D",
                    "Unicorn horn"
                )
                : ""
        )

        // Head.
        + path(
            "M223 100 C250 104 262 127 250 163 Q241 195 208 204 L158 204 Q123 201 125 171 Q126 150 159 139 L176 112 Q195 92 223 100 Z",
            body,
            "Head"
        )

        // Nose.
        + path(
            "M159 152 Q185 149 195 168 Q204 186 190 203 L158 204 Q126 203 125 178 Q125 160 159 152 Z",
            unicorn ? "#F6BFD9" : "#F3CAA0",
            "Nose"
        )

        // Eyes and smile.
        + detail(`
            <ellipse cx="208" cy="135" rx="8" ry="11"
                     fill="#362C53" stroke="none"/>

            <circle cx="210" cy="132" r="2.5"
                    fill="white" stroke="none"/>

            <ellipse cx="143" cy="174" rx="3.5" ry="4"
                     fill="#362C53" stroke="none"/>

            <path d="M151 187 Q164 193 176 185"
                  fill="none" stroke-width="3"/>
        `)

        // Magic star.
        + (
            unicorn
                ? path(
                    "M342 212 L350 230 L370 232 L355 245 L359 265 L342 255 L325 265 L329 245 L314 232 L335 230 Z",
                    "#FFD75D",
                    "Magic star"
                )
                : ""
        );
}

// Car.
function car() {
    return scenery(true)

        // Car body.
        + path(
            "M91 250 Q93 226 120 219 L186 206 L231 143 Q242 131 263 131 H358 Q377 131 392 145 L448 204 L519 218 Q549 225 554 255 L554 290 Q552 305 532 305 H110 Q86 305 86 282 Z",
            "#F36B76",
            "Car body"
        )

        // Windows.
        + path(
            "M209 205 L246 153 Q252 148 264 148 H298 V205 Z",
            "#9FDFFF",
            "Back window"
        )

        + path(
            "M315 148 H355 Q365 148 375 157 L423 205 H315 Z",
            "#9FDFFF",
            "Front window"
        )

        // Bumpers.
        + path(
            "M86 273 H124 Q133 273 133 285 V298 H101 Q86 298 86 284 Z",
            "#C1CFDD",
            "Back bumper"
        )

        + path(
            "M515 273 H554 V289 Q554 305 532 305 H506 V286 Q506 273 515 273 Z",
            "#C1CFDD",
            "Front bumper"
        )

        // Lights.
        + path(
            "M523 229 Q541 230 547 250 H518 Q507 250 508 240 Q509 229 523 229 Z",
            "#FFE080",
            "Headlight"
        )

        + path(
            "M91 238 H113 Q123 238 123 247 V260 H87 Z",
            "#E45C56",
            "Tail light"
        )

        // Doors and handles.
        + detail(`
            <path d="M307 210 V289 M437 213 Q443 230 443 249"
                  fill="none" stroke-width="3"/>

            <path d="M327 231 H353"
                  fill="none" stroke-width="5"/>
        `)

        // Wheels.
        + circle(178, 302, 43, "#424A60", "Back tire")
        + circle(178, 302, 20, "#D5DDE7", "Back wheel")
        + circle(466, 302, 43, "#424A60", "Front tire")
        + circle(466, 302, 20, "#D5DDE7", "Front wheel");
}


// Original, simplified pop-star portraits for the coloring book.
function star(cx, cy, radius, color, name) {
    const points = Array.from({ length: 10 }, (_, i) => {
        const angle = -Math.PI / 2 + i * Math.PI / 5;
        const r = i % 2 === 0 ? radius : radius * 0.45;
        return `${cx + Math.cos(angle) * r},${cy + Math.sin(angle) * r}`;
    }).join(" ");

    return region("polygon", `points="${points}"`, color, name);
}

function idol(name) {
    const styles = {
        rumi: { hair: "#8F67CE", highlight: "#BBA2EE", shirt: "#FFF0B5", jacket: "#A88AE0", skin: "#F6CDAE", sky: "#E9DDFF", accent: "#70BFF2" },
        zoey: { hair: "#41485D", highlight: "#68728D", shirt: "#FEE0A3", jacket: "#45C6B4", skin: "#F4C59F", sky: "#D9F5EC", accent: "#F9A7DA" },
        mira: { hair: "#ED7C91", highlight: "#F8A6AF", shirt: "#F6D8EE", jacket: "#DE6D87", skin: "#F6CDAE", sky: "#FFE1E9", accent: "#A88AE0" }
    };

    const c = styles[name];

    // A simple stage with big stars.
    let art = region(
        "rect",
        'x="0" y="0" width="640" height="400" stroke="none"',
        c.sky, "Stage background"
    )
        + path("M0 351 Q320 326 640 351 L640 400 H0 Z", "#C6B4E9", "Stage floor")
        + star(93, 82, 29, "#FFD75D", "Left star")
        + star(547, 91, 35, "#FFD75D", "Right star")
        + star(523, 286, 22, c.accent, "Small star");

    // Hair behind the face and shoulders: three distinct silhouettes.
    if (name === "rumi") {
        art += path("M237 165 C208 138 202 91 239 59 Q281 22 335 37 Q400 29 429 94 Q447 142 407 192 L378 230 H250 Z", c.hair, "Hair behind head")
            + path("M406 151 Q455 146 459 188 Q480 216 461 238 Q482 267 464 291 Q474 322 448 343 L412 329 Q406 306 421 287 Q401 262 418 240 Q398 214 412 191 Z", c.hair, "Long braid")
            + detail('<path d="M429 176 Q448 190 440 207 M428 229 Q447 244 440 263 M433 282 Q453 297 443 314" fill="none" stroke-width="3"/>');
    } else if (name === "zoey") {
        art += circle(229, 64, 34, c.hair, "Left hair bun")
            + circle(413, 65, 34, c.hair, "Right hair bun")
            + path("M232 167 Q203 124 222 82 Q247 38 320 39 Q393 38 419 79 Q445 123 411 174 L390 220 H247 Z", c.hair, "Short hair");
    } else {
        art += path("M224 108 Q218 36 317 32 Q410 26 433 98 L446 230 Q470 294 448 347 Q424 316 401 303 Q382 335 352 345 L283 285 Q258 330 222 350 Q238 291 213 253 Q189 212 224 108 Z", c.hair, "Long flowing hair")
            + detail('<path d="M231 178 Q212 264 242 304 M416 175 Q428 243 446 285" fill="none" stroke-width="3"/>');
    }

    // Neck, jacket, and sleeves, drawn separately for easy coloring.
    art += path("M294 199 H346 L347 242 Q320 268 293 242 Z", c.skin, "Neck")
        + path("M261 229 Q235 226 210 250 L183 227 L155 253 Q184 300 231 307 L260 286 Z", c.jacket, "Left sleeve")
        + path("M379 231 Q412 229 429 261 L455 336 L420 350 L385 297 Z", c.jacket, "Right sleeve")
        + path("M435 331 Q453 326 465 342 Q470 357 457 365 Q439 371 427 349 Z", c.skin, "Right hand")
        + path("M275 229 Q320 249 365 229 L397 273 L397 369 H243 L243 273 Z", c.shirt, "Shirt")
        + path("M275 229 Q248 231 232 259 L232 369 H292 L286 282 Z", c.jacket, "Left jacket panel")
        + path("M365 229 Q392 231 408 259 L408 369 H348 L354 282 Z", c.jacket, "Right jacket panel")
        + path("M243 355 H397 V380 H243 Z", "#53556D", "Waistband")
        + star(320, 306, 20, c.accent, "Shirt star");

    // A microphone in a raised hand.
    art += path("M164 211 L184 216 L172 257 L152 251 Z", "#8892AE", "Microphone handle")
        + path("M156 182 Q168 170 181 179 Q194 186 190 201 L184 218 L161 212 Q147 205 151 192 Z", "#626781", "Microphone top")
        + path("M153 237 Q146 221 159 215 L173 219 Q189 223 182 242 Q172 255 157 250 Z", c.skin, "Left hand");

    // Ears and face.
    art += circle(234, 156, 17, c.skin, "Left ear")
        + circle(406, 156, 17, c.skin, "Right ear")
        + path("M245 102 Q259 64 320 65 Q381 64 395 102 L397 162 Q393 196 357 216 Q320 236 283 216 Q247 196 243 162 Z", c.skin, "Face");

    // Hair in front of the face.
    if (name === "rumi") {
        art += path("M231 128 Q215 91 245 59 Q275 28 326 39 Q386 31 411 74 Q426 104 402 138 L383 116 Q355 110 342 85 Q307 116 245 123 L238 149 Z", c.hair, "Purple swept fringe")
            + path("M258 82 Q285 48 337 53 Q304 62 286 89 Z", c.highlight, "Hair highlight");
    } else if (name === "zoey") {
        art += path("M230 130 Q209 92 241 58 Q278 31 324 44 Q369 30 403 62 Q434 92 409 130 L389 112 Q367 109 358 85 Q337 111 307 117 L281 95 Q263 117 242 123 L238 153 Z", c.hair, "Dark bangs")
            + path("M244 81 Q257 62 278 58 L273 80 L250 99 Z", c.highlight, "Hair shine");
    } else {
        art += path("M225 137 Q211 94 243 57 Q276 28 320 40 Q370 26 402 59 Q430 87 414 141 L397 159 L386 117 Q345 105 320 76 Q292 107 250 117 L242 160 Z", c.hair, "Pink center-parted fringe")
            + path("M250 77 Q271 51 305 53 L285 70 L261 97 Z", c.highlight, "Hair shine");
    }

    // Facial lines stay visible even when the face is painted.
    art += detail(`
        <path d="M266 134 Q280 127 295 134 M345 134 Q360 127 374 134" fill="none" stroke-width="3"/>
        <ellipse cx="282" cy="150" rx="10" ry="14" fill="#362C53" stroke="none"/>
        <ellipse cx="358" cy="150" rx="10" ry="14" fill="#362C53" stroke="none"/>
        <circle cx="285" cy="146" r="3" fill="white" stroke="none"/>
        <circle cx="361" cy="146" r="3" fill="white" stroke="none"/>
        <path d="M319 164 Q313 172 322 175 M303 188 Q320 204 337 188" fill="none" stroke-width="3"/>
    `);

    // Each portrait gets one different accessory.
    if (name === "rumi") {
        art += star(395, 99, 13, "#FFD75D", "Star hair clip");
    } else if (name === "zoey") {
        art += circle(239, 181, 7, "#FFD75D", "Left earring")
            + circle(401, 181, 7, "#FFD75D", "Right earring");
    } else {
        art += path("M393 110 L411 98 L420 117 L402 129 Z", "#FFD75D", "Diamond hair clip");
    }

    return art;
}

// Game elements.
const drawing = document.getElementById("drawing");
const palette = document.getElementById("palette");
const autoButton = document.getElementById("auto");
const message = document.getElementById("message");

const pictureButtons = [
    ...document.querySelectorAll("[data-picture]")
];

// Available pictures.
const pictures = {
    unicorn: pony(true),
    rumi: idol("rumi"),
    zoey: idol("zoey"),
    mira: idol("mira"),
    car: car()
};

const savedPictures = {};

let current = "unicorn";
let autoColor = true;
let selectedColor = "#F36B76";

let activePointer = null;
let lastPoint = null;

// Color palette.
const colors = [
    ["#F36B76", "Red"],
    ["#FFA04E", "Orange"],
    ["#FFD75D", "Yellow"],
    ["#91D578", "Green"],
    ["#40C5B3", "Turquoise"],
    ["#70BFF2", "Blue"],
    ["#A88AE0", "Purple"],
    ["#F9A7DA", "Pink"],
    ["#D99B60", "Light brown"],
    ["#8F5434", "Brown"],
    ["#424A60", "Dark gray"],
    ["#FFFFFF", "White"]
];

// Show a picture and preserve previous brush marks.
function showPicture(name) {
    if (!savedPictures[name]) {
        const holder = document.createElement("div");

        holder.innerHTML = `
            <svg xmlns="http://www.w3.org/2000/svg"
                 viewBox="0 0 640 400"
                 aria-label="${name} coloring picture">

                <g stroke="#362C53"
                   stroke-width="4"
                   stroke-linecap="round"
                   stroke-linejoin="round">

                    ${pictures[name]}

                </g>
            </svg>
        `;

        savedPictures[name] = holder.firstElementChild;
    }

    current = name;

    drawing.replaceChildren(savedPictures[name]);

    pictureButtons.forEach(button => {
        button.setAttribute(
            "aria-pressed",
            button.dataset.picture === name
        );
    });

    updateMessage();
}

// Update auto/manual color mode.
function updateMode() {
    autoButton.setAttribute("aria-pressed", autoColor);

    for (const button of palette.children) {
        const chosen =
            !autoColor &&
            button.dataset.color === selectedColor;

        button.setAttribute("aria-pressed", chosen);

        button.textContent = chosen ? "✓" : "";

        if (button.dataset.color === "#FFFFFF") {
            button.style.color = "#362C53";
        }
    }

    updateMessage();
}

function updateMessage() {
    message.textContent = autoColor
        ? "Move your finger or mouse to paint!"
        : "Paint with your chosen color!";
}

// Paint only the small area under the brush.
function paint(target, clientX, clientY) {
    const part = target?.closest("[data-color]");

    if (!part || !drawing.contains(part)) return;

    const svg = part.ownerSVGElement;
    const matrix = svg.getScreenCTM();

    if (!matrix) return;

    // Convert screen coordinates into SVG coordinates.
    const point = svg.createSVGPoint();

    point.x = clientX;
    point.y = clientY;

    const position = point.matrixTransform(
        matrix.inverse()
    );

    // Create a small brush mark.
    const mark = document.createElementNS(
        "http://www.w3.org/2000/svg",
        "circle"
    );

    mark.setAttribute("cx", position.x);
    mark.setAttribute("cy", position.y);
    mark.setAttribute("r", brushSize);
    mark.setAttribute("stroke", "none");

    mark.setAttribute(
        "fill",
        autoColor ? part.dataset.color : selectedColor
    );

    // Add the brush mark to the correct clipped region.
    part.nextElementSibling.appendChild(mark);
}

// Start painting with mouse or finger.
drawing.addEventListener("pointerdown", event => {
    if (activePointer !== null || event.button !== 0) {
        return;
    }

    event.preventDefault();

    activePointer = event.pointerId;

    lastPoint = {
        x: event.clientX,
        y: event.clientY
    };

    drawing.setPointerCapture(event.pointerId);

    paint(
        event.target,
        event.clientX,
        event.clientY
    );
});

// Continue painting while dragging.
drawing.addEventListener("pointermove", event => {
    if (event.pointerId !== activePointer || !lastPoint) {
        return;
    }

    const dx = event.clientX - lastPoint.x;
    const dy = event.clientY - lastPoint.y;

    const distance = Math.hypot(dx, dy);

    // Small steps prevent gaps in the brush strokes.
    const steps = Math.max(
        1,
        Math.ceil(distance / 3)
    );

    for (let i = 1; i <= steps; i++) {
        const x = lastPoint.x + dx * i / steps;
        const y = lastPoint.y + dy * i / steps;

        const target = document.elementFromPoint(x, y);

        paint(target, x, y);
    }

    lastPoint = {
        x: event.clientX,
        y: event.clientY
    };
});

// Stop painting.
function stopPainting(event) {
    if (event.pointerId === activePointer) {
        activePointer = null;
        lastPoint = null;
    }
}

drawing.addEventListener("pointerup", stopPainting);
drawing.addEventListener("pointercancel", stopPainting);
drawing.addEventListener("lostpointercapture", stopPainting);

// Optional keyboard support.
drawing.addEventListener("keydown", event => {
    if (event.key !== "Enter" && event.key !== " ") {
        return;
    }

    const part = event.target.closest("[data-color]");

    if (!part) return;

    event.preventDefault();

    const rect = part.getBoundingClientRect();

    paint(
        part,
        rect.left + rect.width / 2,
        rect.top + rect.height / 2
    );
});

// Generate palette buttons.
for (const [color, name] of colors) {
    const button = document.createElement("button");

    button.className = "swatch";
    button.style.background = color;
    button.dataset.color = color;

    button.setAttribute("aria-label", name);
    button.title = name;

    button.onclick = () => {
        selectedColor = color;
        autoColor = false;

        updateMode();
    };

    palette.append(button);
}

// Picture selection.
pictureButtons.forEach(button => {
    button.onclick = () => {
        showPicture(button.dataset.picture);
    };
});

// Automatic color mode.
autoButton.onclick = () => {
    autoColor = true;

    updateMode();
};

// Clear the current picture.
document.getElementById("clear").onclick = () => {
    drawing.querySelectorAll(".brush-layer").forEach(layer => {
        layer.replaceChildren();
    });

    updateMessage();
};

// Start the game.
showPicture(current);
updateMode();

const brushButtons = [
    ...document.querySelectorAll("#brushSizes button")
];

function setBrushSize(size) {
    brushSize = size;

    const index = brushButtons.findIndex(
        button => Number(button.dataset.size) === size
    );

    brushButtons.forEach((button, i) => {
        button.classList.toggle("filled", i <= index);

        button.setAttribute("aria-pressed", i === index);
    });

    document.getElementById("brushSizes").style.setProperty(
        "--progress",
        `${index / (brushButtons.length - 1) * 100}%`
    );
}

brushButtons.forEach(button => {
    button.onclick = () => {
        setBrushSize(Number(button.dataset.size));
    };
});

setBrushSize(brushSize);
