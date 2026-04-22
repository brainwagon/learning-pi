# Best Practices

Tips and patterns for getting the most out of pi.

## Session Management

### Start Fresh When Stuck

If the conversation diverges from your goal, use `/new` or navigate to an earlier branch with `/tree`.

### Label Important Points

Use `Shift+L` in `/tree` to label entries as bookmarks. This makes it easy to find key moments later.

### Use Branches for Experiments

Fork with `/fork` when exploring different approaches. Keep the main path clean while experimenting.

## Context Management

### Keep Sessions Focused

Long sessions can become unwieldy. Use `/compact` periodically to summarize progress.

### Progressive Disclosure

- Skills load on-demand, not always in context
- Prompt templates provide reusable prompts without clutter
- Context files (`AGENTS.md`) load at startup

### Compact Before Context Overflow

Don't wait for automatic compaction. If you know you'll exceed context, manually compact:

```
/compact Focus on the refactoring implementation
```

## Writing Prompts

### Be Direct

Pi understands natural language. You don't need special syntax.

```
❌ "Please utilize the read tool to examine the contents of the file at path ./src/index.ts"

✓ "Look at ./src/index.ts"
```

### Provide Context

Include relevant files and background:

```
"Look at index.ts and suggest improvements"
```

### Reference Files

Use `@` to reference files in the project:

```
@src/utils.ts @src/types.ts "Refactor these to use a shared interface"
```

## Working with Tools

### Sequential Edits

When making multiple edits to the same file, do them in order. Pi can parallelize independent operations but coordinates sequential changes.

### Check Before Destructive Actions

When pi wants to delete files or run dangerous commands, it usually asks. You can add extension confirmation for extra safety.

### Review Tool Output

Expand tool output with `Ctrl+O` to see full results. This helps verify changes.

## Extensions

### Start Simple

Begin with single-file extensions. Graduate to directories when you need multiple modules.

### Use Built-in Examples

The [examples/extensions/](https://github.com/badlogic/pi-mono/tree/main/packages/coding-agent/examples/extensions/) directory has 50+ working examples.

### Test with -e Flag

Use `pi -e ./my-extension.ts` to quickly test without installing.

## Skills

### Use Specific Descriptions

Skill descriptions determine when the agent loads them. Be specific about use cases.

### Keep Skills Self-Contained

Include all necessary scripts and references within the skill directory.

### Test Skill Loading

Use `/skill:name` to force-load and test a skill.

## Model Selection

### Match Model to Task

- Quick tasks: Use smaller/faster models
- Complex reasoning: Use larger models with thinking enabled
- Code generation: Use code-optimized models

### Cycle Favorites

Configure scoped models with `/scoped-models`, then use `Ctrl+P` to cycle.

### Adjust Thinking

Use `Shift+Tab` to cycle thinking levels:
- `off` - Fast responses, no reasoning shown
- `high` / `xhigh` - Deep analysis for complex problems

## Collaboration

### Share Sessions

Use `/share` to upload as a private GitHub gist. Share the URL for collaboration.

### Export for Documentation

Use `/export` to create HTML snapshots of sessions for documentation.

## Automation

### Script pi

```bash
# Non-interactive
pi -p "List all .ts files in src/"

# With piped input
cat README.md | pi -p "Summarize this"

# JSON mode for pipelines
pi --mode json "command" | jq '.message.content'
```

### Use RPC Mode

For integration with other tools, use RPC mode:

```bash
pi --mode rpc
```

## Troubleshooting

### Agent Not Responding

- Press Escape to cancel
- Check API key configuration
- Try switching models with `/model`

### Context Overflow

- Use `/compact` to summarize
- Start a new session with `/new`
- Navigate to a branch with `/tree`

### Unexpected Behavior

- Use `/reload` to refresh extensions
- Check `settings.json` for conflicts
- Review session history with `/tree`

## Configuration

### Global vs Project

- `~/.pi/agent/settings.json` - Global (all projects)
- `.pi/settings.json` - Project-specific (overrides global)

### Environment Variables

| Variable | Description |
|----------|-------------|
| `PI_CODING_AGENT_DIR` | Config directory (default: `~/.pi/agent`) |
| `PI_PACKAGE_DIR` | Package directory |
| `PI_SKIP_VERSION_CHECK` | Skip startup version check |
| `PI_TELEMETRY` | Enable/disable telemetry (`1` or `0`) |

