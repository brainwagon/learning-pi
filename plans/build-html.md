# Plan: Build HTML Version of Pi Guide

## Context

Convert all Markdown files in `pi-guide/` to HTML files in an `html/` directory. The HTML should be auto-rebuilt whenever the corresponding Markdown file changes.

## Approach

1. Create a Node.js script (`build-html.js`) that:
   - Converts each `.md` file to `.html` using the `marked` library
   - Wraps content in a base HTML template with navigation
   - Watches for file changes using `chokidar`
   - Rebuilds only the changed file (not all)

2. Add npm scripts for convenience

## Files to Create/Modify

| File | Purpose |
|------|---------|
| `build-html.js` | Main build script with conversion + watching |
| `package.json` | Add scripts: `build`, `watch` |
| `html/` | Output directory (gitignored) |

## Dependencies

- `marked` - Markdown to HTML conversion
- `chokidar` - File watching

## Steps

- [ ] Install dependencies: `marked`, `chokidar`
- [ ] Create `build-html.js` with:
  - Base HTML template with styling and navigation
  - `buildAll()` function to convert all markdown files
  - `convertMdToHtml(mdFile)` function for single file conversion
  - `watch()` function using chokidar to watch for changes
- [ ] Update `package.json` with scripts:
  - `npm run build` - Build HTML once
  - `npm run watch` - Build HTML and watch for changes

## HTML Template Features

- Responsive styling (max-width 800px, clean typography)
- Navigation bar with links to all pages
- Active page highlighting
- Code block styling
- Table styling
- Mobile-friendly

## Verification

- Run `npm run build` - all 11 HTML files should be created in `html/`
- Run `npm run watch` - modify a `.md` file and verify the corresponding `.html` is rebuilt
- Open `html/index.html` in a browser and verify styling and navigation work
