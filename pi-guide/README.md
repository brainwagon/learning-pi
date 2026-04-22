# Pi Agent User Guide

This directory contains documentation for effectively using the [pi coding agent](https://pi.dev/).

## Contents

- [Getting Started](getting-started.md) - Installation, authentication, and first steps
- [My Setup](mysetup.md) - Personal configuration and installed packages
- [Providers & Models](providers.md) - Configuring API providers and selecting models
- [Ollama Setup](ollama-setup.md) - Local LLM configuration with Ollama and ollama-cloud
- [Sessions](sessions.md) - Session management, branching, and compaction
- [Extensions](extensions.md) - Extending pi with custom tools and commands
- [Skills](skills.md) - On-demand capability packages
- [Prompt Templates](prompt-templates.md) - Reusable prompt patterns
- [Commands](commands.md) - Slash commands and keyboard shortcuts
- [Best Practices](best-practices.md) - Effective workflows and tips

## Overview

Pi is a minimal terminal coding harness that adapts to your workflows. It provides:

- **Four modes:** Interactive (TUI), Print/JSON, RPC, and SDK
- **15+ providers:** Anthropic, OpenAI, Google, Azure, Bedrock, and more
- **Tree-structured sessions:** Navigate, branch, and share session history
- **Extensible:** Build custom tools, commands, and themes with extensions
- **Progressive disclosure:** Skills and prompts load on-demand to manage context

## Quick Start

```bash
npm install -g @mariozechner/pi-coding-agent
export ANTHROPIC_API_KEY=sk-ant-...
pi
```

Then just talk to pi naturally. By default, pi gives the model four tools: `read`, `write`, `edit`, and `bash`.

## Key Concepts

| Concept | Description |
|---------|-------------|
| **Sessions** | Tree-structured history stored in `~/.pi/agent/sessions/` |
| **Extensions** | TypeScript modules that add tools, commands, and UI |
| **Skills** | On-demand capability packages for specific tasks |
| **Prompt Templates** | Reusable prompts accessible via `/name` |
| **Themes** | Customizable color schemes and styling |

## Directory Structure

```
pi-guide/
├── README.md           # This file
├── getting-started.md  # Installation and setup
├── providers.md        # Provider configuration
├── ollama-setup.md     # Local LLM with Ollama
├── sessions.md         # Session management
├── extensions.md       # Extension development
├── skills.md           # Skill creation and usage
├── prompt-templates.md # Template patterns
├── commands.md         # Commands reference
└── best-practices.md   # Usage tips
```