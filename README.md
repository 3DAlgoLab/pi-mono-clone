# Pi Minimal Console Chat

Standalone terminal AI chat using [Pi monorepo](https://github.com/badlogic/pi-mono) packages (pi-ai/agent-core/tui).

## Quick Start

1. **Navigate**:
   ```
   cd ~/dev_repo/pi-mono-clone
   ```

2. **API Key** (OpenAI default):
   ```
   export OPENAI_API_KEY=sk-...
   # or ANTHROPIC_API_KEY, GROK_API_KEY, etc.
   ```

3. **Run**:
   ```
   npm run dev [model]
   # e.g. npm run dev xai/grok-4-fast-non-reasoning (default)
   #     npm run dev openai/gpt-4o-mini
   #     npm run dev anthropic/claude-3-5-sonnet-20240620
   ```

**Demo**:
```
Using model: xai/grok-4-fast-non-reasoning
API test successful
Pi Minimal Chat (xai/grok-4-fast-non-reasoning)

You: Hello
AI: Hi! How can I help? [streams...]

You: exit
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Run REPL (tsx src/index.ts) |
| `npm run build` | Compile TS (tsc) |

## Features

- Multi-turn messages (in-memory)
- Streaming text deltas
- 20+ providers/models (pi-ai)
- Error-resilient loop
- Ctrl+C / `exit` quit

## Structure (pi-coding-agent inspired)

- `src/index.ts`: API test → readline input → pi-ai `stream()` → delta output → append → loop
- ESM/TSX, no sessions/TUI/tools (minimal ~100 LOC)

## Install from Scratch

```
mkdir pi-chat && cd pi-chat
npm init -y
npm i @mariozechner/pi-ai @mariozechner/pi-agent-core @mariozechner/pi-tui
npm i -D typescript @types/node tsx readline-sync
# Copy tsconfig.json/package.json/src/index.ts
npm run dev
```

## Extend

- **TUI**: `@mariozechner/pi-tui` (ink/blessed)
- **Sessions**: `@mariozechner/pi-coding-agent` SessionManager
- **Tools/Agent**: `@mariozechner/pi-agent-core`
- Models: See [pi-ai models](https://github.com/badlogic/pi-mono/tree/main/packages/ai#models)

License: MIT (Pi monorepo)
