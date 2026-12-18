export const version = '0.1.0';
const root = 'downloads/'+version+'/';
const link = (file,zh,en=zh) => `<a download href="${root}${file}"><span data-en="${en}">${zh}</span> ↓</a>`;
const strip = names => names.map(name=>`<img src="design-assets/${name}.svg" alt="">`).join('');
export default `<section class="hero" id="home">
<!-- header -->
<div class="design-intro">
<small>CRYSTAL COLLECTION　/　V${version}</small>
<h1>Mote Design</h1>
<p data-en="Cursors, type, icons and 4K wallpapers. Download what you need, on any desktop.">光标、字体、图标与 4K 壁纸。无需安装 Mote Linux，也能直接使用。</p>
<div class="get">${link('Mote-Design.zip','下载全套 · ZIP 7.1 MB','Download all · ZIP 7.1 MB')}
<a href="${root}LICENSE" download>MIT</a><a href="${root}SHA256SUMS" download>SHA256</a></div>
</div></section>
<section class="content kit">
<div class="sample pointers" aria-hidden="true">${strip(['arrow','hand','text','busy','wait'])}</div>
<div><h2>Mote Crystal</h2>
<p data-en="Move over the sample to try the arrow. On Linux, extract the theme into ~/.local/share/icons/ and select Mote Crystal. The experimental Mousecape file includes Arrow and Wait only.">将鼠标移到样例区试用箭头。Linux 解压到 ~/.local/share/icons/ 后选择 Mote Crystal。macOS 用 Mousecape 导入，实验版仅含箭头和等待。</p>
<div class="get">${link('Mote-Crystal-Linux.tar.gz','Linux · tar.gz')}${link('Mote-Crystal.cape','macOS · cape')}</div></div>
<div class="sample type"><input aria-label="试写 / Type here" spellcheck="false" maxlength="36" value="Mote Linux"></div>
<div><h2>Mote Display</h2>
<p data-en="Edit the sample to try this title face. Includes Latin letters, digits and basic punctuation. Double-click the TTF to install.">点击样例试写。标题字体，包含英文字母、数字与部分标点，不含中文。双击 TTF 即可安装。</p>
<div class="get">${link('MoteDisplay-Regular.ttf','下载字体 · TTF','Download font · TTF')}</div></div>
<div class="sample icons" aria-hidden="true">${strip(['mote-files','mote-terminal','mote-settings','mote-store'])}</div>
<div><h2>Crystal Icons</h2>
<p data-en="Four application icons and four monochrome symbols for design tools. Not a complete desktop theme.">四枚应用图标和四枚单色符号，可直接导入设计工具。不是完整桌面主题。</p>
<div class="get">${link('Mote-Icons.zip','下载 8 个 SVG · ZIP','Get 8 SVGs · ZIP')}</div></div>
</section>`;
