const fs = require('fs');
const path = require('path');
const marked = require('marked');
const chokidar = require('chokidar');

const MD_DIR = path.join(__dirname, 'pi-guide');
const HTML_DIR = path.join(__dirname, 'html');

// Base HTML template
const TEMPLATE = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>{{TITLE}} - Pi Guide</title>
  <style>
    * { box-sizing: border-box; }
    :root {
      --bg: #ffffff;
      --text: #333333;
      --heading: #222222;
      --code-bg: #f4f4f4;
      --border: #dddddd;
      --link: #0066cc;
      --blockquote: #666666;
      --nav-bg: #f4f4f4;
    }
    [data-theme="dark"] {
      --bg: #1a1a1a;
      --text: #e0e0e0;
      --heading: #f0f0f0;
      --code-bg: #2d2d2d;
      --border: #444444;
      --link: #6db3f2;
      --blockquote: #aaaaaa;
      --nav-bg: #252525;
    }
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      max-width: 800px;
      margin: 0 auto;
      padding: 2rem;
      line-height: 1.6;
      color: var(--text);
      background: var(--bg);
      transition: background 0.2s, color 0.2s;
    }
    h1, h2, h3 { color: var(--heading); margin-top: 1.5em; }
    h1 { border-bottom: 2px solid var(--border); padding-bottom: 0.5em; }
    code { background: var(--code-bg); padding: 0.2em 0.4em; border-radius: 3px; }
    pre { background: var(--code-bg); padding: 1em; border-radius: 5px; overflow-x: auto; }
    pre code { background: none; padding: 0; }
    table { border-collapse: collapse; width: 100%; margin: 1em 0; }
    th, td { border: 1px solid var(--border); padding: 0.5em; text-align: left; }
    th { background: var(--nav-bg); }
    a { color: var(--link); }
    blockquote { border-left: 4px solid var(--border); margin: 1em 0; padding-left: 1em; color: var(--blockquote); }
    nav { margin-bottom: 2em; background: var(--nav-bg); padding: 0.5em 1em; border-radius: 5px; }
    nav a { margin-right: 1em; }
    #theme-toggle {
      position: fixed;
      top: 1rem;
      right: 1rem;
      background: var(--nav-bg);
      border: 1px solid var(--border);
      border-radius: 50%;
      width: 40px;
      height: 40px;
      cursor: pointer;
      font-size: 1.2rem;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: background 0.2s;
    }
    #theme-toggle:hover {
      background: var(--border);
    }
  </style>
</head>
<body>
  <button id="theme-toggle" aria-label="Toggle theme">☀</button>
  <nav>
    {{NAV}}
  </nav>
  {{CONTENT}}
  <script>
    (function() {
      const btn = document.getElementById('theme-toggle');
      const stored = localStorage.getItem('pi-guide-theme');
      const preferred = stored || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
      if (preferred === 'dark') document.documentElement.setAttribute('data-theme', 'dark');
      btn.textContent = preferred === 'dark' ? '☾' : '☀';
      btn.addEventListener('click', function() {
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        document.documentElement.setAttribute('data-theme', isDark ? 'light' : 'dark');
        localStorage.setItem('pi-guide-theme', isDark ? 'light' : 'dark');
        btn.textContent = isDark ? '☀' : '☾';
      });
    })();
  </script>
</body>
</html>`;

// Navigation links (generated from file list)
const PAGES = [
  { file: 'README.md', label: 'Home' },
  { file: 'getting-started.md', label: 'Getting Started' },
  { file: 'mysetup.md', label: 'My Setup' },
  { file: 'providers.md', label: 'Providers' },
  { file: 'sessions.md', label: 'Sessions' },
  { file: 'commands.md', label: 'Commands' },
  { file: 'extensions.md', label: 'Extensions' },
  { file: 'skills.md', label: 'Skills' },
  { file: 'prompt-templates.md', label: 'Prompt Templates' },
  { file: 'best-practices.md', label: 'Best Practices' },
  { file: 'ollama-setup.md', label: 'Ollama Setup' },
  { file: 'gotchas.md', label: 'Gotchas' }
];

// Generate navigation HTML for a page
function generateNav(currentFile) {
  return PAGES.map(p => {
    const href = p.file === 'README.md' ? 'index.html' : p.file.replace('.md', '.html');
    const active = p.file === currentFile ? 'style="font-weight:bold"' : '';
    return `<a href="${href}" ${active}>${p.label}</a>`;
  }).join('\n    ');
}

// Extract title from markdown content
function extractTitle(md) {
  const match = md.match(/^#\s+(.+)$/m);
  return match ? match[1] : 'Untitled';
}

// Convert markdown file to HTML
function convertMdToHtml(mdFile) {
  const mdPath = path.join(MD_DIR, mdFile);
  const htmlFile = mdFile === 'README.md' ? 'index.html' : mdFile.replace('.md', '.html');
  const htmlPath = path.join(HTML_DIR, htmlFile);

  // Read markdown
  const md = fs.readFileSync(mdPath, 'utf-8');

  // Convert to HTML
  let content = marked.parse(md);
  
  // Convert .md links to .html links
  content = content.replace(/href="([^"]+)\.md"/g, (match, filename) => {
    // Skip external links and anchor-only links
    if (filename.startsWith('http') || filename.startsWith('#')) return match;
    // Convert README.md to index.html
    if (filename.toLowerCase() === 'readme') return 'href="index.html"';
    return `href="${filename}.html"`;
  });
  const title = extractTitle(md);
  const nav = generateNav(mdFile);

  // Generate HTML
  let html = TEMPLATE
    .replace('{{TITLE}}', title)
    .replace('{{NAV}}', nav)
    .replace('{{CONTENT}}', content);

  // Write HTML
  fs.mkdirSync(HTML_DIR, { recursive: true });
  fs.writeFileSync(htmlPath, html);

  console.log(`Built: ${htmlFile}`);
}

// Build all HTML files
function buildAll() {
  console.log('Building HTML files...');
  PAGES.forEach(p => convertMdToHtml(p.file));
  console.log('Done.');
}

// Watch for changes
function watch() {
  console.log('Watching for changes...');
  const watcher = chokidar.watch(path.join(MD_DIR, '*.md'), {
    persistent: true,
    ignoreInitial: true
  });

  watcher.on('change', (filePath) => {
    const mdFile = path.basename(filePath);
    if (PAGES.find(p => p.file === mdFile)) {
      console.log(`Changed: ${mdFile}`);
      convertMdToHtml(mdFile);
    }
  });

  watcher.on('add', (filePath) => {
    const mdFile = path.basename(filePath);
    if (PAGES.find(p => p.file === mdFile)) {
      console.log(`Added: ${mdFile}`);
      convertMdToHtml(mdFile);
    }
  });
}

// Parse arguments
if (process.argv.includes('--watch')) {
  buildAll();
  watch();
} else {
  buildAll();
}
