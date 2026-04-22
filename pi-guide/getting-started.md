# Getting Started with Pi

A minimal guide to installing and running pi.

## Installation

```bash
npm install -g @mariozechner/pi-coding-agent
```

## Authentication

### API Key (Recommended)

Set your API key as an environment variable:

```bash
export ANTHROPIC_API_KEY=sk-ant-...
```

Supported providers and their environment variables:

| Provider | Environment Variable |
|----------|----------------------|
| Anthropic | `ANTHROPIC_API_KEY` |
| OpenAI | `OPENAI_API_KEY` |
| Google | `GEMINI_API_KEY` |
| Mistral | `MISTRAL_API_KEY` |
| Groq | `GROQ_API_KEY` |
| Cerebras | `CEREBRAS_API_KEY` |
| xAI | `XAI_API_KEY` |
| OpenRouter | `OPENROUTER_API_KEY` |

### OAuth Login

Use `/login` in interactive mode to authenticate via subscription:

- Claude Pro/Max
- ChatGPT Plus/Pro (Codex)
- GitHub Copilot
- Google Gemini CLI
- Google Antigravity

## Running Pi

```bash
pi
```

That's it! Pi will prompt for a model selection if you have multiple providers configured.

## Basic Usage

Type naturally to interact with pi. The agent has four default tools:

- **read** - Read file contents
- **write** - Create or overwrite files
- **edit** - Modify files using exact text replacement
- **bash** - Execute shell commands

## Quick Examples

```bash
# Interactive session
pi

# Non-interactive (prints response)
pi -p "List all TypeScript files in src/"

# Use a specific model
pi --model claude-sonnet-4

# Continue a previous session
pi -c

# Browse and select a session
pi -r
```

## Configuration

Configuration files live in `~/.pi/agent/`:

| File | Purpose |
|------|---------|
| `settings.json` | Global preferences |
| `auth.json` | API credentials |
| `AGENTS.md` | Project instructions |
| `extensions/` | Custom extensions |
| `skills/` | Capability packages |
| `prompts/` | Prompt templates |
| `themes/` | Color themes |
| `sessions/` | Session history |

## Next Steps

- [Commands](commands.md) - Learn the slash commands
- [Providers](providers.md) - Configure additional providers
- [Sessions](sessions.md) - Understand session management