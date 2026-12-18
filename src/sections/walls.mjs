import {collection} from '../catalog.mjs';

function card({id,zh,en}) {
  if (!/^[a-z-]+$/.test(id)) throw Error('Invalid wallpaper id');
  return `<div>
    <button aria-haspopup="dialog" data-art="${id}">
      <img loading="lazy" src="art/${id}.webp" alt="">
      <strong data-en="${en}">${zh}</strong>
    </button>
    <a href="art/${id}.png" download="Mote-${en}.png"><span data-en="Download">下载</span> · 3840 × 2160 ↓</a>
  </div>`;
}

export default `<section class="content" id="walls">
<h2 data-en="Glass & Paper · 4K Wallpapers">琉璃与折纸 · 4K 壁纸</h2>
<mote-gallery>
<div class="gallery">${collection.map(card).join('\n')}</div>
<dialog><form method="dialog"><button aria-label="关闭 / Close">×</button></form><img alt="Mote Linux"></dialog>
</mote-gallery>
</section>`;
