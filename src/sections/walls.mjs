import {collection} from '../catalog.mjs';
import {escapeHtml} from '../i18n.mjs';

export function renderWalls({t, lang, base}) {
  const h = escapeHtml;
  const card = ({id, zh, en}) => {
    if (!/^[a-z-]+$/.test(id)) throw Error('Invalid wallpaper id');
    const name = lang === 'zh' ? zh : en;
    const file = en ?? id;
    return `<div>
    <button aria-haspopup="dialog" data-art="${id}">
      <img loading="lazy" src="${base}art/${id}.webp" alt="">
      <strong>${h(name)}</strong>
    </button>
    <a href="${base}art/${id}.png" download="Mote-${h(file)}.png">${h(t('walls.download'))} · 3840 × 2160 ↓</a>
  </div>`;
  };

  return `<section class="content" id="walls">
<h2>${h(t('walls.title'))}</h2>
<mote-gallery>
<div class="gallery">${collection.map(card).join('\n')}</div>
<dialog><form method="dialog"><button aria-label="${h(t('walls.close'))}">×</button></form><img alt="Mote Linux"></dialog>
</mote-gallery>
</section>`;
}
