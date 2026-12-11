import { pieces } from "./puzzle-pieces.js?v=2";

const WIDTH = 3700;
const HEIGHT = 5400;
const MAX_PIECE_WIDTH = Math.max(...pieces.map(piece => piece.w));
const SEAM_TOLERANCE = 36;
const tray = document.querySelector("#pieces");
const board = document.querySelector("#board");
const status = document.querySelector("#status");
const start = document.querySelector("#start");
const workbench = document.querySelector("#workbench");
const seam = document.querySelector("#seam");
const completionDialog = document.querySelector("#puzzle-complete");
const preview = document.querySelector("#piece-preview");
const previewImage = document.querySelector("#preview-image");
const previewDrag = document.querySelector("#drag-preview");
const groups = new Set();
const slots = new Map();
let drag;
let previewPiece;
let completed = false;

function shuffled(items) {
    const result = [...items];
    for (let i = result.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
}

function picture(piece) {
    const img = new Image();
    img.src = `./puzzle-assets/piece-${piece.id}.webp`;
    img.alt = "";
    img.draggable = false;
    return img;
}

function begin() {
    cancelDrag();
    completed = false;
    groups.clear();
    slots.clear();
    tray.replaceChildren();
    tray.scrollTop = 0;
    board.querySelectorAll(".group").forEach(group => group.remove());
    for (const piece of shuffled(pieces)) {
        const slot = document.createElement("div");
        slot.className = "slot";
        slot.style.setProperty("--piece-width", `${piece.w / MAX_PIECE_WIDTH * 100}cqw`);
        slot.style.setProperty("--piece-ratio", `${piece.w} / ${piece.h}`);
        const tile = document.createElement("button");
        tile.type = "button";
        tile.className = "tile";
        tile.setAttribute("aria-label", `Puzzle piece ${piece.id + 1}`);
        tile.append(picture(piece));
        const inspect = document.createElement("button");
        inspect.type = "button";
        inspect.className = "inspect";
        inspect.setAttribute("aria-label", `Inspect puzzle piece ${piece.id + 1}`);
        inspect.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="10.5" cy="10.5" r="5.5"/><path d="m15 15 5 5"/></svg>';
        inspect.addEventListener("click", () => {
            previewPiece = piece;
            previewImage.src = tile.firstElementChild.src;
            preview.showModal();
        });
        slot.append(tile, inspect);
        tray.append(slot);
        slots.set(piece, slot);
        tile.addEventListener("pointerdown", event => pickUp(event, null, piece));
    }
    workbench.hidden = false;
    start.textContent = "Restart puzzle";
    status.textContent = `0 / ${pieces.length} pieces placed`;
}

function groupBounds(parts) {
    return {
        left: Math.min(...parts.map(p => p.x)),
        top: Math.min(...parts.map(p => p.y)),
        right: Math.max(...parts.map(p => p.x + p.w)),
        bottom: Math.max(...parts.map(p => p.y + p.h))
    };
}

function drawGroup(group) {
    group.element.textContent = "";
    for (const piece of group.parts) {
        const img = picture(piece);
        img.dataset.piece = piece.id;
        Object.assign(img.style, {
            left: `${piece.x / WIDTH * 100}%`,
            top: `${piece.y / HEIGHT * 100}%`,
            width: `${piece.w / WIDTH * 100}%`,
            height: `${piece.h / HEIGHT * 100}%`
        });
        group.element.append(img);
    }
}

function position(group, x, y) {
    group.x = x;
    group.y = y;
    group.element.style.transform = `translate(${x / WIDTH * 100}%, ${y / HEIGHT * 100}%)`;
}

function makeGroup(piece) {
    const element = document.createElement("div");
    element.className = "group";
    const group = { parts: [piece], element, x: 0, y: 0 };
    element.addEventListener("pointerdown", event => {
        if (event.target.dataset.piece !== undefined) pickUp(event, group, pieces[Number(event.target.dataset.piece)]);
    });
    board.append(element);
    drawGroup(group);
    return group;
}

function boardPoint(event) {
    const rect = board.getBoundingClientRect();
    return { x: (event.clientX - rect.left) * WIDTH / rect.width, y: (event.clientY - rect.top) * HEIGHT / rect.height, scale: WIDTH / rect.width };
}

function pickUp(event, existing, piece, fromPreview = false) {
    if (drag || event.button !== 0) return;
    event.preventDefault();
    const point = boardPoint(event);
    const imageRect = !existing && !fromPreview
        ? event.currentTarget.querySelector("img").getBoundingClientRect()
        : null;
    const group = existing ?? makeGroup(piece);
    drag = {
        group, existing, piece, pointer: event.pointerId,
        originalX: group.x, originalY: group.y,
        offsetX: existing ? point.x - group.x : piece.x + piece.w * (imageRect ? (event.clientX - imageRect.left) / imageRect.width : 0.5),
        offsetY: existing ? point.y - group.y : piece.y + piece.h * (imageRect ? (event.clientY - imageRect.top) / imageRect.height : 0.5)
    };
    if (!existing) slots.get(piece).classList.add("picked");
    group.element.classList.add("dragging");
    board.setPointerCapture(event.pointerId);
    move(event);
}

function edges(a, ax, ay, b, bx, by) {
    const leftA = a.x + ax, rightA = leftA + a.w;
    const topA = a.y + ay, bottomA = topA + a.h;
    const leftB = b.x + bx, rightB = leftB + b.w;
    const topB = b.y + by, bottomB = topB + b.h;
    const y1 = Math.max(topA, topB), y2 = Math.min(bottomA, bottomB);
    const x1 = Math.max(leftA, leftB), x2 = Math.min(rightA, rightB);
    return [
        { direction: "right", gap: leftB - rightA, x: leftB, y: y1, length: y2 - y1, vertical: true },
        { direction: "left", gap: leftA - rightB, x: rightB, y: y1, length: y2 - y1, vertical: true },
        { direction: "bottom", gap: topB - bottomA, x: x1, y: topB, length: x2 - x1, vertical: false },
        { direction: "top", gap: topA - bottomB, x: x1, y: bottomB, length: x2 - x1, vertical: false }
    ];
}

function fits(group, x, y) {
    const bounds = groupBounds(group.parts);
    return x + bounds.left >= 0 && y + bounds.top >= 0
        && x + bounds.right <= WIDTH && y + bounds.bottom <= HEIGHT;
}

function contact(group, scale) {
    const tolerance = Math.max(SEAM_TOLERANCE, Math.min(140, 12 * scale));
    let hit = null;
    let match = null;
    let overlap = false;
    for (const target of groups) {
        if (target === group) continue;
        const aligned = Math.hypot(group.x - target.x, group.y - target.y) <= tolerance
            && fits(group, target.x, target.y);
        for (const a of group.parts) {
            for (const b of target.parts) {
                const solvedEdges = edges(a, 0, 0, b, 0, 0);
                const currentEdges = edges(a, group.x, group.y, b, target.x, target.y);
                const horizontal = currentEdges[2].length;
                const vertical = currentEdges[0].length;
                if (horizontal > SEAM_TOLERANCE && vertical > SEAM_TOLERANCE) overlap = true;
                for (const [i, edge] of currentEdges.entries()) {
                    if (edge.length <= 0) continue;
                    const distance = Math.abs(edge.gap);
                    const solved = solvedEdges[i];
                    if (aligned && Math.abs(solved.gap) <= SEAM_TOLERANCE && solved.length > 24 && distance <= tolerance + SEAM_TOLERANCE) {
                        if (!match || distance < match.distance) match = { edge, target, distance, good: true };
                    } else if (distance <= tolerance && (!hit || distance < hit.distance)) {
                        hit = { edge, distance, good: false };
                    }
                }
                if (horizontal > SEAM_TOLERANCE && vertical > SEAM_TOLERANCE && !hit) {
                    const nearest = currentEdges.reduce((a, b) => Math.abs(a.gap) < Math.abs(b.gap) ? a : b);
                    hit = { edge: nearest, distance: Math.abs(nearest.gap), good: false };
                }
            }
        }
    }
    return match ?? hit ?? (overlap ? { good: false } : null);
}

function showSeam(hit) {
    seam.hidden = !hit?.edge;
    if (seam.hidden) return;
    const { x, y, length, vertical } = hit.edge;
    seam.classList.toggle("valid", hit.good);
    seam.style.left = `${x / WIDTH * 100}%`;
    seam.style.top = `${y / HEIGHT * 100}%`;
    seam.style.width = vertical ? "3px" : `${length / WIDTH * 100}%`;
    seam.style.height = vertical ? `${length / HEIGHT * 100}%` : "3px";
}

function move(event) {
    if (event.pointerId !== drag?.pointer) return;
    const { group, offsetX, offsetY } = drag;
    const point = boardPoint(event);
    position(group, point.x - offsetX, point.y - offsetY);
    const overBoard = point.x >= 0 && point.x <= WIDTH && point.y >= 0 && point.y <= HEIGHT;
    drag.overBoard = overBoard;
    drag.hit = overBoard ? contact(group, point.scale) : null;
    showSeam(drag.hit);
}

function cancelDrag() {
    if (!drag) return;
    const { group, existing, piece, originalX, originalY, pointer } = drag;
    drag = null;
    if (board.hasPointerCapture(pointer)) board.releasePointerCapture(pointer);
    group.element.classList.remove("dragging");
    if (existing) {
        position(group, originalX, originalY);
    } else {
        group.element.remove();
        slots.get(piece).classList.remove("picked");
    }
    showSeam(null);
}

function drop(event) {
    if (event.pointerId !== drag?.pointer) return;
    move(event);
    const { group, existing, hit, overBoard, piece, pointer } = drag;
    if (!overBoard || (hit && !hit.good) || (!hit && !fits(group, group.x, group.y))) {
        cancelDrag();
        return;
    }
    drag = null;
    if (board.hasPointerCapture(pointer)) board.releasePointerCapture(pointer);
    group.element.classList.remove("dragging");
    if (!existing) slots.get(piece).classList.add("placed");
    if (hit?.good) {
        const target = hit.target;
        target.parts.push(...group.parts);
        groups.delete(group);
        group.element.remove();
        drawGroup(target);
    } else {
        groups.add(group);
    }
    showSeam(null);
    const total = [...groups].reduce((count, item) => count + item.parts.length, 0);
    const solved = groups.size === 1 && total === pieces.length;
    status.textContent = solved ? "Puzzle complete" : `${total} / ${pieces.length} pieces placed`;
    if (solved && !completed) {
        completed = true;
        completionDialog?.showModal();
    }
}

previewDrag.addEventListener("pointerdown", event => {
    if (event.button !== 0 || !event.isPrimary || !previewPiece || drag) return;
    preview.close();
    pickUp(event, null, previewPiece, true);
});

start.addEventListener("click", begin);
board.addEventListener("pointermove", move);
board.addEventListener("pointerup", drop);
board.addEventListener("pointercancel", cancelDrag);
board.addEventListener("lostpointercapture", cancelDrag);
window.addEventListener("keydown", event => {
    if (event.key === "Escape") cancelDrag();
});
