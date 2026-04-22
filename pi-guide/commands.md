# Commands

Slash commands provide quick access to pi functionality. Type `/` in the editor to see available commands.

## Built-in Commands

### Session Management

| Command | Description |
|---------|-------------|
| `/new` | Start a new session |
| `/resume` | Browse and switch sessions |
| `/session` | Show session info (file, ID, tokens, cost) |
| `/name <title>` | Set session display name |
| `/tree` | Navigate session tree |
| `/fork` | Create branch from previous message |
| `/clone` | Duplicate current branch |
| `/compact [prompt]` | Compact context (optional custom instructions) |

### Authentication

| Command | Description |
|---------|-------------|
| `/login` | OAuth login (Claude, ChatGPT, etc.) |
| `/logout` | Clear credentials |

### Model Selection

| Command | Description |
|---------|-------------|
| `/model` | Open model selector |
| `/scoped-models` | Enable/disable models for cycling |

### Tools & Output

| Command | Description |
|---------|-------------|
| `/copy` | Copy last assistant message |
| `/export [file]` | Export session to HTML |
| `/share` | Upload as private GitHub gist |
| `/reload` | Reload extensions, skills, prompts, themes |

### Settings

| Command | Description |
|---------|-------------|
| `/settings` | Open settings UI |
| `/hotkeys` | Show keyboard shortcuts |
| `/changelog` | Display version history |

### Other

| Command | Description |
|---------|-------------|
| `/quit` | Exit pi |

## Keyboard Shortcuts

### Navigation

| Key | Action |
|-----|--------|
| `Ctrl+L` | Open model selector |
| `Ctrl+P` / `Shift+Ctrl+P` | Cycle scoped models |
| `Escape` | Cancel/abort |
| `Escape` twice | Open `/tree` |

### Editor

| Key | Action |
|-----|--------|
| `Ctrl+C` | Clear editor |
| `Ctrl+C` twice | Quit |
| `Shift+Tab` | Cycle thinking level |
| `Ctrl+O` | Collapse/expand tool output |
| `Ctrl+T` | Collapse/expand thinking |

### File Reference

| Key | Action |
|-----|--------|
| `@` | Fuzzy-search project files |
| Tab | Path completion |
| `Ctrl+V` | Paste image |
| `!command` | Run bash, send output to LLM |
| `!!command` | Run bash without sending output |

### Multi-line Input

| Key | Action |
|-----|--------|
| `Shift+Enter` | New line |
| `Ctrl+Enter` (Windows Terminal) | New line |

## Message Queue

Submit messages while the agent works:

| Key | Action |
|-----|--------|
| Enter | Queue *steering* message (delivered after current turn) |
| `Alt+Enter` | Queue *follow-up* message (delivered after agent finishes) |
| Escape | Abort and restore queued messages |
| `Alt+Up` | Retrieve queued messages to editor |

### Delivery Modes

- **Steering** - Interrupts current thinking, delivered after current tool
- **Follow-up** - Waits for agent to finish all work
- Configure via `/settings`: `steeringMode` and `followUpMode`

## Custom Commands

Extensions can register custom commands:

```typescript
pi.registerCommand("deploy", {
  description: "Deploy to an environment",
  getArgumentCompletions: (prefix) => {
    const envs = ["dev", "staging", "prod"];
    return envs.filter(e => e.startsWith(prefix)).map(e => ({ value: e }));
  },
  handler: async (args, ctx) => {
    ctx.ui.notify(`Deploying to ${args}`, "info");
  },
});
```

Usage:
```
/deploy staging
/deploy dev --verbose
```

## Skills as Commands

Skills register as `/skill:name`:

```bash
/skill:brave-search "query"
/skill:pdf-tools extract document.pdf
```

## Prompt Templates

Prompt templates expand via `/name`:

```bash
/my-template arg
/code-review
/docs
```

## Extension Commands

Multiple extensions can register the same command name. Pi suffixes them:

```
/review      # First registered
/review:1    # Second registered
/review:2    # Third registered
```

## Help

- `/hotkeys` - Show all keyboard shortcuts
- Type `/` in editor - Show available commands
- Check extension documentation for custom commands