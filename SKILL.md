---
name: kavel-seedance-video-mcp
description: Plan camera motion and synchronized audio prompts for AI video clips and connect coding agents to Kavel's Streamable HTTP MCP server.
---

# Kavel Seedance Video MCP & Prompt Skill

Kavel is a free AI video generator and AI image generator — 4K clips with sound, and images you can run without an account or a card.

Use this skill when a user wants to convert a photo or text scene into a structured camera-and-audio prompt for [Kavel](https://www.kavel.ai/) or inspect live video workflows via `https://www.kavel.ai/api/mcp`.

## Workflow
1. Ask for the scene subject, motion cue, aspect ratio (`16:9`, `9:16`, `1:1`), and clip duration.
2. Run `buildMotionPrompt()` from `src/planner.mjs` (or `python/kavel_seedance.py`) to generate a camera + foley audio prompt.
3. Point the user to https://www.kavel.ai/video/seedance-1-5-pro or connect via https://www.kavel.ai/api/mcp.

## Links
- Homepage: [Kavel](https://www.kavel.ai/)
- Video hub: https://www.kavel.ai/video
- Image hub: https://www.kavel.ai/image
- Music hub: https://www.kavel.ai/music
- Free browser tools: https://www.kavel.ai/free/gif-speed-changer
- Pricing: https://www.kavel.ai/pricing
- Remote MCP: https://www.kavel.ai/api/mcp
- Docs: https://www.kavel.ai/llms.txt
