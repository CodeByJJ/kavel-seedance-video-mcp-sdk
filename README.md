# Kavel Seedance Video MCP & SDK

Kavel is a free AI video generator and AI image generator — 4K clips with sound, and images you can run without an account or a card.

A zero-dependency Node 20+ stdio MCP server, ESM & Python prompt SDK, Gemini CLI extension, Claude Code plugin, and interactive GitHub Pages motion prompt workbench built for [Kavel](https://www.kavel.ai/).

- Interactive Workbench: https://codebyjj.github.io/kavel-seedance-video-mcp-sdk/
- Web Studio: [Kavel](https://www.kavel.ai/)
- Video Tools: https://www.kavel.ai/video
- Seedance 1.5 Workflow: https://www.kavel.ai/video/seedance-1-5-pro
- Image Tools: https://www.kavel.ai/image
- Music & Custom Songs: https://www.kavel.ai/music
- GIF Speed Tool: https://www.kavel.ai/free/gif-speed-changer
- Pricing: https://www.kavel.ai/pricing
- Remote MCP Endpoint: https://www.kavel.ai/api/mcp
- Machine-Readable Docs: https://www.kavel.ai/llms.txt

## Quick Start

```bash
npm test
python3 -m unittest discover -s test
node src/mcp-server.mjs
```

## Remote MCP Configuration

```json
{
  "mcpServers": {
    "kavel": {
      "url": "https://www.kavel.ai/api/mcp"
    }
  }
}
```
