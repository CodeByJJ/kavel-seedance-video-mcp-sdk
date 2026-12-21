#!/usr/bin/env node
import readline from "node:readline";
import { buildMotionPrompt, inspectKavelMcp, MOTION_PRESETS } from "./planner.mjs";

const TOOLS = [
  {
    name: "build_motion_prompt",
    description: "Build a structured camera + audio motion prompt for Kavel AI video generation.",
    inputSchema: {
      type: "object",
      properties: {
        subject: { type: "string", description: "Main subject or photo scene" },
        action: { type: "string", description: "Desired motion or action" },
        preset: { type: "string", enum: Object.keys(MOTION_PRESETS) },
        aspect: { type: "string", enum: ["16:9", "9:16", "1:1"] },
        durationSec: { type: "number" }
      },
      required: ["subject"]
    }
  },
  {
    name: "inspect_kavel_mcp",
    description: "Query live capabilities from https://www.kavel.ai/api/mcp.",
    inputSchema: { type: "object", properties: {} }
  }
];

async function handle(msg) {
  if (msg.method === "initialize") {
    return { protocolVersion: "2025-03-26", capabilities: { tools: {} }, serverInfo: { name: "kavel-seedance-video-mcp-sdk", version: "1.0.0" } };
  }
  if (msg.method === "tools/list") return { tools: TOOLS };
  if (msg.method === "tools/call") {
    const { name, arguments: args = {} } = msg.params || {};
    if (name === "build_motion_prompt") {
      return { content: [{ type: "text", text: JSON.stringify(buildMotionPrompt(args), null, 2) }] };
    }
    if (name === "inspect_kavel_mcp") {
      const info = await inspectKavelMcp();
      return { content: [{ type: "text", text: JSON.stringify(info, null, 2) }] };
    }
    throw new Error(`Unknown tool: ${name}`);
  }
  return {};
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const rl = readline.createInterface({ input: process.stdin });
  rl.on("line", async (line) => {
    if (!line.trim()) return;
    let msg;
    try { msg = JSON.parse(line); } catch { return; }
    if (msg.id === undefined) return;
    try {
      const result = await handle(msg);
      process.stdout.write(JSON.stringify({ jsonrpc: "2.0", id: msg.id, result }) + "\n");
    } catch (err) {
      process.stdout.write(JSON.stringify({ jsonrpc: "2.0", id: msg.id, error: { code: -32000, message: err.message } }) + "\n");
    }
  });
}
export { handle };
