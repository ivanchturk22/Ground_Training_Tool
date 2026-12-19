const endpoint = "https://jsftkeahauonklpmjsku.supabase.co/rest/v1/rpc/gtt_master_caution_room";
const publishableKey = "sb_publishable_zV_wZ-MaabSytwDYxiE35w_o8jOd_Bp";
const roomPattern = /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i;

export function linkedRoom() {
    const id = new URLSearchParams(location.hash.slice(1)).get("room");
    return id && roomPattern.test(id) ? id : null;
}

export function inviteLink(id) {
    const link = new URL(location.href);
    link.hash = new URLSearchParams({ room: id });
    return link.href;
}

export function savedHostKey(id) {
    try {
        return sessionStorage.getItem("gtt-room-host:" + id);
    } catch {
        return null;
    }
}

export function rememberHostKey(id, key) {
    try {
        sessionStorage.setItem("gtt-room-host:" + id, key);
    } catch {
        // The current tab can still host the room until it reloads.
    }
}

export async function roomRequest(action, { id, key, revision, state } = {}) {
    const response = await fetch(endpoint, {
        method: "POST",
        headers: { apikey: publishableKey, "Content-Type": "application/json" },
        body: JSON.stringify({
            p_action: action, p_room: id, p_host: key, p_revision: revision, p_state: state
        }),
        cache: "no-store",
        signal: AbortSignal.timeout(6000)
    });
    if (!response.ok) throw new Error("network");
    const result = await response.json();
    if (result.error) throw new Error(result.error);
    return result;
}
