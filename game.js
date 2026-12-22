// Each outlined region has its own suggested color.
// Pictures are built from simple, editable vector shapes.
const region = (tag, attrs, color, name) =>
    `<${tag} ${attrs} fill="#ffffff" data-color="${color}" tabindex="0" role="button" aria-label="${name}"></${tag}>`;
const path = (d, color, name) => region("path", `d="${d}"`, color, name);
const circle = (cx, cy, r, color, name) =>
    region("circle", `cx="${cx}" cy="${cy}" r="${r}"`, color, name);
const ellipse = (cx, cy, rx, ry, color, name) =>
    region("ellipse", `cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"`, color, name);

// Non-paintable details (eyes, smile, and decorative lines).
const detail = markup => `<g pointer-events="none">${markup}</g>`;

function scenery(road = false) {
    return region("rect", 'x="0" y="0" width="640" height="400" stroke="none"', "#B9E8FF", "Sky")
        + circle(547, 64, 32, "#FFD75D", "Sun")
        + path("M45 77 Q29 62 47 49 Q54 28 76 40 Q97 17 115 39 Q141 34 149 56 Q165 67 150 80 Z", "#E5F3FF", "Cloud")
        + path("M0 326 Q170 314 320 326 T640 326 L640 400 L0 400 Z",
            road ? "#ADB9CB" : "#A9DF8B", road ? "Road" : "Grass")
        + (road ? detail('<path d="M0 365 H640" stroke="#fff" stroke-width="5" stroke-dasharray="35 28"/>') : "");
}

function pony(unicorn) {
    const body = unicorn ? "#FCE7FF" : "#D99B60";
    const legs = unicorn ? "#E8C4FF" : "#BD8051";
    const mane = unicorn ? "#F9A7DA" : "#8F5434";
    const tail = unicorn ? "#BCACF8" : "#8F5434";
    const hooves = unicorn ? "#A88AE0" : "#78533F";
    return scenery()
        // Tail, four legs, and hooves.
        + path("M434 205 C495 171 534 194 539 235 C543 267 520 297 493 309 C508 274 474 260 458 246 Z", tail, "Tail")
        + path("M286 258 H321 L322 327 H282 Z", legs, "Back front leg")
        + path("M404 261 H439 L448 327 H407 Z", legs, "Back hind leg")
        + path("M246 250 H281 L278 327 H239 Z", body, "Front leg")
        + path("M374 258 H412 L415 327 H373 Z", body, "Hind leg")
        + path("M282 314 H322 V330 H280 Z", hooves, "Far front hoof")
        + path("M407 314 H446 L449 330 H408 Z", hooves, "Far back hoof")
        + path("M241 314 H279 V330 H238 Z", hooves, "Front hoof")
        + path("M373 314 H414 V330 H372 Z", hooves, "Back hoof")
        // Body and neck.
        + path("M244 196 C294 169 381 178 428 197 C469 214 469 261 435 279 C393 302 286 299 244 276 C217 260 216 221 244 196 Z", body, "Body")
        + path("M207 135 Q238 130 267 148 L298 214 Q279 249 233 237 Q213 194 207 135 Z", body, "Neck")
        // Mane and ears.
        + path("M214 94 C255 68 286 90 287 128 Q304 154 285 171 Q311 191 291 218 Q270 205 267 185 Q250 178 252 153 Q228 142 214 94 Z", mane, "Mane")
        + path("M200 112 Q177 77 196 50 Q219 67 224 108 Z", body, "Ear")
        + (unicorn ? path("M171 105 L163 34 L207 96 Z", "#FFD75D", "Unicorn horn") : "")
        // Friendly head and muzzle.
        + path("M223 100 C250 104 262 127 250 163 Q241 195 208 204 L158 204 Q123 201 125 171 Q126 150 159 139 L176 112 Q195 92 223 100 Z", body, "Head")
        + path("M159 152 Q185 149 195 168 Q204 186 190 203 L158 204 Q126 203 125 178 Q125 160 159 152 Z", unicorn ? "#F6BFD9" : "#F3CAA0", "Nose")
        + detail('<ellipse cx="208" cy="135" rx="8" ry="11" fill="#362C53" stroke="none"/><circle cx="210" cy="132" r="2.5" fill="white" stroke="none"/><ellipse cx="143" cy="174" rx="3.5" ry="4" fill="#362C53" stroke="none"/><path d="M151 187 Q164 193 176 185" fill="none" stroke-width="3"/>')
        + (unicorn ? path("M342 212 L350 230 L370 232 L355 245 L359 265 L342 255 L325 265 L329 245 L314 232 L335 230 Z", "#FFD75D", "Magic star") : "");
}

function car() {
    return scenery(true)
        // The car's big, rounded body.
        + path("M91 250 Q93 226 120 219 L186 206 L231 143 Q242 131 263 131 H358 Q377 131 392 145 L448 204 L519 218 Q549 225 554 255 L554 290 Q552 305 532 305 H110 Q86 305 86 282 Z", "#F36B76", "Car body")
        + path("M209 205 L246 153 Q252 148 264 148 H298 V205 Z", "#9FDFFF", "Back window")
        + path("M315 148 H355 Q365 148 375 157 L423 205 H315 Z", "#9FDFFF", "Front window")
        + path("M86 273 H124 Q133 273 133 285 V298 H101 Q86 298 86 284 Z", "#C1CFDD", "Back bumper")
        + path("M515 273 H554 V289 Q554 305 532 305 H506 V286 Q506 273 515 273 Z", "#C1CFDD", "Front bumper")
        + path("M523 229 Q541 230 547 250 H518 Q507 250 508 240 Q509 229 523 229 Z", "#FFE080", "Headlight")
        + path("M91 238 H113 Q123 238 123 247 V260 H87 Z", "#E45C56", "Tail light")
        + detail('<path d="M307 210 V289 M437 213 Q443 230 443 249" fill="none" stroke-width="3"/><path d="M327 231 H353" fill="none" stroke-width="5"/>')
        + circle(178, 302, 43, "#424A60", "Back tire")
        + circle(178, 302, 20, "#D5DDE7", "Back wheel")
        + circle(466, 302, 43, "#424A60", "Front tire")
        + circle(466, 302, 20, "#D5DDE7", "Front wheel");
}

const drawing = document.getElementById("drawing");
const palette = document.getElementById("palette");
const autoButton = document.getElementById("auto");
const message = document.getElementById("message");
const pictureButtons = [...document.querySelectorAll("[data-picture]")];
const pictures = { unicorn: pony(true), horse: pony(false), car: car() };
const savedPictures = {};
let current = "unicorn";
let autoColor = true;
let selectedColor = "#F36B76";
let activePointer = null;

const colors = [
    ["#F36B76", "Red"], ["#FFA04E", "Orange"],
    ["#FFD75D", "Yellow"], ["#91D578", "Green"],
    ["#40C5B3", "Turquoise"], ["#70BFF2", "Blue"],
    ["#A88AE0", "Purple"], ["#F9A7DA", "Pink"],
    ["#D99B60", "Light brown"], ["#8F5434", "Brown"],
    ["#424A60", "Dark gray"], ["#FFFFFF", "White"]
];

function showPicture(name) {
    if (!savedPictures[name]) {
        const holder = document.createElement("div");
        holder.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" aria-label="${name} coloring picture"><g stroke="#362C53" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">${pictures[name]}</g></svg>`;
        savedPictures[name] = holder.firstElementChild;
    }
    current = name;
    drawing.replaceChildren(savedPictures[name]);
    pictureButtons.forEach(button => {
        button.setAttribute("aria-pressed", button.dataset.picture === name);
    });
    updateMessage();
}

function updateMode() {
    autoButton.setAttribute("aria-pressed", autoColor);
    for (const button of palette.children) {
        const chosen = !autoColor && button.dataset.color === selectedColor;
        button.setAttribute("aria-pressed", chosen);
        button.textContent = chosen ? "✓" : "";
        if (button.dataset.color === "#FFFFFF") button.style.color = "#362C53";
    }
    updateMessage();
}

function updateMessage() {
    const parts = [...drawing.querySelectorAll("[data-color]")];
    const painted = parts.filter(part => part.dataset.painted === "yes").length;
    message.textContent = parts.length && painted === parts.length
        ? "🌟 Beautiful! You colored the whole picture!"
        : autoColor ? "Tap any part of the picture!"
        : "Tap or drag to paint with your chosen color!";
}

function paint(target) {
    const part = target?.closest("[data-color]");
    if (!part || !drawing.contains(part)) return;
    part.setAttribute("fill", autoColor ? part.dataset.color : selectedColor);
    part.dataset.painted = "yes";
    updateMessage();
}

// Mouse, finger and stylus. Holding down and dragging works too.
drawing.addEventListener("pointerdown", event => {
    if (activePointer !== null || event.button !== 0) return;
    event.preventDefault();
    activePointer = event.pointerId;
    drawing.setPointerCapture(event.pointerId);
    paint(event.target);
});
drawing.addEventListener("pointermove", event => {
    if (event.pointerId === activePointer) {
        paint(document.elementFromPoint(event.clientX, event.clientY));
    }
});
function stopPainting(event) {
    if (event.pointerId === activePointer) activePointer = null;
}
drawing.addEventListener("pointerup", stopPainting);
drawing.addEventListener("pointercancel", stopPainting);
drawing.addEventListener("lostpointercapture", stopPainting);
// Keyboard users can focus a region and press Space or Enter.
drawing.addEventListener("keydown", event => {
    if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        paint(event.target);
    }
});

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
pictureButtons.forEach(button => {
    button.onclick = () => showPicture(button.dataset.picture);
});
autoButton.onclick = () => {
    autoColor = true;
    updateMode();
};
document.getElementById("clear").onclick = () => {
    drawing.querySelectorAll("[data-color]").forEach(part => {
        part.setAttribute("fill", "#ffffff");
        delete part.dataset.painted;
    });
    updateMessage();
};

showPicture(current);
updateMode();
