# My Setup

Personal configuration for my pi coding agent installation.

## Settings

```json
{
  "defaultModel": "minimax-m2.7:cloud",
  "defaultProvider": "ollama",
  "defaultThinkingLevel": "off",
  "theme": "dark"
}
```

## Installed Packages

| Package | Version | Purpose |
|---------|---------|---------|
| `@ollama/pi-web-search` | 0.0.5 | Web search capability |
| `@plannotator/pi-extension` | 0.19.0 | Plannotator integration |

## Providers

### Ollama (Primary)

```json
{
  "api": "openai-completions",
  "apiKey": "ollama",
  "baseUrl": "http://0.0.0.0:11434/v1"
}
```

**Models configured:**

| Model | Context | Input | Reasoning |
|-------|---------|-------|-----------|
| `kimi-k2.5:cloud` | 262144 | text, image | Yes |
| `gemma4:e4b` | 131072 | text, image | Yes |
| `minimax-m2.7:cloud` | 196608 | text | Yes |

## Extensions

### exit

Custom extension at `~/.pi/agent/extensions/exit.ts` that maps `/exit` to actually exit pi (since the default `/exit` doesn't work).

```typescript
/**
 * Exit Command Extension - handles /exit command
 * 
 * Start pi with this extension:
 *   pi -e ~/.pi/agent/extensions/exit.ts
 * 
 * Or place in ~/.pi/agent/extensions/ for auto-discovery.
 */
import type { ExtensionAPI } from "@mariozechner/pi-coding-agent";

export default function (pi: ExtensionAPI) {
	pi.on("input", async (event, ctx) => {
		// Skip extension-injected messages
		if (event.source === "extension") {
			return { action: "continue" };
		}

		// Handle /exit command
		if (event.text === "/exit") {
			ctx.ui.notify("Goodbye!", "info");
			ctx.shutdown();
			return { action: "handled" };
		}

		return { action: "continue" };
	});
}
```

## Skills

### karpathy-llm-wiki

Personal knowledge base skill for building and maintaining an LLM-powered wiki with `raw/` (source material) and `wiki/` (compiled articles) directories.
