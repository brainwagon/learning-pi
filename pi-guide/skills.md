# Skills

Skills are self-contained capability packages that pi loads on-demand. A skill provides specialized workflows, setup instructions, helper scripts, and reference documentation for specific tasks.

Pi implements the [Agent Skills standard](https://agentskills.io/specification).

## Using Skills

Skills register as `/skill:name` commands:

```bash
/skill:brave-search           # Load and execute the skill
/skill:pdf-tools extract      # Load skill with arguments
```

Arguments after the command are appended to the skill content as `User: `.

### Automatic Loading

The system prompt includes available skills in XML format. When a task matches, the agent uses `read` to load the full SKILL.md.

## Skill Locations

Pi loads skills from:

| Location | Scope |
|----------|-------|
| `~/.pi/agent/skills/` | Global |
| `~/.agents/skills/` | Global |
| `.pi/skills/` | Project-local |
| `.agents/skills/` | Project (walks up directories) |
| Packages | `skills/` directories |
| CLI | `--skill <path>` (repeatable) |

### Cross-Harness Compatibility

To use skills from Claude Code or OpenAI Codex:

```json
// settings.json
{
  "skills": [
    "~/.claude/skills",
    "~/.codex/skills"
  ]
}
```

## Skill Structure

A skill is a directory containing `SKILL.md`:

```
brave-search/
├── SKILL.md              # Required: frontmatter + instructions
├── scripts/              # Helper scripts
│   └── search.js
└── references/           # Detailed docs
    └── api-reference.md
```

### SKILL.md Format

```markdown
---
name: brave-search
description: Web search via Brave Search API. Use when searching documentation or facts.
---

# Brave Search

## Setup

```bash
cd /path/to/skill && npm install
```

## Usage

```bash
./scripts/search.js "query"              # Basic search
./scripts/search.js "query" --content    # Include page content
```

## API Reference

See [references/api.md](references/api.md).
```

## Frontmatter

Required fields:

| Field | Description |
|-------|-------------|
| `name` | 1-64 chars, lowercase a-z, 0-9, hyphens only. Must match directory name. |
| `description` | 1-1024 chars. What the skill does and when to use it. Be specific. |

Optional fields:

| Field | Description |
|-------|-------------|
| `license` | License name or reference |
| `compatibility` | Environment requirements |
| `metadata` | Arbitrary key-value mapping |
| `allowed-tools` | Space-delimited list of pre-approved tools |
| `disable-model-invocation` | Hide from system prompt, require `/skill:name` |

### Description Best Practices

Good:
```yaml
description: Extracts text and tables from PDF files, fills PDF forms, and merges multiple PDFs. Use when working with PDF documents.
```

Poor:
```yaml
description: Helps with PDFs.
```

## Validation

Pi validates skills against the Agent Skills standard. Warnings are shown for:

- Name doesn't match parent directory
- Name exceeds 64 characters
- Name has invalid characters or formatting
- Description exceeds 1024 characters

**Note:** Skills missing a description are not loaded.

## Community Skills

- [Anthropic Skills](https://github.com/anthropics/skills) - Document processing (docx, pdf, pptx, xlsx), web development
- [Pi Skills](https://github.com/badlogic/pi-skills) - Web search, browser automation, Google APIs, transcription

## Creating a Skill

### Step 1: Create Directory

```bash
mkdir -p ~/.pi/agent/skills/my-skill
```

### Step 2: Write SKILL.md

```markdown
---
name: my-skill
description: Does X and Y. Use when the user needs to accomplish Z.
---

# My Skill

## Setup

Run once before first use:
```bash
cd /path/to/skill
./setup.sh
```

## Usage

### Basic Usage

```bash
./scripts/run.sh <input>
```

### Advanced Options

- `--verbose` - Show detailed output
- `--dry-run` - Preview without executing
```

### Step 3: Add Helper Scripts

Scripts should be executable and follow Unix conventions:

```bash
chmod +x scripts/run.sh
```

### Step 4: Test

```bash
/skill:my-skill --arg value
```

## Skill Commands

Skill commands can be toggled in settings:

```json
{
  "enableSkillCommands": true
}
```