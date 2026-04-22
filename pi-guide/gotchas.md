# Gotchas

Differences between pi and Claude Code to watch out for.

## Commands

| Claude Code | pi |
|-------------|-----|
| `/clear` | `/new` |
| `/claude-code` | `/model` |
| — | `/scoped-models` |
| — | `/compact [prompt]` |

## Session Management

| Claude Code | pi |
|-------------|-----|
| Sessions via `--continue` | Sessions via `/resume` |
| — | Branch with `/fork` |
| — | Duplicate branch with `/clone` |
| — | Session tree via `/tree` |

## Thinking

| Claude Code | pi |
|-------------|-----|
| `/toggle-think` | `Shift+Tab` (cycles level) |
| `Ctrl+T` | `Ctrl+T` (collapse/expand) |

## Output

| Claude Code | pi |
|-------------|-----|
| `/export` | `/export` or `/share` (gist) |

## Project Instructions

| Claude Code | pi |
|-------------|-----|
| `CLAUDE.md` | `AGENTS.md` |

## Interactive Mode

| Claude Code | pi |
|-------------|-----|
| Queue with `Ctrl+Enter` | Queue with Enter (steering) or Alt+Enter (follow-up) |
| — | Alt+Up retrieves queued messages |
