# Prompt Templates

Prompt templates are reusable prompts stored as Markdown files. Type `/name` to expand a template into the editor.

## Quick Start

Create `~/.pi/agent/prompts/review.md`:

```markdown
Review this code for bugs, security issues, and performance problems.

Focus on: {{focus}}
```

Type `/review` to expand. The editor will contain the template content.

## Template Locations

| Location | Scope |
|----------|-------|
| `~/.pi/agent/prompts/` | Global |
| `.pi/prompts/` | Project-local |
| Packages | Via pi packages |

## Template Format

Templates are Markdown files with optional variable interpolation:

```markdown
---
name: code-review
description: Review code for issues
---

# Code Review

Review the following code:

{{code}}

Check for:
- Security vulnerabilities
- Performance issues
- Code style consistency
- Error handling

Provide specific suggestions with line numbers.
```

### Variables

Use `{{variable_name}}` syntax:

- `{{focus}}` - User fills in at invocation
- Default values: `{{variable|default_value}}`

### Metadata (Optional)

Frontmatter for template metadata:

```markdown
---
name: my-template
description: What this template does
---

# Template content
```

## Using Templates

### Interactive

```
/my-template           # Basic usage
/my-template arg       # With arguments
/my-template --flag    # With flags
```

Arguments are appended to the template content as `User: ` text.

### From Command Line

```bash
pi /my-template "additional context"
```

## Examples

### Code Review

`prompts/code-review.md`:
```markdown
---
name: code-review
description: Comprehensive code review
---

# Code Review Request

Review the code in the following context:

{{context}}

Provide:
1. **Issues** - Bugs, security, performance
2. **Suggestions** - Specific improvements
3. **Severity** - Critical/High/Medium/Low
```

### Documentation

`prompts/docs.md`:
```markdown
---
name: docs
description: Generate documentation
---

Generate documentation for the following code:

{{code}}

Follow the project documentation style. Include:
- Function/class descriptions
- Parameter documentation
- Usage examples
- Return value descriptions
```

### Refactoring

`prompts/refactor.md`:
```markdown
---
name: refactor
description: Refactor code to improve quality
---

Refactor the following code:

{{code}}

Goals: {{goals}}

Constraints:
- Maintain existing functionality
- Keep API compatible
- Follow existing style
```

## Best Practices

1. **Be specific** - Clear descriptions help the agent understand intent
2. **Use variables** - Reusable templates with `{{placeholder}}`
3. **Include context** - What files or information is needed
4. **Specify output format** - What should the result look like

## Managing Templates

List available templates with `/help` or by browsing the prompts directory.

Templates can be enabled/disabled via `/settings` or `settings.json`:

```json
{
  "prompts": ["~/.pi/agent/prompts/*.md"]
}
```