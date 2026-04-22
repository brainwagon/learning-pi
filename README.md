# learning-pi

Documentation for the [pi coding agent](https://pi.dev/), organized as a static site.

## Overview

This project contains documentation covering all major aspects of pi:

- **Getting Started** - Installation, authentication, and basic usage
- **My Setup** - Personal configuration and installed packages
- **Providers & Models** - Configuring API providers and selecting models
- **Sessions** - Session management, branching, and compaction
- **Commands** - Slash commands and keyboard shortcuts
- **Extensions** - Extending pi with custom tools and commands
- **Skills** - On-demand capability packages
- **Prompt Templates** - Reusable prompt patterns
- **Best Practices** - Effective workflows and tips
- **Ollama Setup** - Local LLM configuration
- **Gotchas** - Differences between pi and Claude Code

## Quick Start

```bash
npm install -g @mariozechner/pi-coding-agent
export ANTHROPIC_API_KEY=sk-ant-...
pi
```

## Development

The documentation is written in Markdown and built to HTML using a simple build system.

### Commands

```bash
# Install dependencies
npm install

# Build HTML from Markdown
npm run build

# Watch for changes and rebuild
npm run watch
```

### Structure

```
├── pi-guide/          # Markdown source files
├── html/              # Generated HTML (served)
├── build-html.js      # Build script
└── package.json       # npm scripts
```

## Viewing the Docs

A static server serves the HTML files at http://localhost:8989 when running `npm run watch`.

## Contributing

Edit Markdown files in `pi-guide/`. Run `npm run build` to regenerate HTML.

## License

See [LICENSE](LICENSE) - Public Domain.
