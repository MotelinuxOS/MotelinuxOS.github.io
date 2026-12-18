import {readFileSync, readdirSync, statSync} from 'node:fs';
import {escapeHtml} from '../i18n.mjs';

export const version = '0.2.0';

export function renderDesign({t, base, header}) {
  const h = escapeHtml;
  const u = p => base + p;
  const root = u('downloads/' + version + '/');
  const mb = (statSync('downloads/' + version + '/Mote-Design.zip').size / 1048576).toFixed(1);
  const icons = readdirSync('design-assets/icons').filter(n => n.endsWith('.svg')).sort();
  const pointers = Object.entries(JSON.parse(readFileSync('design-assets/pointers.json', 'utf8')));
  const appIcons = icons.filter(n => n.startsWith('mote-')).length;
  const symbols = icons.length - appIcons;

  const link = (file, label) => `<a download href="${root}${file}">${h(label)} ↓</a>`;
  const strip = names => names.map(name => `<img src="${u('design-assets/' + name + '.svg')}" alt="">`).join('');
  const pointer = ([name, [x, y]]) => {
    const path = u('design-assets/pointers/' + name + '.png');
    return `<figure style="cursor:url(${path}) ${x} ${y},auto"><img src="${path}" alt=""><figcaption>${h(name)}</figcaption></figure>`;
  };
  const icon = name => {
    const path = u('design-assets/icons/' + name);
    return `<a href="${path}" download><img loading="lazy" alt="" src="${path}"><span>${h(name.replace(/^mote-|(-symbolic)?\.svg$/g, ''))}</span></a>`;
  };

  return `<section class="hero" id="home">
${header}
<div class="design-intro">
<small>${h(t('design.collection', {version}))}</small>
<h1>Mote Design</h1>
<p>${h(t('design.tagline'))}</p>
<div class="get">${link('Mote-Design.zip', t('design.bundle', {mb}))}
<a href="${root}LICENSE" download>${h(t('design.bundleLicense'))}</a><a href="${root}SHA256SUMS" download>SHA256</a></div>
<p class="legacy">${h(t('design.legacy'))}</p>
</div></section>
<section class="content kit">
<div class="sample pointers" aria-hidden="true">${['default', 'pointer', 'text', 'progress', 'wait'].map(id => pointer(pointers.find(([key]) => key === id))).join('')}</div>
<div><h2>Mote Crystal</h2>
<p>${h(t('design.crystal.desc'))}</p>
<div class="get">${link('Mote-Crystal-Linux.tar.gz', t('design.crystal.linux'))}${link('Mote-Crystal.cape', t('design.crystal.macos'))}</div></div>
<details class="library"><summary>${h(t('design.crystal.all', {cursors: pointers.length}))}</summary>
<div class="tiles">${pointers.map(pointer).join('')}</div></details>
<div class="sample type" id="type"><input aria-label="${h(t('design.type.aria'))}" spellcheck="false" maxlength="36" value="${h(t('design.type.value'))}"></div>
<div><h2>Mote Display SC</h2>
<p>${h(t('design.type.desc'))}</p>
<div class="get"><a href="${u('fonts/MoteDisplaySC-0.4.zip')}" download>${h(t('design.type.preview'))}</a><a href="${u('fonts/MoteDisplaySC-NOTICE.txt')}">${h(t('design.type.license'))}</a></div>
<div class="get">${link('MoteDisplay-Regular.ttf', t('design.type.latin'))}</div></div>
<div class="sample icons" aria-hidden="true">${strip(['mote-files', 'mote-terminal', 'mote-settings', 'mote-store'])}</div>
<div><h2>Crystal Icons</h2>
<p>${h(t('design.icons.desc', {apps: appIcons, symbols}))}</p>
<div class="get">${link('Mote-Icons.zip', t('design.icons.bundle', {icons: icons.length}))}</div></div>
<details class="library"><summary>${h(t('design.icons.browse'))}</summary>
<div class="tiles">${icons.map(icon).join('')}</div></details>
</section>`;
}
