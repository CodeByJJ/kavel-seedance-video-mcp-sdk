export const MOTION_PRESETS = {
  dolly_in: { camera: "slow dolly-in at eye level", audio: "subtle room tone with gentle natural ambience" },
  orbit_360: { camera: "smooth 180-degree orbital pan around subject", audio: "crisp foley and atmospheric breeze" },
  handheld_doc: { camera: "natural handheld documentary tracking shot", audio: "authentic environmental street sound" },
  macro_reveal: { camera: "steady macro pull-back reveal with shallow depth of field", audio: "soft tactile foley soundscape" }
};

export function buildMotionPrompt({ subject, action, preset = "dolly_in", aspect = "16:9", durationSec = 5 }) {
  if (!subject || !String(subject).trim()) throw new Error("subject is required");
  const p = MOTION_PRESETS[preset] || MOTION_PRESETS.dolly_in;
  const dur = Math.max(3, Math.min(15, Number(durationSec) || 5));
  const cleanSubject = String(subject).trim();
  const cleanAction = String(action || "subtle natural movement and expressive lighting shift").trim();
  const prompt = [
    `${cleanSubject}, ${cleanAction}.`,
    `Camera: ${p.camera}.`,
    `Sound: ${p.audio}.`,
    `Aspect: ${aspect}, Duration: ${dur}s, crisp temporal consistency.`
  ].join(" ");
  return {
    prompt,
    preset: MOTION_PRESETS[preset] ? preset : "dolly_in",
    aspect,
    durationSec: dur,
    studioUrl: "https://www.kavel.ai/video/seedance-1-5-pro",
    mcpEndpoint: "https://www.kavel.ai/api/mcp"
  };
}

export async function inspectKavelMcp(endpoint = "https://www.kavel.ai/api/mcp") {
  const headers = { "Content-Type": "application/json", "Accept": "application/json, text/event-stream" };
  const initRes = await fetch(endpoint, {
    method: "POST",
    headers,
    body: JSON.stringify({
      jsonrpc: "2.0",
      id: 1,
      method: "initialize",
      params: { protocolVersion: "2025-03-26", capabilities: {}, clientInfo: { name: "kavel-seedance-video-mcp-sdk", version: "1.0.0" } }
    })
  });
  const sid = initRes.headers.get("mcp-session-id");
  const listRes = await fetch(endpoint, {
    method: "POST",
    headers: sid ? { ...headers, "mcp-session-id": sid } : headers,
    body: JSON.stringify({ jsonrpc: "2.0", id: 2, method: "tools/list", params: {} })
  });
  return { initStatus: initRes.status, listStatus: listRes.status, body: await listRes.text() };
}
