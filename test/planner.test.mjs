import test from "node:test";
import assert from "node:assert/strict";
import { buildMotionPrompt, inspectKavelMcp } from "../src/planner.mjs";
import { handle } from "../src/mcp-server.mjs";

test("buildMotionPrompt produces structured prompt", () => {
  const res = buildMotionPrompt({ subject: "ceramic coffee cup on sunlit oak table", action: "steam curls upward", preset: "macro_reveal", aspect: "9:16", durationSec: 6 });
  assert.match(res.prompt, /ceramic coffee cup/);
  assert.equal(res.aspect, "9:16");
  assert.equal(res.durationSec, 6);
  assert.equal(res.mcpEndpoint, "https://www.kavel.ai/api/mcp");
});

test("stdio MCP server handles tools/list and tools/call", async () => {
  const list = await handle({ method: "tools/list" });
  assert.equal(list.tools.length, 2);
  const call = await handle({ method: "tools/call", params: { name: "build_motion_prompt", arguments: { subject: "neon street rain" } } });
  assert.match(call.content[0].text, /neon street rain/);
});

test("live Kavel remote MCP endpoint responds", async () => {
  const live = await inspectKavelMcp();
  assert.equal(live.initStatus, 200);
  assert.equal(live.listStatus, 200);
});
