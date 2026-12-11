import { panel, fixedAltnLabels, lamps } from "./preflight-data.js?v=5";

const surface = document.querySelector("#panel");
const canvas = surface.querySelector("canvas");
const context = canvas.getContext("2d");
const check = document.querySelector("#check");
const reset = document.querySelector("#reset");
const result = document.querySelector("#result");
const menu = document.querySelector("#fuel-options");
const menuTitle = document.querySelector("#fuel-title");
const fuelCycle = ["bright", "dim", "off"];
const lightNames = {
    "14:55": "Left forward overwing", "14:77": "Right forward overwing",
    "14:53": "Left aft overwing", "14:75": "Right aft overwing",
    "14:140": "Left engine valve closed", "14:139": "Right engine valve closed",
    "14:146": "Left spar valve closed", "14:145": "Right spar valve closed",
    "14:88": "Left fuel filter bypass", "14:61": "Right fuel filter bypass",
    "14:71": "Left center tank pump low pressure", "14:43": "Right center tank pump low pressure",
    "14:83": "Left aft fuel pump low pressure", "14:50": "Left forward fuel pump low pressure",
    "14:72": "Right forward fuel pump low pressure", "14:44": "Right aft fuel pump low pressure",
    "fuel-crossfeed": "Crossfeed valve open"
};
const wingBanks = ["left", "right"].map(side => {
    const members = lamps.filter(lamp => lamp.bank === side);
    const x = Math.min(...members.map(lamp => lamp.x));
    const y = Math.min(...members.map(lamp => lamp.y));
    return {
        id: side + "-le-devices", members, x, y,
        w: Math.max(...members.map(lamp => lamp.x + lamp.w)) - x,
        h: Math.max(...members.map(lamp => lamp.y + lamp.h)) - y,
        expected: "off"
    };
});
const controls = [...lamps.filter(lamp => !lamp.bank), ...wingBanks];
Object.assign(lightNames, {
    "left-le-devices": "Left LE devices",
    "right-le-devices": "Right LE devices"
});
const artwork = new Map();
let checked = false;
let menuLamp;

function lampName(lamp) {
    return lightNames[lamp.id] ?? `Overhead light ${lamp.number}`;
}

async function loadImage(file) {
    const image = new Image();
    image.src = `./preflight-assets/${file}`;
    await image.decode();
    artwork.set(file, image);
}


// Match the neighbouring SPAR VALVE CLOSED indicator's face and lettering.
// The Crossfeed artwork supplies the shape and detail in every state.
function prepareCrossfeedArtwork() {
    const lamp = lamps.find(item => item.id === "fuel-crossfeed");
    const [file, x, y] = lamp.patches.dim;
    const palettes = {
        bright: [[8, 34, 85], [28, 124, 187], [61, 161, 214], [152, 207, 241], [198, 239, 255]],
        dim: [[11, 26, 53], [35, 93, 132], [57, 115, 149], [118, 150, 170], [149, 173, 192]],
        off: [[31, 35, 39], [47, 57, 64], [51, 61, 67], [59, 66, 71], [64, 69, 74]]
    };
    const levels = [25, 35, 41, 46, 60];

    for (const [state, palette] of Object.entries(palettes)) {
        const detail = document.createElement("canvas");
        detail.width = lamp.w;
        detail.height = lamp.h;
        const paint = detail.getContext("2d");
        paint.drawImage(artwork.get(file), x, y, lamp.w, lamp.h, 0, 0, lamp.w, lamp.h);
        const pixels = paint.getImageData(0, 0, lamp.w, lamp.h);
        for (let i = 0; i < pixels.data.length; i += 4) {
            const luminance = pixels.data[i] * .2126 + pixels.data[i + 1] * .7152 + pixels.data[i + 2] * .0722;
            let upper = 1;
            while (upper < levels.length - 1 && luminance > levels[upper]) upper++;
            const fraction = Math.max(0, Math.min(1, (luminance - levels[upper - 1]) / (levels[upper] - levels[upper - 1])));
            for (let channel = 0; channel < 3; channel++) {
                const low = palette[upper - 1][channel];
                pixels.data[i + channel] = low + fraction * (palette[upper][channel] - low);
            }
        }
        paint.putImageData(pixels, 0, 0);
        const key = "crossfeed-" + state;
        artwork.set(key, detail);
        lamp.patches[state] = [key, 0, 0];
    }
}

function prepareFixedAltnLabels() {
    for (const label of fixedAltnLabels) {
        const { w, h, patches } = label;
        const [file, x, y] = patches.off;
        const image = document.createElement("canvas");
        image.width = w;
        image.height = h;
        const paint = image.getContext("2d");
        paint.drawImage(artwork.get(file), x, y, w, h, 0, 0, w, h);

        // Tint down the inactive orange lettering while preserving the cover texture.
        const pixels = paint.getImageData(0, 0, w, h);
        for (let i = 0; i < pixels.data.length; i += 4) {
            const orange = pixels.data[i] - pixels.data[i + 2];
            const correction = Math.max(0, orange - 2);
            pixels.data[i] -= correction;
            pixels.data[i + 1] -= Math.floor(correction / 2);
        }
        paint.putImageData(pixels, 0, 0);
        label.image = image;
    }
}

// The original All Lights On artwork preserves the seams between LE indicators.
function drawLeadingEdgeDevices() {
    const image = artwork.get("panel-840.webp");
    for (const x of [68, 347]) {
        context.drawImage(image, x, 121, 191, 160, x + 16, 961, 191, 160);
    }
}

function draw() {
    context.clearRect(0, 0, canvas.width, canvas.height);
    for (const strip of panel) {
        context.drawImage(artwork.get(strip.file), 0, strip.y);
    }
    drawLeadingEdgeDevices();
    for (const label of fixedAltnLabels) {
        context.drawImage(label.image, label.x, label.y);
    }
    for (const lamp of lamps) {
        const patch = lamp.patches[lamp.state];
        if (!patch) continue;
        const [file, x, y] = patch;
        context.drawImage(artwork.get(file), x, y, lamp.w, lamp.h, lamp.x, lamp.y, lamp.w, lamp.h);
    }
}

function updateFeedback() {
    let errors = 0;
    for (const lamp of controls) {
        const incorrect = checked && lamp.expected !== null && lamp.state !== lamp.expected;
        if (incorrect) errors++;
        const state = lamp.state === "bright" && !lamp.fuel ? "on" : lamp.state;
        lamp.button.classList.toggle("incorrect", incorrect);
        lamp.button.setAttribute("aria-label", `${lampName(lamp)}: ${state}${incorrect ? ", incorrect" : ""}`);
    }
    result.textContent = checked ? (errors ? `${errors} incorrect` : "Preflight setup correct") : "";
}

function setState(lamp, state) {
    lamp.state = state;
    for (const member of lamp.members ?? []) member.state = state;

    draw();
    updateFeedback();
}

function showFuelMenu(lamp) {
    if (menu.open) return;
    menuLamp = lamp;
    menuTitle.textContent = lampName(lamp);
    for (const button of menu.querySelectorAll("button")) {
        button.classList.toggle("active", button.value === lamp.state);
    }
    menu.returnValue = "";
    menu.showModal();
}

function bindFuelMenu(button, lamp) {
    let timer;
    let point;
    let held = false;
    const cancel = () => {
        clearTimeout(timer);
        point = null;
    };
    button.addEventListener("pointerdown", event => {
        if (!event.isPrimary || event.button !== 0) return;
        cancel();
        held = false;
        point = { x: event.clientX, y: event.clientY };
        timer = setTimeout(() => {
            held = true;
            showFuelMenu(lamp);
        }, 500);
    });
    button.addEventListener("pointermove", event => {
        if (point && Math.hypot(event.clientX - point.x, event.clientY - point.y) > 8) cancel();
    });
    for (const event of ["pointerup", "pointercancel", "pointerleave"]) button.addEventListener(event, cancel);
    button.addEventListener("contextmenu", event => {
        event.preventDefault();
        cancel();
        held = true;
        showFuelMenu(lamp);
    });
    button.addEventListener("keydown", event => {
        if (event.key !== "ArrowDown") return;
        event.preventDefault();
        showFuelMenu(lamp);
    });
    return event => {
        const suppress = held && event.detail !== 0;
        held = false;
        return suppress;
    };
}

function addLamp(lamp, i) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "lamp";
    lamp.number = i + 1;
    lamp.button = button;
    lamp.state = "bright";
    Object.assign(button.style, {
        left: `${lamp.x / canvas.width * 100}%`,
        top: `${lamp.y / canvas.height * 100}%`,
        width: `${lamp.w / canvas.width * 100}%`,
        height: `${lamp.h / canvas.height * 100}%`
    });
    const suppress = lamp.fuel ? bindFuelMenu(button, lamp) : null;
    button.addEventListener("click", event => {
        if (suppress?.(event)) return;
        let next = lamp.state === "bright" ? "off" : "bright";
        if (lamp.fuel) {
            next = fuelCycle[(fuelCycle.indexOf(lamp.state) + 1) % fuelCycle.length];
        }
        setState(lamp, next);
    });
    surface.append(button);
}

menu.addEventListener("close", () => {
    if (menuLamp && fuelCycle.includes(menu.returnValue)) setState(menuLamp, menu.returnValue);
    menuLamp = null;
});
check.addEventListener("click", () => {
    checked = true;
    updateFeedback();
});
reset.addEventListener("click", () => {
    checked = false;
    for (const lamp of lamps) lamp.state = "bright";
    for (const lamp of controls) {
        lamp.state = "bright";
    }
    draw();
    updateFeedback();
});
document.querySelector("#zoom").addEventListener("change", event => {
    surface.style.setProperty("--zoom", event.target.value);
});

try {
    const files = new Set(panel.map(strip => strip.file));
    files.add("panel-840.webp");
    for (const lamp of lamps) {
        for (const [file] of Object.values(lamp.patches)) files.add(file);
    }
    for (const label of fixedAltnLabels) files.add(label.patches.off[0]);
    await Promise.all([...files].map(loadImage));
    prepareFixedAltnLabels();
    prepareCrossfeedArtwork();
    for (const lamp of lamps) lamp.state = "bright";
    controls.forEach(addLamp);
    draw();
    updateFeedback();
    check.disabled = reset.disabled = false;
} catch {
    result.textContent = "Panel artwork could not load. Reload to try again.";
}

