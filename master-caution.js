import { linkedRoom, inviteLink, savedHostKey, rememberHostKey, roomRequest } from "./master-caution-room.js";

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
    {"x":1685,"y":2805,"w":107,"h":55,"off":["lamps-0.webp",480,144]},
    {"x":1685,"y":2970,"w":107,"h":55,"off":["lamps-0.webp",600,144]},
    {"x":1664,"y":2574,"w":107,"h":55,"off":["lamps-0.webp",720,144]},
    {"x":1662,"y":2516,"w":107,"h":55,"off":["lamps-0.webp",840,144]},
    {"x":1555,"y":2574,"w":107,"h":55,"off":["lamps-0.webp",0,216]},
    {"x":439,"y":3219,"w":107,"h":55,"off":["lamps-0.webp",240,216]},
    {"x":1941,"y":790,"w":107,"h":55,"off":["lamps-0.webp",360,216]},
    {"x":1552,"y":792,"w":107,"h":55,"off":["lamps-0.webp",480,216]},
    {"x":1552,"y":1260,"w":107,"h":55,"off":["lamps-0.webp",600,216]},
    {"x":1674,"y":1260,"w":107,"h":55,"off":["lamps-0.webp",720,216]},
    {"x":1614,"y":1328,"w":107,"h":55,"off":["lamps-0.webp",840,216]},
    {"x":665,"y":956,"w":107,"h":55,"off":["lamps-0.webp",0,288]},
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
    {"x":1564,"y":1455,"w":107,"h":55,"off":["lamps-0.webp",480,432]},
    {"x":1564,"y":1513,"w":107,"h":55,"off":["lamps-0.webp",600,432]},
    {"x":1580,"y":2915,"w":107,"h":55,"off":["lamps-0.webp",720,432]},
    {"x":2183,"y":3137,"w":107,"h":55,"off":["lamps-0.webp",840,432]},
    {"x":82,"y":3219,"w":107,"h":55,"off":["lamps-1.webp",120,0]},
    {"x":772,"y":901,"w":107,"h":55,"off":["lamps-1.webp",240,0]},
    {"x":201,"y":1746,"w":107,"h":55,"off":["lamps-1.webp",360,0]},
    {"x":377,"y":1952,"w":107,"h":55,"off":["lamps-1.webp",480,0]},
    {"x":1564,"y":1762,"w":107,"h":55,"off":["lamps-1.webp",600,0]},
    {"x":1924,"y":1762,"w":107,"h":55,"off":["lamps-1.webp",720,0]},
    {"x":698,"y":2042,"w":107,"h":55,"off":["lamps-1.webp",840,0]},
    {"x":806,"y":2042,"w":107,"h":55,"off":["lamps-1.webp",0,72]},
    {"x":688,"y":2611,"w":107,"h":55,"off":["lamps-1.webp",120,72]},
    {"x":865,"y":2556,"w":107,"h":55,"off":["lamps-1.webp",240,72]},
    {"x":1300,"y":2735,"w":107,"h":55,"off":["lamps-1.webp",360,72]},
    {"x":1242,"y":3462,"w":107,"h":55,"off":["lamps-1.webp",480,72]},
    {"x":1300,"y":2369,"w":107,"h":55,"off":["lamps-1.webp",600,72]},
    {"x":1357,"y":2507,"w":107,"h":55,"off":["lamps-1.webp",720,72]},
    {"x":1244,"y":2507,"w":107,"h":55,"off":["lamps-1.webp",840,72]},
    {"x":1039,"y":2611,"w":107,"h":55,"off":["lamps-1.webp",0,144]},
    {"x":703,"y":3616,"w":107,"h":55,"off":["lamps-1.webp",120,144]},
    {"x":810,"y":3616,"w":107,"h":55,"off":["lamps-1.webp",240,144]},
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
    {"x":2226,"y":2850,"w":107,"h":55,"off":["lamps-1.webp",720,288]},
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
    {"x":2362,"y":723,"w":107,"h":55,"off":["lamps-2.webp",0,144]},
    {"x":1689,"y":617,"w":107,"h":55,"off":["lamps-2.webp",120,144]},
    {"x":1689,"y":781,"w":91,"h":40,"off":["lamps-2.webp",240,144]},
    {"x":1820,"y":785,"w":91,"h":40,"off":["lamps-2.webp",360,144]},
    {"x":1689,"y":821,"w":91,"h":40,"off":["lamps-2.webp",480,144]},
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

const lampsByPosition = new Map(lamps.map(lamp => [`${lamp.x},${lamp.y}`, lamp]));
const scenarios = [
    {"system":"FLT CONT","label":"Flight Control A LOW PRESSURE","lights":[[86,1746]]},
    {"system":"FLT CONT","label":"Flight Control B LOW PRESSURE","lights":[[201,1746]]},
    {"system":"FLT CONT","label":"Standby Hydraulics LOW QUANTITY","lights":[[407,1487]]},
    {"system":"FLT CONT","label":"Standby Hydraulics LOW PRESSURE","lights":[[407,1546]]},
    {"system":"FLT CONT","label":"STBY RUD ON","lights":[[407,1603]]},
    {"system":"FLT CONT","label":"FEEL DIFF PRESS","lights":[[377,1952]]},
    {"system":"FLT CONT","label":"SPEED TRIM FAIL","lights":[[377,2007]]},
    {"system":"FLT CONT","label":"MACH TRIM FAIL","lights":[[377,2062]]},
    {"system":"FLT CONT","label":"AUTO SLAT FAIL","lights":[[377,2117]]},
    {"system":"FLT CONT","label":"YAW DAMPER","lights":[[139,2131]]},
    {"system":"ELEC","label":"DRIVE 1","lights":[[688,2611]]},
    {"system":"ELEC","label":"DRIVE 2","lights":[[1039,2611]]},
    {"system":"ELEC","label":"STANDBY PWR OFF","lights":[[865,2556]]},
    {"system":"ELEC","label":"TRANSFER BUS OFF 1","lights":[[665,3281]]},
    {"system":"ELEC","label":"TRANSFER BUS OFF 2","lights":[[1060,3281]]},
    {"system":"ELEC","label":"SOURCE OFF 1","lights":[[665,3336]]},
    {"system":"ELEC","label":"SOURCE OFF 2","lights":[[1060,3336]]},
    {"system":"ELEC","label":"BAT DISCHARGE","lights":[[698,2042]]},
    {"system":"ELEC","label":"TR UNIT","lights":[[806,2042]]},
    {"system":"ELEC","label":"ELEC","lights":[[914,2042]]},
    {"system":"IRS","label":"Left IRS FAULT","lights":[[665,956]]},
    {"system":"IRS","label":"Right IRS FAULT","lights":[[942,956]]},
    {"system":"IRS","label":"Left IRS ON DC","lights":[[772,901]]},
    {"system":"IRS","label":"Right IRS ON DC","lights":[[1053,901]]},
    {"system":"IRS","label":"Left IRS DC FAIL","lights":[[772,956]]},
    {"system":"IRS","label":"Right IRS DC FAIL","lights":[[1052,956]]},
    {"system":"IRS","label":"GPS","lights":[[689,816]]},
    {"system":"APU","label":"APU LOW OIL PRESSURE","lights":[[810,3616]]},
    {"system":"APU","label":"APU FAULT","lights":[[915,3616]]},
    {"system":"APU","label":"APU OVERSPEED","lights":[[1020,3616]]},
    {"system":"FUEL","label":"Left FILTER BYPASS","lights":[[82,3219]]},
    {"system":"FUEL","label":"Right FILTER BYPASS","lights":[[439,3219]]},
    {"system":"FUEL","label":"Tank 1 AFT LOW PRESSURE","lights":[[69,3636]]},
    {"system":"FUEL","label":"Tank 1 FWD LOW PRESSURE","lights":[[179,3636]]},
    {"system":"FUEL","label":"Tank 2 FWD LOW PRESSURE","lights":[[343,3636]]},
    {"system":"FUEL","label":"Tank 2 AFT LOW PRESSURE","lights":[[453,3636]]},
    {"system":"FUEL","label":"CTR L and CTR R LOW PRESSURE","lights":[[201,3422],[311,3422]]},
    {"system":"ANTI-ICE","label":"Left side window OVERHEAT","lights":[[1564,1455]]},
    {"system":"ANTI-ICE","label":"Left forward window OVERHEAT","lights":[[1674,1455]]},
    {"system":"ANTI-ICE","label":"Right forward window OVERHEAT","lights":[[1812,1455]]},
    {"system":"ANTI-ICE","label":"Right side window OVERHEAT","lights":[[1924,1455]]},
    {"system":"ANTI-ICE","label":"CAPT PITOT","lights":[[1564,1762]]},
    {"system":"ANTI-ICE","label":"F/O PITOT","lights":[[1924,1762]]},
    {"system":"ANTI-ICE","label":"L ELEV PITOT","lights":[[1564,1817]]},
    {"system":"ANTI-ICE","label":"R ELEV PITOT","lights":[[1924,1817]]},
    {"system":"ANTI-ICE","label":"L ALPHA VANE","lights":[[1564,1872]]},
    {"system":"ANTI-ICE","label":"R ALPHA VANE","lights":[[1924,1872]]},
    {"system":"ANTI-ICE","label":"TEMP PROBE","lights":[[1564,1927]]},
    {"system":"ANTI-ICE","label":"AUX PITOT","lights":[[1924,1927]]},
    {"system":"ENG","label":"EEC 1 ALTN","lights":[[1689,821]]},
    {"system":"ENG","label":"EEC 2 ALTN","lights":[[1820,825]]},
    {"system":"ENG","label":"ENGINE CONTROL 1","lights":[[1552,792]]},
    {"system":"ENG","label":"ENGINE CONTROL 2","lights":[[1941,790]]},
    {"system":"HYD","label":"ENG 1 pump LOW PRESSURE","lights":[[1555,2574]]},
    {"system":"HYD","label":"ELEC 2 pump LOW PRESSURE","lights":[[1664,2574]]},
    {"system":"HYD","label":"ELEC 1 pump LOW PRESSURE","lights":[[1818,2574]]},
    {"system":"HYD","label":"ENG 2 pump LOW PRESSURE","lights":[[1927,2571]]},
    {"system":"HYD","label":"ELEC 2 pump OVERHEAT","lights":[[1662,2516]]},
    {"system":"HYD","label":"ELEC 1 pump OVERHEAT","lights":[[1818,2515]]},
    {"system":"OVERHEAD","label":"ELT","lights":[[80,766]]},
    {"system":"OVERHEAD","label":"LAVATORY SMOKE","lights":[[1300,2369]]},
    {"system":"OVERHEAD","label":"EQUIP COOLING SUPPLY OFF","lights":[[1244,2507]]},
    {"system":"OVERHEAD","label":"EQUIP COOLING EXHAUST OFF","lights":[[1357,2507]]},
    {"system":"OVERHEAD","label":"FLIGHT RECORDER OFF","lights":[[2362,723]]},
    {"system":"OVERHEAD","label":"PASS OXY ON","lights":[[1819,1135]]},
    {"system":"OVERHEAD","label":"EMER EXIT LIGHTS NOT ARMED","lights":[]},
    {"system":"DOORS","label":"FWD ENTRY","lights":[[1685,2805]]},
    {"system":"DOORS","label":"AFT ENTRY","lights":[[1685,2970]]},
    {"system":"DOORS","label":"FWD SERVICE","lights":[[1794,2805]]},
    {"system":"DOORS","label":"AFT SERVICE","lights":[[1794,2970]]},
    {"system":"DOORS","label":"FWD CARGO","lights":[[1903,2860]]},
    {"system":"DOORS","label":"AFT CARGO","lights":[[1903,2915]]},
    {"system":"DOORS","label":"EQUIP","lights":[[1580,2915]]},
    {"system":"DOORS","label":"LEFT FWD OVERWING","lights":[[1687,2860]]},
    {"system":"DOORS","label":"LEFT AFT OVERWING","lights":[[1687,2915]]},
    {"system":"DOORS","label":"RIGHT FWD OVERWING","lights":[[1794,2860]]},
    {"system":"DOORS","label":"RIGHT AFT OVERWING","lights":[[1794,2915]]},
    {"system":"AIR COND","label":"CONT CAB ZONE TEMP","lights":[[2187,1967]]},
    {"system":"AIR COND","label":"FWD CAB ZONE TEMP","lights":[[2360,1967]]},
    {"system":"AIR COND","label":"AFT CAB ZONE TEMP","lights":[[2533,1967]]},
    {"system":"AIR COND","label":"Left PACK","lights":[[2226,2795]]},
    {"system":"AIR COND","label":"Right PACK","lights":[[2475,2790]]},
    {"system":"AIR COND","label":"Left WING–BODY OVERHEAT","lights":[[2226,2850]]},
    {"system":"AIR COND","label":"Right WING–BODY OVERHEAT","lights":[[2475,2845]]},
    {"system":"AIR COND","label":"Left BLEED TRIP OFF","lights":[[2226,2905]]},
    {"system":"AIR COND","label":"Right BLEED TRIP OFF","lights":[[2475,2900]]},
    {"system":"AIR COND","label":"DUAL BLEED","lights":[[2181,2262]]},
    {"system":"AIR COND","label":"AUTO FAIL","lights":[[2183,3137]]},
    {"system":"AIR COND","label":"OFF SCHED DESCENT","lights":[[2290,3137]]}
].map(scenario => ({
    ...scenario,
    lights: scenario.lights.map(position => lampsByPosition.get(position.join(",")))
}));
const panel = document.querySelector("#panel");
const context = panel.getContext("2d");
const start = document.querySelector("#advance");
const status = document.querySelector("#status");
const resetDialog = document.querySelector("#reset-dialog");
const cautions = document.querySelectorAll(".caution");
const recalls = document.querySelectorAll(".recall");
const annunciators = document.querySelectorAll(".legend span");
const createRoom = document.querySelector("#create-room");
const invite = document.querySelector("#invite-link");
const copyInvite = document.querySelector("#copy-invite");
const soloLink = document.querySelector("#solo-link");
const roomStatus = document.querySelector("#room-status");
const roomId = linkedRoom();
const guest = Boolean(roomId && !savedHostKey(roomId));
const blank = document.createElement("canvas");
blank.width = panel.width;
blank.height = panel.height;

let round = [];
let index = -1;
let cautionActive = false;
let artwork;
let room = null;
let busy = false;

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
    const scenario = round[index];
    context.drawImage(blank, 0, 0);
    for (const lamp of scenario?.lights ?? []) {
        context.save();
        context.beginPath();
        context.rect(lamp.x, lamp.y, lamp.w, lamp.h);
        context.clip();
        for (const { file, y, h } of strips) {
            if (lamp.y < y + h && lamp.y + lamp.h > y) context.drawImage(artwork.get(file), 0, y);
        }
        context.restore();
    }
    if (scenario?.lights.length === 0) {
        // The narrow NOT ARMED window has no lit patch in the original atlas.
        context.save();
        context.fillStyle = "#ffbb45";
        context.font = "bold 14px sans-serif";
        context.textAlign = "center";
        for (const [x, y, label] of [[1257, 3009, "NOT"], [1277, 2993, "ARMED"]]) {
            [...label].forEach((letter, row) => context.fillText(letter, x, y + row * 15));
        }
        context.restore();
    }
    panel.setAttribute("aria-label", scenario ? `737 overhead panel. Illuminated: ${scenario.label}` : "737 overhead panel");
    start.disabled = guest || busy || (roomId && !room);
    createRoom.disabled = busy || Boolean(room) || Boolean(roomId);
    for (const button of cautions) {
        button.disabled = !scenario || busy || (roomId && !room);
        button.classList.toggle("is-lit", cautionActive);
        button.setAttribute("aria-label", `Master Caution, ${cautionActive ? "illuminated" : "off"}. Push to reset.`);
    }
    for (const button of recalls) button.disabled = !scenario || busy || (roomId && !room);
    for (const indicator of annunciators) {
        indicator.classList.toggle("is-lit", cautionActive && indicator.textContent === scenario?.system);
    }
}

function nextScenario() {
    if (cautionActive) {
        if (!resetDialog.open) resetDialog.showModal();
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
    updateProgress();
    return true;
}

function updateProgress() {
    start.textContent = index < 0 ? "Start" : index === round.length - 1 ? "New round" : "Next";
    status.textContent = index < 0 ? "Find the illuminated light on the overhead panel." : `Scenario ${index + 1} of ${round.length}`;
}

function snapshot() {
    return { order: round.map(scenario => scenarios.indexOf(scenario)), index, active: cautionActive };
}

function applyState(state) {
    if (state.order.some(i => !scenarios[i])) throw new Error("scenario version");
    round = state.order.map(i => scenarios[i]);
    index = state.index;
    cautionActive = state.active;
    updateProgress();
    render();
}

async function changeScenario(change, action) {
    if ((guest && !action) || busy || (roomId && !room)) return;
    const before = snapshot();
    if (!change()) return;
    if (!room) {
        render();
        return;
    }
    busy = true;
    render();
    let state = before;
    try {
        const updated = guest
            ? await roomRequest(action, { id: room.id, revision: room.revision })
            : await roomRequest("write", { ...room, state: snapshot() });
        room.revision = updated.revision;
        state = updated.state;
        roomStatus.textContent = guest ? "Joined shared session." : "Hosting a shared session.";
    } catch {
        roomStatus.textContent = "Could not send the change. Try again.";
        try {
            const current = await roomRequest("read", room);
            room.revision = current.revision;
            state = current.state;
        } catch {
            // Keep the last confirmed state while the connection recovers.
        }
    } finally {
        busy = false;
        applyState(state);
    }
}

start.addEventListener("click", () => changeScenario(nextScenario));
for (const button of cautions) button.addEventListener("click", () => changeScenario(() => {
    if (!cautionActive) return false;
    cautionActive = false;
    return true;
}, "reset"));
for (const button of recalls) button.addEventListener("click", () => changeScenario(() => {
    if (cautionActive) return false;
    cautionActive = true;
    return true;
}, "recall"));

function showRoom() {
    createRoom.hidden = true;
    soloLink.hidden = false;
    if (guest) return;
    invite.value = inviteLink(room.id);
    invite.hidden = false;
    copyInvite.hidden = false;
}

createRoom.addEventListener("click", async () => {
    if (room || roomId || busy) return;
    busy = true;
    render();
    roomStatus.textContent = "Creating session…";
    try {
        const key = crypto.randomUUID();
        const opened = await roomRequest("create", { key, state: snapshot() });
        room = { id: opened.id, key, revision: opened.revision };
        rememberHostKey(room.id, key);
        history.replaceState(null, "", inviteLink(room.id));
        showRoom();
        roomStatus.textContent = "Hosting a shared session.";
        setTimeout(readRoom, 1500);
    } catch {
        roomStatus.textContent = "Could not create a session. Try again later.";
    } finally {
        busy = false;
        render();
    }
});
copyInvite.addEventListener("click", async () => {
    try {
        await navigator.clipboard.writeText(invite.value);
        roomStatus.textContent = "Participant link copied.";
    } catch {
        invite.select();
        roomStatus.textContent = "Copy the selected link to invite participants.";
    }
});

async function readRoom() {
    try {
        if (busy) {
            setTimeout(readRoom, 1500);
            return;
        }
        const current = await roomRequest("read", { id: room?.id ?? roomId });
        if (busy || (room && current.revision < room.revision)) {
            setTimeout(readRoom, 1500);
            return;
        }
        const changed = room?.revision !== current.revision;
        if (!room) {
            room = { id: roomId, key: savedHostKey(roomId), revision: current.revision };
            showRoom();
        }
        if (changed) applyState(current.state);
        room.revision = current.revision;
        roomStatus.textContent = guest ? "Joined shared session." : "Hosting a shared session.";
    } catch (error) {
        soloLink.hidden = false;
        roomStatus.textContent = error.message === "unavailable"
            ? "This session is unavailable or has expired." : "Connecting to the shared session…";
        if (error.message === "unavailable") return;
        setTimeout(readRoom, 3000);
        return;
    }
    setTimeout(readRoom, 1500);
}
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
    updateProgress();
    if (roomId) {
        roomStatus.textContent = "Connecting to the shared session…";
        void readRoom();
    }
} catch {
    status.textContent = "Panel artwork could not load. Reload to try again.";
}
