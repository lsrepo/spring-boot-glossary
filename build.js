#!/usr/bin/env node
// Reads terms/*.md and generates index.html.
// Run with: node build.js

import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const TERMS_DIR = path.join(__dirname, 'terms');

function parseFrontmatter(raw) {
  const match = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) throw new Error('Missing frontmatter');
  const [, fmBlock, body] = match;
  const meta = {};
  for (const line of fmBlock.split('\n')) {
    if (!line.trim()) continue;
    const idx = line.indexOf(':');
    const key = line.slice(0, idx).trim();
    let value = line.slice(idx + 1).trim();
    if (value.startsWith('"') && value.endsWith('"')) value = value.slice(1, -1);
    meta[key] = value;
  }
  return { meta, body: body.trim() };
}

function splitBody(body) {
  const fenceMatch = body.match(/```(\w*)\n([\s\S]*?)```/);
  if (!fenceMatch) return { definition: body, codeLang: null, code: null };
  const [full, lang, code] = fenceMatch;
  const definition = body.slice(0, fenceMatch.index).trim();
  return { definition, codeLang: lang || 'text', code: code.trim() };
}

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function renderInlineMarkdown(text) {
  let escaped = escapeHtml(text);
  escaped = escaped.replace(/`([^`]+)`/g, '<code>$1</code>');
  escaped = escaped.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  escaped = escaped.replace(/\[([^\]]+)\]\(#([\w-]+)\)/g, '<a href="#$2">$1</a>');
  return escaped;
}

function renderDefinition(markdown) {
  return markdown
    .split(/\n\n+/)
    .map((para) => `<p>${renderInlineMarkdown(para.replace(/\n/g, ' '))}</p>`)
    .join('\n');
}

function slugify(str) {
  return str
    .toLowerCase()
    .replace(/^@/, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

function loadTerms() {
  const files = readdirSync(TERMS_DIR).filter((f) => f.endsWith('.md'));
  return files.map((file) => {
    const raw = readFileSync(path.join(TERMS_DIR, file), 'utf8');
    const { meta, body } = parseFrontmatter(raw);
    const { definition, codeLang, code } = splitBody(body);
    const slug = path.basename(file, '.md');
    const sortKey = (meta.sort || meta.term).toLowerCase().replace(/^@/, '');
    return { slug, term: meta.term, sortKey, definition, codeLang, code };
  });
}

function renderTerm(t) {
  const codeBlock = t.code
    ? `<details class="example">
      <summary>Show example</summary>
      <pre><code class="language-${t.codeLang}">${escapeHtml(t.code)}</code></pre>
    </details>`
    : '';
  return `<div class="term-entry" data-term="${escapeHtml(t.term.toLowerCase())}">
    <dt id="${t.slug}">${renderInlineMarkdown(t.term)}<a class="headerlink" href="#${t.slug}" title="Link to this term">¶</a></dt>
    <dd>
      ${renderDefinition(t.definition)}
      ${codeBlock}
    </dd>
  </div>`;
}

function build() {
  const terms = loadTerms().sort((a, b) => a.sortKey.localeCompare(b.sortKey));
  const entries = terms.map(renderTerm).join('\n\n  ');
  const template = readFileSync(path.join(__dirname, 'template', 'page.html'), 'utf8');
  const css = readFileSync(path.join(__dirname, 'template', 'style.css'), 'utf8');
  const script = readFileSync(path.join(__dirname, 'template', 'script.js'), 'utf8');

  const html = template
    .replace('/*STYLE*/', css)
    .replace('/*SCRIPT*/', script)
    .replace('<!--ENTRIES-->', entries)
    .replaceAll('<!--COUNT-->', String(terms.length));

  writeFileSync(path.join(__dirname, 'index.html'), html);
  console.log(`Built index.html with ${terms.length} terms.`);
}

build();
