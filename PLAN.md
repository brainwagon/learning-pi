# Plan: Create Pi Agent User Guide

## Context

The user wants a directory with extensible Markdown files describing how to effectively use the pi coding agent (https://pi.dev/). Pi is a terminal coding harness with extensibility features like extensions, skills, prompt templates, themes, and packages.

## Approach

Create a comprehensive documentation directory (`pi-guide/`) with Markdown files covering all major pi concepts. Each file is self-contained and can be expanded independently.

## Files to Create

| File | Purpose |
|------|---------|
| `README.md` | Overview and navigation |
| `getting-started.md` | Installation, authentication, basic usage |
| `providers.md` | Provider and model configuration |
| `sessions.md` | Session management, branching, compaction |
| `extensions.md` | Extension development and usage |
| `skills.md` | On-demand capability packages |
| `prompt-templates.md` | Reusable prompt patterns |
| `commands.md` | Slash commands and keyboard shortcuts |
| `best-practices.md` | Tips for effective usage |
| `ollama-setup.md` | Local LLM setup with Ollama and ollama-cloud integration |

## Reuse

- Fetched https://pi.dev/ and GitHub README for documentation structure
- Fetched extensions.md, skills.md, providers.md docs for detailed technical content
- Used Agent Skills standard reference from https://agentskills.io/

## Steps

- [x] Created `pi-guide/` directory structure
- [x] Created `README.md` with overview and navigation
- [x] Created `getting-started.md` (installation, auth, basic usage)
- [x] Created `providers.md` (15+ providers, model selection, auth file)
- [x] Created `sessions.md` (tree structure, branching, compaction, export)
- [x] Created `commands.md` (slash commands, keyboard shortcuts, message queue)
- [x] Created `extensions.md` (TypeScript modules, events, tools, UI, examples)
- [x] Created `skills.md` (structure, frontmatter, validation, locations)
- [x] Created `prompt-templates.md` (variable interpolation, examples)
- [x] Created `best-practices.md` (session management, context, workflows)
- [x] Created `ollama-setup.md` (local LLM with Ollama and ollama-cloud)

## Verification

- All files contain valid Markdown
- Each file is self-contained and links to related docs
- README provides clear navigation to all topics
- Content covers all major pi features from https://pi.dev/
- Can be extended by adding more Markdown files to the directory