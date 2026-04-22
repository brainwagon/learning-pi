# Sessions

Sessions are stored as JSONL files in `~/.pi/agent/sessions/`, organized by working directory. They use a tree structure that enables in-place branching without creating new files.

## Starting Sessions

| Command | Description |
|---------|-------------|
| `pi` | Start new session |
| `pi -c` | Continue most recent session |
| `pi -r` | Browse and select session |
| `pi --session <path>` | Use specific session file |
| `pi --fork <path>` | Fork existing session into new file |
| `pi --no-session` | Ephemeral mode (not saved) |

## Session Commands

Inside pi, use these commands:

- `/new` - Start a new session
- `/resume` - Browse and switch sessions
- `/session` - Show current session info (file, ID, tokens, cost)
- `/name <title>` - Set session display name

## Branching

### /tree - Navigate Session Tree

Navigate to any previous point in the session:

- **Search** - Type to filter entries
- **Navigate** - Arrow keys or `Ctrl+←/→` to jump between branches
- **Fold/Unfold** - Collapse branches to focus on key points
- **Filter modes** - `Ctrl+O` cycles through filter options:
  - Default (all)
  - No tools
  - User-only
  - Labeled-only
  - All (with timestamps)

### /fork - Create Branch

Create a new session from a previous user message:

1. Press `Shift+L` to label entries as bookmarks
2. Select a previous point with `/tree`
3. The editor restores the prompt for modification
4. Changes create a new branch

### /clone - Duplicate Branch

Duplicate the current active branch into a new session file:

- All history up to current point is copied
- New session opens with empty editor
- Use `/clone` when you want a clean slate with history preserved

### CLI Forking

```bash
# Fork specific session into new file
pi --fork ~/.pi/agent/sessions/.../session.jsonl

# Fork by partial UUID
pi --fork abc123
```

## Compaction

Long sessions can exceed context limits. Compaction summarizes older messages.

### Manual Compaction

```bash
/compact                           # Basic compaction
/compact Focus on recent changes   # With custom instructions
```

### Automatic Compaction

Enabled by default. Triggers when:
- Context overflow occurs (recovers and retries)
- Approaching limit (proactive)

Configure in `/settings` or `settings.json`.

### How Compaction Works

1. Older messages are summarized into a compact entry
2. Full history remains in the JSONL file
3. Use `/tree` to revisit any previous state

### Custom Compaction

Create an extension for custom summarization:

```typescript
pi.on("session_before_compact", async (event, ctx) => {
  return {
    compaction: {
      summary: "Your custom summary...",
      firstKeptEntryId: event.preparation.firstKeptEntryId,
    }
  };
});
```

## Session File Format

Sessions are JSONL (JSON Lines) files. Each line is an entry with:

```json
{"id":"uuid","parentId":"parent-uuid","type":"message","message":{...}}
{"id":"uuid","parentId":"parent-uuid","type":"custom","customType":"extension-state","data":{...}}
```

## Exporting & Sharing

- `/export [file]` - Export session to HTML
- `/share` - Upload as private GitHub gist (get shareable URL)