# Extensions

Extensions are TypeScript modules that extend pi's behavior. They can register custom tools, subscribe to events, add commands, and customize the UI.

## Quick Start

Create `~/.pi/agent/extensions/my-extension.ts`:

```typescript
import type { ExtensionAPI } from "@mariozechner/pi-coding-agent";

export default function (pi: ExtensionAPI) {
  // Register a custom tool
  pi.registerTool({
    name: "greet",
    description: "Greet someone by name",
    parameters: { name: "string" },
    async execute(toolCallId, params) {
      return { content: [{ type: "text", text: `Hello, ${params.name}!` }] };
    },
  });

  // React to events
  pi.on("tool_call", async (event, ctx) => {
    if (event.toolName === "bash" && event.input.command?.includes("rm -rf")) {
      const ok = await ctx.ui.confirm("Dangerous!", "Allow rm -rf?");
      if (!ok) return { block: true, reason: "Blocked" };
    }
  });

  // Add a command
  pi.registerCommand("hello", {
    description: "Say hello",
    handler: async (args, ctx) => {
      ctx.ui.notify(`Hello ${args || "world"}!`, "info");
    },
  });
}
```

Test with:

```bash
pi -e ./my-extension.ts
```

## Extension Locations

| Location | Scope |
|----------|-------|
| `~/.pi/agent/extensions/*.ts` | Global (all projects) |
| `.pi/extensions/*.ts` | Project-local |
| Packages | Via npm or git |

Auto-discovered extensions reload with `/reload`.

## Events

Extensions subscribe to lifecycle events:

### Session Events

```typescript
pi.on("session_start", async (event, ctx) => {
  // New or resumed session
});

pi.on("session_shutdown", async (event, ctx) => {
  // Cleanup before shutdown
});

pi.on("session_before_switch", async (event, ctx) => {
  // Before /new or /resume
  return { cancel: true };  // Cancel the switch
});
```

### Agent Events

```typescript
pi.on("before_agent_start", async (event, ctx) => {
  // Before each prompt is processed
  return {
    message: { customType: "my-ext", content: "Context", display: true },
    systemPrompt: event.systemPrompt + "\n\nExtra instructions..."
  };
});

pi.on("agent_start", async (_event, ctx) => {});
pi.on("agent_end", async (event, ctx) => {
  // event.messages - messages from this turn
});

pi.on("turn_start", async (event, ctx) => {});
pi.on("turn_end", async (event, ctx) => {});
```

### Tool Events

```typescript
pi.on("tool_call", async (event, ctx) => {
  // Can block dangerous commands
  return { block: true, reason: "Blocked by extension" };
});

pi.on("tool_result", async (event, ctx) => {
  // Can modify tool output
  return { content: event.content, details: event.details };
});
```

### Input Events

```typescript
pi.on("input", async (event, ctx) => {
  // Transform or intercept user input
  if (event.text.startsWith("?"))
    return { action: "transform", text: `Brief: ${event.text.slice(1)}` };
  if (event.text === "ping")
    return { action: "handled" };  // Skip LLM
  return { action: "continue" };
});
```

## Custom Tools

```typescript
import { Type } from "@sinclair/typebox";

pi.registerTool({
  name: "todo",
  label: "Todo List",
  description: "Manage a todo list",
  promptSnippet: "Add or list items in the todo list",
  parameters: Type.Object({
    action: Type.Union([Type.Literal("add"), Type.Literal("list")]),
    item: Type.Optional(Type.String()),
  }),
  async execute(toolCallId, params, signal, onUpdate, ctx) {
    // Tool implementation
    return {
      content: [{ type: "text", text: "Result" }],
      details: { items: [...] },
      terminate: true,  // Optional: skip follow-up LLM call
    };
  },
  // Optional custom rendering
  renderCall(args, theme, context) { ... },
  renderResult(result, options, theme, context) { ... },
});
```

## Custom UI

### Dialogs

```typescript
const choice = await ctx.ui.select("Pick:", ["A", "B", "C"]);
const ok = await ctx.ui.confirm("Delete?", "Are you sure?");
const name = await ctx.ui.input("Name:", "placeholder");
const text = await ctx.ui.editor("Edit:", "initial text");
ctx.ui.notify("Done!", "info");
```

### Timed Dialogs

```typescript
const confirmed = await ctx.ui.confirm(
  "Confirm",
  "Auto-cancel in 5s?",
  { timeout: 5000 }
);
```

### Custom Components

```typescript
import { Text } from "@mariozechner/pi-tui";

const result = await ctx.ui.custom<boolean>((tui, theme, keybindings, done) => {
  const text = new Text("Press Enter to confirm", 1, 1);
  text.onKey = (key) => {
    if (key === "return") done(true);
    if (key === "escape") done(false);
    return true;
  };
  return text;
});
```

### Status & Widgets

```typescript
ctx.ui.setStatus("my-ext", "Processing...");
ctx.ui.setStatus("my-ext", undefined);  // Clear

ctx.ui.setWidget("my-widget", ["Line 1", "Line 2"]);

ctx.ui.setWorkingIndicator({ frames: ["●", "○"], intervalMs: 200 });

ctx.ui.setFooter((tui, theme) => ({
  render(width) { return [theme.fg("dim", "Custom footer")] },
  invalidate() {},
}));
```

## State Management

Store state in tool result `details` for branching support:

```typescript
let items: string[] = [];

pi.on("session_start", async (_event, ctx) => {
  // Reconstruct from session entries
  items = [];
  for (const entry of ctx.sessionManager.getBranch()) {
    if (entry.type === "message" && entry.message.role === "toolResult"
        && entry.message.toolName === "todo") {
      items = entry.message.details?.items ?? [];
    }
  }
});

pi.registerTool({
  name: "todo",
  async execute(toolCallId, params) {
    items.push(params.item);
    return {
      content: [{ type: "text", text: "Added" }],
      details: { items: [...items] },  // Persist for reconstruction
    };
  },
});
```

## Extension Styles

### Single File

```
~/.pi/agent/extensions/
└── my-extension.ts
```

### Directory with index.ts

```
~/.pi/agent/extensions/
└── my-extension/
    ├── index.ts
    ├── tools.ts
    └── utils.ts
```

### Package with Dependencies

```
~/.pi/agent/extensions/
└── my-extension/
    ├── package.json
    └── src/
        └── index.ts
```

Add `"type": "module"` to package.json for ES modules.

## Examples

See [pi-mono/examples/extensions/](https://github.com/badlogic/pi-mono/tree/main/packages/coding-agent/examples/extensions/) for 50+ working examples:

| Example | Description |
|---------|-------------|
| `hello.ts` | Minimal tool registration |
| `permission-gate.ts` | Block dangerous commands |
| `todo.ts` | Stateful tool with persistence |
| `ssh.ts` | Remote execution |
| `plan-mode/` | Full plan mode implementation |
| `snake.ts` | Game while waiting |