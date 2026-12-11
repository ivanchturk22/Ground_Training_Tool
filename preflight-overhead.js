import { panel, lamps } from "./preflight-data.js?v=2";

const surface = document.querySelector("#panel");
const canvas = surface.querySelector("canvas");
const context = canvas.getContext("2d");
const check = document.querySelector("#check");
const reset = document.querySelector("#reset");
const result = document.querySelector("#result");
const menu = document.querySelector("#fuel-options");
const menuTitle = document.querySelector("#fuel-title");
const fuelCycle = ["off", "dim", "bright"];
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

function draw() {
    context.clearRect(0, 0, canvas.width, canvas.height);
    for (const strip of panel) {
        context.drawImage(artwork.get(strip.file), 0, strip.y);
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
    lamp.pristine = false;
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
    lamp.pristine = true;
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
            next = lamp.pristine ? "dim" : fuelCycle[(fuelCycle.indexOf(lamp.state) + 1) % fuelCycle.length];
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
        lamp.pristine = true;
    }
    draw();
    updateFeedback();
});
document.querySelector("#zoom").addEventListener("change", event => {
    surface.style.setProperty("--zoom", event.target.value);
});

try {
    const files = new Set(panel.map(strip => strip.file));
    for (const lamp of lamps) {
        for (const [file] of Object.values(lamp.patches)) files.add(file);
    }
    await Promise.all([...files].map(loadImage));
    for (const lamp of lamps) lamp.state = "bright";
    controls.forEach(addLamp);
    draw();
    updateFeedback();
    check.disabled = reset.disabled = false;
} catch {
    result.textContent = "Panel artwork could not load. Reload to try again.";
}
