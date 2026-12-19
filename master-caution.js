// Coordinates match the original 2712 × 4282 artwork in preflight-assets.
const strips = [{"file":"panel-0.webp","y":0,"h":420},{"file":"panel-420.webp","y":420,"h":420},{"file":"panel-840.webp","y":840,"h":420},{"file":"panel-1260.webp","y":1260,"h":420},{"file":"panel-1680.webp","y":1680,"h":420},{"file":"panel-2100.webp","y":2100,"h":420},{"file":"panel-2520.webp","y":2520,"h":210},{"file":"panel-2730.webp","y":2730,"h":210},{"file":"panel-2940.webp","y":2940,"h":210},{"file":"panel-3150.webp","y":3150,"h":210},{"file":"panel-3360.webp","y":3360,"h":420},{"file":"panel-3780.webp","y":3780,"h":420},{"file":"panel-4200.webp","y":4200,"h":82}];
const lamps = [
    {"x":80,"y":766,"w":107,"h":55,"off":["lamps-0.webp",0,0]},
    {"x":689,"y":816,"w":107,"h":55,"off":["lamps-0.webp",120,0]},
    {"x":772,"y":956,"w":107,"h":55,"off":["lamps-0.webp",240,0]},
    {"x":1052,"y":956,"w":107,"h":55,"off":["lamps-0.webp",360,0]},
    {"x":311,"y":3422,"w":107,"h":55,"off":["lamps-0.webp",600,0]},
    {"x":453,"y":3636,"w":107,"h":55,"off":["lamps-0.webp",840,0]},
    {"x":1924,"y":1455,"w":107,"h":55,"off":["lamps-0.webp",0,72]},
    {"x":1924,"y":1513,"w":107,"h":55,"off":["lamps-0.webp",120,72]},
    {"x":1903,"y":2915,"w":107,"h":55,"off":["lamps-0.webp",240,72]},
    {"x":2529,"y":3137,"w":107,"h":55,"off":["lamps-0.webp",360,72]},
    {"x":1903,"y":2860,"w":107,"h":55,"off":["lamps-0.webp",480,72]},
    {"x":179,"y":3636,"w":107,"h":55,"off":["lamps-0.webp",720,72]},
    {"x":1674,"y":1455,"w":107,"h":55,"off":["lamps-0.webp",840,72]},
    {"x":1674,"y":1513,"w":107,"h":55,"off":["lamps-0.webp",0,144]},
    {"x":1687,"y":2915,"w":107,"h":55,"off":["lamps-0.webp",120,144]},
    {"x":2290,"y":3137,"w":107,"h":55,"off":["lamps-0.webp",240,144]},
    {"x":1687,"y":2860,"w":107,"h":55,"off":["lamps-0.webp",360,144]},
    {"x":1685,"y":2805,"w":107,"h":55,"off":["lamps-0.webp",480,144],"system":"DOORS","label":"FWD ENTRY"},
    {"x":1685,"y":2970,"w":107,"h":55,"off":["lamps-0.webp",600,144]},
    {"x":1664,"y":2574,"w":107,"h":55,"off":["lamps-0.webp",720,144]},
    {"x":1662,"y":2516,"w":107,"h":55,"off":["lamps-0.webp",840,144]},
    {"x":1555,"y":2574,"w":107,"h":55,"off":["lamps-0.webp",0,216],"system":"HYD","label":"ENG 1 pump LOW PRESSURE"},
    {"x":439,"y":3219,"w":107,"h":55,"off":["lamps-0.webp",240,216]},
    {"x":1941,"y":790,"w":107,"h":55,"off":["lamps-0.webp",360,216]},
    {"x":1552,"y":792,"w":107,"h":55,"off":["lamps-0.webp",480,216]},
    {"x":1552,"y":1260,"w":107,"h":55,"off":["lamps-0.webp",600,216]},
    {"x":1674,"y":1260,"w":107,"h":55,"off":["lamps-0.webp",720,216]},
    {"x":1614,"y":1328,"w":107,"h":55,"off":["lamps-0.webp",840,216]},
    {"x":665,"y":956,"w":107,"h":55,"off":["lamps-0.webp",0,288],"system":"IRS","label":"Left IRS FAULT"},
    {"x":407,"y":1546,"w":107,"h":55,"off":["lamps-0.webp",120,288]},
    {"x":407,"y":1603,"w":107,"h":55,"off":["lamps-0.webp",240,288]},
    {"x":942,"y":956,"w":107,"h":55,"off":["lamps-0.webp",360,288]},
    {"x":201,"y":3422,"w":107,"h":55,"off":["lamps-0.webp",600,288]},
    {"x":343,"y":3636,"w":107,"h":55,"off":["lamps-0.webp",840,288]},
    {"x":1812,"y":1455,"w":107,"h":55,"off":["lamps-0.webp",0,360]},
    {"x":1812,"y":1513,"w":107,"h":55,"off":["lamps-0.webp",120,360]},
    {"x":1794,"y":2915,"w":107,"h":55,"off":["lamps-0.webp",240,360]},
    {"x":2397,"y":3137,"w":107,"h":55,"off":["lamps-0.webp",360,360]},
    {"x":1794,"y":2860,"w":107,"h":55,"off":["lamps-0.webp",480,360]},
    {"x":1794,"y":2805,"w":107,"h":55,"off":["lamps-0.webp",600,360]},
    {"x":1794,"y":2970,"w":107,"h":55,"off":["lamps-0.webp",720,360]},
    {"x":1818,"y":2515,"w":107,"h":55,"off":["lamps-0.webp",840,360]},
    {"x":1818,"y":2574,"w":107,"h":55,"off":["lamps-0.webp",0,432]},
    {"x":1927,"y":2571,"w":107,"h":55,"off":["lamps-0.webp",120,432]},
    {"x":69,"y":3636,"w":107,"h":55,"off":["lamps-0.webp",360,432]},
    {"x":1564,"y":1455,"w":107,"h":55,"off":["lamps-0.webp",480,432],"system":"ANTI-ICE","label":"Left side window OVERHEAT"},
    {"x":1564,"y":1513,"w":107,"h":55,"off":["lamps-0.webp",600,432]},
    {"x":1580,"y":2915,"w":107,"h":55,"off":["lamps-0.webp",720,432]},
    {"x":2183,"y":3137,"w":107,"h":55,"off":["lamps-0.webp",840,432]},
    {"x":82,"y":3219,"w":107,"h":55,"off":["lamps-1.webp",120,0],"system":"FUEL","label":"Left FILTER BYPASS"},
    {"x":772,"y":901,"w":107,"h":55,"off":["lamps-1.webp",240,0]},
    {"x":201,"y":1746,"w":107,"h":55,"off":["lamps-1.webp",360,0]},
    {"x":377,"y":1952,"w":107,"h":55,"off":["lamps-1.webp",480,0],"system":"FLT CONT","label":"FEEL DIFF PRESS"},
    {"x":1564,"y":1762,"w":107,"h":55,"off":["lamps-1.webp",600,0]},
    {"x":1924,"y":1762,"w":107,"h":55,"off":["lamps-1.webp",720,0]},
    {"x":698,"y":2042,"w":107,"h":55,"off":["lamps-1.webp",840,0]},
    {"x":806,"y":2042,"w":107,"h":55,"off":["lamps-1.webp",0,72]},
    {"x":688,"y":2611,"w":107,"h":55,"off":["lamps-1.webp",120,72]},
    {"x":865,"y":2556,"w":107,"h":55,"off":["lamps-1.webp",240,72],"system":"ELEC","label":"STANDBY PWR OFF"},
    {"x":1300,"y":2735,"w":107,"h":55,"off":["lamps-1.webp",360,72]},
    {"x":1242,"y":3462,"w":107,"h":55,"off":["lamps-1.webp",480,72]},
    {"x":1300,"y":2369,"w":107,"h":55,"off":["lamps-1.webp",600,72]},
    {"x":1357,"y":2507,"w":107,"h":55,"off":["lamps-1.webp",720,72]},
    {"x":1244,"y":2507,"w":107,"h":55,"off":["lamps-1.webp",840,72]},
    {"x":1039,"y":2611,"w":107,"h":55,"off":["lamps-1.webp",0,144]},
    {"x":703,"y":3616,"w":107,"h":55,"off":["lamps-1.webp",120,144]},
    {"x":810,"y":3616,"w":107,"h":55,"off":["lamps-1.webp",240,144],"system":"APU","label":"LOW OIL PRESSURE"},
    {"x":915,"y":3616,"w":107,"h":55,"off":["lamps-1.webp",360,144]},
    {"x":1020,"y":3616,"w":107,"h":55,"off":["lamps-1.webp",480,144]},
    {"x":914,"y":2042,"w":107,"h":55,"off":["lamps-1.webp",600,144]},
    {"x":377,"y":2007,"w":107,"h":55,"off":["lamps-1.webp",720,144]},
    {"x":1564,"y":1817,"w":107,"h":55,"off":["lamps-1.webp",840,144]},
    {"x":1924,"y":1817,"w":107,"h":55,"off":["lamps-1.webp",0,216]},
    {"x":1913,"y":2089,"w":107,"h":55,"off":["lamps-1.webp",120,216]},
    {"x":2226,"y":2795,"w":107,"h":55,"off":["lamps-1.webp",240,216]},
    {"x":2475,"y":2790,"w":107,"h":55,"off":["lamps-1.webp",360,216]},
    {"x":2187,"y":1967,"w":107,"h":55,"off":["lamps-1.webp",480,216]},
    {"x":2360,"y":1967,"w":107,"h":55,"off":["lamps-1.webp",600,216]},
    {"x":2181,"y":2262,"w":107,"h":55,"off":["lamps-1.webp",720,216]},
    {"x":2533,"y":1967,"w":107,"h":55,"off":["lamps-1.webp",840,216]},
    {"x":1804,"y":2089,"w":107,"h":55,"off":["lamps-1.webp",0,288]},
    {"x":1555,"y":2199,"w":107,"h":55,"off":["lamps-1.webp",120,288]},
    {"x":377,"y":2062,"w":107,"h":55,"off":["lamps-1.webp",240,288]},
    {"x":1564,"y":1872,"w":107,"h":55,"off":["lamps-1.webp",360,288]},
    {"x":1924,"y":1872,"w":107,"h":55,"off":["lamps-1.webp",480,288]},
    {"x":1913,"y":2144,"w":107,"h":55,"off":["lamps-1.webp",600,288]},
    {"x":2226,"y":2850,"w":107,"h":55,"off":["lamps-1.webp",720,288],"system":"AIR COND","label":"Left WING–BODY OVERHEAT"},
    {"x":2475,"y":2845,"w":107,"h":55,"off":["lamps-1.webp",840,288]},
    {"x":1804,"y":2144,"w":107,"h":55,"off":["lamps-1.webp",0,360]},
    {"x":1662,"y":2142,"w":107,"h":55,"off":["lamps-1.webp",120,360]},
    {"x":377,"y":2117,"w":107,"h":55,"off":["lamps-1.webp",240,360]},
    {"x":1564,"y":1927,"w":107,"h":55,"off":["lamps-1.webp",360,360]},
    {"x":1924,"y":1927,"w":107,"h":55,"off":["lamps-1.webp",480,360]},
    {"x":1913,"y":2199,"w":107,"h":55,"off":["lamps-1.webp",600,360]},
    {"x":2226,"y":2905,"w":107,"h":55,"off":["lamps-1.webp",720,360]},
    {"x":2475,"y":2900,"w":107,"h":55,"off":["lamps-1.webp",840,360]},
    {"x":1804,"y":2199,"w":107,"h":55,"off":["lamps-1.webp",0,432]},
    {"x":1662,"y":2197,"w":107,"h":55,"off":["lamps-1.webp",120,432]},
    {"x":377,"y":2172,"w":107,"h":55,"off":["lamps-1.webp",240,432]},
    {"x":665,"y":3281,"w":107,"h":55,"off":["lamps-1.webp",360,432]},
    {"x":436,"y":2993,"w":107,"h":55,"off":["lamps-1.webp",600,432]},
    {"x":82,"y":2987,"w":107,"h":55,"off":["lamps-1.webp",840,432]},
    {"x":861,"y":2981,"w":107,"h":55,"off":["lamps-2.webp",0,0]},
    {"x":862,"y":3391,"w":107,"h":55,"off":["lamps-2.webp",120,0]},
    {"x":1060,"y":3281,"w":107,"h":55,"off":["lamps-2.webp",240,0]},
    {"x":665,"y":3336,"w":107,"h":55,"off":["lamps-2.webp",360,0]},
    {"x":436,"y":3048,"w":107,"h":55,"off":["lamps-2.webp",600,0]},
    {"x":82,"y":3042,"w":107,"h":55,"off":["lamps-2.webp",840,0]},
    {"x":1060,"y":3336,"w":107,"h":55,"off":["lamps-2.webp",0,72]},
    {"x":665,"y":3391,"w":107,"h":55,"off":["lamps-2.webp",120,72]},
    {"x":1060,"y":3391,"w":107,"h":55,"off":["lamps-2.webp",240,72]},
    {"x":139,"y":2131,"w":107,"h":55,"off":["lamps-2.webp",360,72]},
    {"x":1053,"y":901,"w":107,"h":55,"off":["lamps-2.webp",480,72]},
    {"x":1941,"y":736,"w":107,"h":55,"off":["lamps-2.webp",600,72]},
    {"x":1796,"y":617,"w":107,"h":55,"off":["lamps-2.webp",720,72]},
    {"x":1819,"y":1135,"w":107,"h":55,"off":["lamps-2.webp",840,72]},
    {"x":2362,"y":723,"w":107,"h":55,"off":["lamps-2.webp",0,144],"system":"OVERHEAD","label":"FLIGHT RECORDER OFF"},
    {"x":1689,"y":617,"w":107,"h":55,"off":["lamps-2.webp",120,144]},
    {"x":1689,"y":781,"w":91,"h":40,"off":["lamps-2.webp",240,144]},
    {"x":1820,"y":785,"w":91,"h":40,"off":["lamps-2.webp",360,144]},
    {"x":1689,"y":821,"w":91,"h":40,"off":["lamps-2.webp",480,144],"system":"ENG","label":"EEC 1 ALTN"},
    {"x":1820,"y":825,"w":91,"h":40,"off":["lamps-2.webp",600,144]},
    {"x":1553,"y":737,"w":107,"h":55,"off":["lamps-2.webp",720,144]},
    {"x":665,"y":901,"w":107,"h":55,"off":["lamps-2.webp",840,144]},
    {"x":86,"y":1746,"w":107,"h":55,"off":["lamps-2.webp",0,216]},
    {"x":407,"y":1487,"w":107,"h":55,"off":["lamps-2.webp",120,216]},
    {"x":620,"y":1336,"w":107,"h":55,"off":["lamps-2.webp",240,216]},
    {"x":251,"y":1331,"w":107,"h":55,"off":["lamps-2.webp",360,216]},
    {"x":942,"y":901,"w":107,"h":55,"off":["lamps-2.webp",480,216]},
    {"x":803,"y":816,"w":107,"h":55,"off":["lamps-2.webp",600,216]},
    {"x":917,"y":816,"w":107,"h":55,"off":["lamps-2.webp",720,216]},
    {"x":507,"y":966,"w":25,"h":31,"off":["lamps-2.webp",840,216]},
    {"x":476,"y":976,"w":28,"h":31,"off":["lamps-2.webp",0,288]},
    {"x":447,"y":986,"w":25,"h":31,"off":["lamps-2.webp",120,288]},
    {"x":415,"y":995,"w":25,"h":30,"off":["lamps-2.webp",240,288]},
    {"x":507,"y":997,"w":27,"h":32,"off":["lamps-2.webp",360,288]},
    {"x":384,"y":1005,"w":28,"h":30,"off":["lamps-2.webp",480,288]},
    {"x":475,"y":1007,"w":29,"h":33,"off":["lamps-2.webp",600,288]},
    {"x":352,"y":1015,"w":28,"h":30,"off":["lamps-2.webp",720,288]},
    {"x":444,"y":1017,"w":28,"h":32,"off":["lamps-2.webp",840,288]},
    {"x":415,"y":1025,"w":26,"h":33,"off":["lamps-2.webp",0,360]},
    {"x":507,"y":1029,"w":27,"h":32,"off":["lamps-2.webp",120,360]},
    {"x":384,"y":1035,"w":28,"h":64,"off":["lamps-2.webp",240,360]},
    {"x":475,"y":1038,"w":29,"h":33,"off":["lamps-2.webp",360,360]},
    {"x":352,"y":1045,"w":29,"h":64,"off":["lamps-2.webp",480,360]},
    {"x":444,"y":1048,"w":28,"h":33,"off":["lamps-2.webp",600,360]},
    {"x":415,"y":1057,"w":26,"h":33,"off":["lamps-2.webp",720,360]},
    {"x":73,"y":967,"w":25,"h":30,"off":["lamps-2.webp",840,360]},
    {"x":105,"y":976,"w":25,"h":31,"off":["lamps-2.webp",0,432]},
    {"x":137,"y":986,"w":25,"h":29,"off":["lamps-2.webp",120,432]},
    {"x":165,"y":996,"w":25,"h":29,"off":["lamps-2.webp",240,432]},
    {"x":73,"y":998,"w":25,"h":31,"off":["lamps-2.webp",360,432]},
    {"x":197,"y":1005,"w":25,"h":30,"off":["lamps-2.webp",480,432]},
    {"x":105,"y":1007,"w":25,"h":32,"off":["lamps-2.webp",600,432]},
    {"x":227,"y":1015,"w":27,"h":30,"off":["lamps-2.webp",720,432]},
    {"x":137,"y":1017,"w":25,"h":30,"off":["lamps-2.webp",840,432]},
    {"x":165,"y":1027,"w":25,"h":29,"off":["lamps-3.webp",0,0]},
    {"x":73,"y":1030,"w":25,"h":31,"off":["lamps-3.webp",120,0]},
    {"x":197,"y":1035,"w":25,"h":64,"off":["lamps-3.webp",240,0]},
    {"x":105,"y":1039,"w":25,"h":32,"off":["lamps-3.webp",360,0]},
    {"x":227,"y":1046,"w":27,"h":63,"off":["lamps-3.webp",480,0]},
    {"x":137,"y":1049,"w":25,"h":30,"off":["lamps-3.webp",600,0]},
    {"x":165,"y":1058,"w":25,"h":31,"off":["lamps-3.webp",720,0]},
    {"x":258,"y":3220,"w":105,"h":54,"off":["lamps-3.webp",120,72]}
];

// Source rectangles in the flight controls atlas and destinations on the overhead.
const flightControlsFile = "master-caution-flight-controls.webp";
const flightControls = [[0, 0, 102, 102, 717, 1073], [105, 0, 102, 102, 998, 1073], [0, 103, 64, 108, 224, 3500], [82, 103, 64, 108, 326, 3500], [164, 103, 64, 108, 86, 3715], [246, 103, 64, 108, 190, 3717], [328, 103, 64, 108, 368, 3713], [410, 103, 64, 108, 475, 3712], [210, 0, 82, 94, 917, 2365], [294, 0, 82, 94, 1044, 2365], [0, 227, 56, 62, 1253, 3171], [59, 227, 56, 62, 1399, 3171], [118, 227, 56, 62, 1480, 4009], [177, 227, 56, 62, 2111, 4009], [236, 227, 56, 62, 2354, 4014], [295, 227, 56, 62, 2445, 4014], [499, 0, 151, 39, 2226, 3282], [499, 42, 151, 41, 2226, 3501], [0, 292, 457, 58, 680, 363], [458, 292, 168, 19, 969, 725]];

const scenarios = lamps.filter(lamp => lamp.system);
const panel = document.querySelector("#panel");
const context = panel.getContext("2d");
const start = document.querySelector("#advance");
const status = document.querySelector("#status");
const resetHint = document.querySelector("#reset-hint");
const cautions = document.querySelectorAll(".caution");
const recalls = document.querySelectorAll(".recall");
const annunciators = document.querySelectorAll(".legend span");
const blank = document.createElement("canvas");
blank.width = panel.width;
blank.height = panel.height;

let round = [];
let index = -1;
let cautionActive = false;
let artwork;

function paintBlank() {
    const paint = blank.getContext("2d");
    for (const { file, y } of strips) paint.drawImage(artwork.get(file), 0, y);
    const controls = artwork.get(flightControlsFile);
    for (const [sx, sy, w, h, x, y] of flightControls) {
        paint.drawImage(controls, sx, sy, w, h, x, y, w, h);
    }
    for (const { x, y, w, h, off: [file, sx, sy] } of lamps) {
        paint.drawImage(artwork.get(file), sx, sy, w, h, x, y, w, h);
    }
}

function render() {
    const lamp = round[index];
    context.drawImage(blank, 0, 0);
    if (lamp) {
        context.save();
        context.beginPath();
        context.rect(lamp.x, lamp.y, lamp.w, lamp.h);
        context.clip();
        for (const { file, y, h } of strips) {
            if (lamp.y < y + h && lamp.y + lamp.h > y) context.drawImage(artwork.get(file), 0, y);
        }
        context.restore();
    }
    panel.setAttribute("aria-label", lamp ? `737 overhead panel. Illuminated: ${lamp.label}` : "737 overhead panel");
    for (const button of cautions) {
        button.disabled = !lamp;
        button.classList.toggle("is-lit", cautionActive);
        button.setAttribute("aria-label", `Master Caution, ${cautionActive ? "illuminated" : "off"}. Push to reset.`);
    }
    for (const button of recalls) button.disabled = !lamp;
    for (const indicator of annunciators) {
        indicator.classList.toggle("is-lit", cautionActive && indicator.textContent === lamp?.system);
    }
}

function nextScenario() {
    if (cautionActive) {
        resetHint.textContent = "After identifying the alert, reset MASTER CAUTION to re-arm the system for the next alert.";
        return;
    }
    if (index === round.length - 1) {
        round = [...scenarios];
        for (let i = round.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [round[i], round[j]] = [round[j], round[i]];
        }
        index = -1;
    }
    index++;
    cautionActive = true;
    start.textContent = index === round.length - 1 ? "New round" : "Next";
    status.textContent = `Scenario ${index + 1} of ${round.length}`;
    render();
}

start.addEventListener("click", nextScenario);
for (const button of cautions) button.addEventListener("click", () => {
    cautionActive = false;
    resetHint.textContent = "";
    render();
});
for (const button of recalls) button.addEventListener("click", () => {
    cautionActive = true;
    render();
});
document.querySelector("#zoom").addEventListener("change", event => {
    panel.parentElement.dataset.view = event.target.value;
});

try {
    const files = new Set([...strips.map(strip => strip.file), ...lamps.map(lamp => lamp.off[0])]);
    files.add(flightControlsFile);
    artwork = new Map(await Promise.all([...files].map(async file => {
        const image = new Image();
        image.src = `./preflight-assets/${file}`;
        await image.decode();
        return [file, image];
    })));
    paintBlank();
    render();
    start.disabled = false;
    status.textContent = "Find the illuminated light on the overhead panel.";
} catch {
    status.textContent = "Panel artwork could not load. Reload to try again.";
}
