import {readFileSync,readdirSync,statSync} from 'node:fs';
export const version = '0.2.0';
const root = 'downloads/'+version+'/';
const link = (file,zh,en=zh) => `<a download href="${root}${file}"><span data-en="${en}">${zh}</span> ↓</a>`;
const strip = names => names.map(name=>`<img src="design-assets/${name}.svg" alt="">`).join('');
const mb = (statSync(root+'Mote-Design.zip').size/1048576).toFixed(1);
const icons = readdirSync('design-assets/icons').filter(n=>n.endsWith('.svg')).sort();
const pointers = Object.entries(JSON.parse(readFileSync('design-assets/pointers.json','utf8')));
const pointer = ([name,[x,y]]) => {
  const path='design-assets/pointers/'+name+'.png';
  return `<figure style="cursor:url(${path}) ${x} ${y},auto"><img src="${path}" alt=""><figcaption>${name}</figcaption></figure>`;
};
const icon = name=>`<a href="design-assets/icons/${name}" download><img loading="lazy" alt="" src="design-assets/icons/${name}"><span>${name.replace(/^mote-|(-symbolic)?\.svg$/g,'')}</span></a>`;
export default `<section class="hero" id="home">
<!-- header -->
<div class="design-intro">
<small>CRYSTAL COLLECTION　/　V${version}</small>
<h1>Mote Design</h1>
<p data-en="Cursors, type, icons and 4K wallpapers. Download what you need, on any desktop.">光标、字体、图标与 4K 壁纸。无需安装 Mote Linux，也能直接使用。</p>
<div class="get">${link('Mote-Design.zip','下载 0.2 合集 · ZIP '+mb+' MiB','Get 0.2 bundle · ZIP '+mb+' MiB')}
<a href="${root}LICENSE" download data-en="0.2.0 license · MIT">0.2.0 许可 · MIT</a><a href="${root}SHA256SUMS" download>SHA256</a></div>
<p class="legacy" data-en="The 0.2.0 bundle retains MIT terms. The separate SC preview has its own license.">0.2.0 合集沿用 MIT 许可。中文字体预览版单独下载，适用下方标注的许可。</p>
</div></section>
<section class="content kit">
<div class="sample pointers" aria-hidden="true">${['default','pointer','text','progress','wait'].map(id=>pointer(pointers.find(([key])=>key===id))).join('')}</div>
<div><h2>Mote Crystal</h2>
<p data-en="Hover over each sample to test a cursor. On Linux, extract the theme into ~/.local/share/icons/ and select Mote Crystal. Mousecape preview: arrow, wait, move, text and link. Support varies by OS.">悬停试用光标。Linux 解压到 ~/.local/share/icons/ 后选择 Mote Crystal。macOS 用 Mousecape 导入，实验版包含箭头、等待、移动、文本、链接，实际效果取决于系统版本。</p>
<div class="get">${link('Mote-Crystal-Linux.tar.gz','Linux · tar.gz')}${link('Mote-Crystal.cape','macOS · cape')}</div></div>
<details class="library"><summary data-en="Try all 22 Linux cursors">试用全部 22 种 Linux 光标</summary>
<div class="tiles">${pointers.map(pointer).join('')}</div></details>
<div class="sample type" id="type"><input aria-label="试写 / Type here" spellcheck="false" maxlength="36" value="你好世界"></div>
<div><h2>Mote Display SC</h2>
<p data-en="Type in the sample. This preview covers 72 Chinese characters, 4 punctuation marks and 95 printable ASCII characters. Other text uses your system fonts.">点击样例试写。首版收录 72 个汉字、4 个中文标点和 95 个可打印 ASCII 字符。其他文字由系统字体补齐。</p>
<div class="get"><a href="fonts/MoteDisplaySC-Preview.zip" download data-en="Get SC preview · ZIP ↓">下载中文预览版 · ZIP ↓</a><a href="MOTE-LICENSE.txt" data-en="Han glyph terms ↗">中文字形许可 ↗</a></div>
<div class="get">${link('MoteDisplay-Regular.ttf','旧版英文字体 · MIT','Original Latin · MIT')}</div></div>
<div class="sample icons" aria-hidden="true">${strip(['mote-files','mote-terminal','mote-settings','mote-store'])}</div>
<div><h2>Crystal Icons</h2>
<p data-en="16 application icons and 24 monochrome symbols for design tools. Not a complete desktop theme.">16 枚应用图标和 24 枚单色符号，可直接导入设计工具。不是完整桌面主题。</p>
<div class="get">${link('Mote-Icons.zip','下载 40 个 SVG · ZIP','Get 40 SVGs · ZIP')}</div></div>
<details class="library"><summary data-en="Browse and download individual SVGs">浏览与单独下载 SVG 图标</summary>
<div class="tiles">${icons.map(icon).join('')}</div></details>
</section>`;
