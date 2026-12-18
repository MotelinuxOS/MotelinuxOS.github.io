import matrix from './src/sections/matrix.mjs';
import {readFileSync, writeFileSync, accessSync, mkdirSync} from 'node:fs';
import {createHash} from 'node:crypto';
import path from 'node:path';
import {renderWalls} from './src/sections/walls.mjs';
import {renderDesign, version} from './src/sections/design.mjs';
import {renderProgress} from './src/sections/progress.mjs';
import {renderInnovation} from './src/sections/innovation.mjs';
import {
  LANGUAGES, LANG_META, loadDictionary, validateDictionaries, translator, escapeHtml, fillTemplate
} from './src/i18n.mjs';

const read = file => readFileSync(file, 'utf8');
const section = name => read('src/sections/' + name + '.html');
const root = 'downloads/' + version + '/';
const siteCss = read('site.css');
const designCss = read('src/design.css');
const siteJs = read('site.js');

for (const line of read(root + 'SHA256SUMS').trim().split('\n')) {
  const [digest, file] = line.split(/\s+/);
  if (createHash('sha256').update(readFileSync(root + file)).digest('hex') !== digest)
    throw Error('Bad checksum: ' + file);
}

const dictionaries = Object.fromEntries(LANGUAGES.map(lang => [lang, loadDictionary(lang)]));
validateDictionaries(dictionaries);
const fontCoverage = new Set(JSON.parse(read('fonts/MoteDisplaySC-Web.coverage.json')).codepoints);
for (const [lang, dict] of Object.entries(dictionaries)) {
  for (const [key, value] of Object.entries(dict)) {
    for (const ch of value) {
      const cp = ch.codePointAt(0);
      if (cp > 127 && !fontCoverage.has(cp))
        throw Error(`Font subset is missing ${JSON.stringify(ch)} (U+${cp.toString(16).toUpperCase()}) used by ${lang}/${key}`);
    }
  }
}

function prefixCssUrls(css, base) {
  if (!base) return css;
  return css.replace(/url\(([^)]+)\)/g, (match, value) => {
    const clean = value.trim().replace(/^['"]|['"]$/g, '');
    return /^(?:data:|https?:|#|\/)/.test(clean) ? match : `url(${base}${clean})`;
  });
}

function relPath(fromDir, targetFile) {
  return path.posix.relative(fromDir || '.', targetFile) || path.basename(targetFile);
}

function outputPath(lang, page) {
  const dir = LANG_META[lang].dir;
  return dir ? `${dir}/${page}.html` : `${page}.html`;
}

function pageContext(lang, page, t, dict, {header, matrix: matrixHtml, styles}) {
  const meta = LANG_META[lang];
  const base = meta.dir ? '../' : '';
  const other = lang === 'zh' ? 'en' : 'zh';
  const dir = meta.dir;
  const target = l => outputPath(l, page);
  const current = name => page === name ? ' aria-current="page"' : '';
  return {
    lang: meta.htmlLang,
    base,
    title: escapeHtml(t(`meta.${page}.title`)),
    description: escapeHtml(t(`meta.${page}.description`)),
    altZh: escapeHtml(relPath(dir, target('zh'))),
    altEn: escapeHtml(relPath(dir, target('en'))),
    langHref: escapeHtml(relPath(dir, target(other))),
    langAltCode: LANG_META[other].hreflang,
    homeAttr: current('index'),
    desktopAttr: current('desktop'),
    innovationAttr: current('innovation'),
    designAttr: current('design'),
    progressAttr: current('progress'),
    faqAttr: current('faq'),
    header,
    matrix: matrixHtml,
    styles,
    t,
    dict,
    vars: {}
  };
}

function checkLocalTargets(file, html) {
  const dir = path.dirname(file);
  const refs = [...html.matchAll(/\b(?:href|src)="([^"]*)"/g)].map(m => m[1]);
  for (const raw of refs) {
    if (!raw || raw.startsWith('#') || /^(?:[a-z][a-z0-9+.-]*:)|^\/\//i.test(raw)) continue;
    const clean = raw.split('#')[0].split('?')[0];
    if (!clean) continue;
    const resolved = path.resolve(dir, clean);
    try {
      accessSync(resolved);
    } catch {
      throw Error(`Missing local target in ${file}: ${raw} (${resolved})`);
    }
  }
  const urls = [...html.matchAll(/url\(([^)]+)\)/g)].map(m => m[1].trim().replace(/^['"]|['"]$/g, ''));
  for (const raw of urls) {
    if (!raw || /^(?:data:|https?:|#|\/)/i.test(raw)) continue;
    const resolved = path.resolve(dir, raw.split('#')[0].split('?')[0]);
    try {
      accessSync(resolved);
    } catch {
      throw Error(`Missing CSS target in ${file}: ${raw} (${resolved})`);
    }
  }
}

const headTemplate = section('head');
const headerTemplate = section('header');
const footerTemplate = section('footer');
const pageTemplate = section('page');
const pages = ['index', 'desktop', 'innovation', 'design', 'progress', 'faq'];
const outputs = [];

for (const lang of LANGUAGES) {
  const dict = dictionaries[lang];
  const t = translator(dict);
  const meta = LANG_META[lang];
  const base = meta.dir ? '../' : '';
  for (const page of pages) {
    const isDesign = page === 'design';
    const styles = `<style>\n${prefixCssUrls(siteCss + (isDesign ? designCss : ''), base)}</style>`;
    const ctx = pageContext(lang, page, t, dict, {header: '', matrix, styles});
    const header = fillTemplate(headerTemplate, t, ctx);
    ctx.header = header;
    const head = fillTemplate(headTemplate, t, ctx);
    let body;
    if (isDesign) {
      body = [renderDesign(ctx), renderWalls(ctx)].join('\n');
    } else if (page === 'index') {
      body = ['hero', 'terminal', 'innovations'].map(name => fillTemplate(section(name), t, ctx)).join('\n');
    } else {
      ctx.kicker = escapeHtml(t(`pages.${page}.kicker`));
      ctx.heading = escapeHtml(t(`${page}.title`));
      ctx.lead = escapeHtml(t(`${page}.lead`));
      const content = page === 'progress' ? renderProgress(ctx) : page === 'innovation' ? renderInnovation(ctx) : fillTemplate(section(page), t, ctx);
      body = [fillTemplate(pageTemplate, t, ctx), content].join('\n');
    }
    const footer = fillTemplate(footerTemplate, t, ctx);
    const html = `${head}${body}\n${footer}<script>\n${siteJs}</script>\n</body></html>\n`;
    if (/data-en=/.test(html)) throw Error(`Legacy data-en markup left in ${outputPath(lang, page)}`);
    outputs.push({file: outputPath(lang, page), html});
  }
}
for (const {file, html} of outputs) {
  mkdirSync(path.dirname(file), {recursive: true});
  writeFileSync(file, html);
}
for (const {file, html} of outputs) checkLocalTargets(file, html);
for (const {file, html} of outputs) {
  // Terminal demo keeps a monospace fallback, so its box-drawing/ASCII art is excluded.
  const text = html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<section class="demo">[\s\S]*?<\/section>/g, '');
  for (const ch of text) {
    const cp = ch.codePointAt(0);
    if (cp > 127 && !fontCoverage.has(cp))
      throw Error(`Font subset is missing ${JSON.stringify(ch)} (U+${cp.toString(16).toUpperCase()}) in ${file}`);
  }
}

console.log(`Built ${outputs.length} locale pages: ${outputs.map(o => o.file).join(', ')}`);
