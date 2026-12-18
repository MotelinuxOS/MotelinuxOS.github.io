import {escapeHtml} from '../i18n.mjs';

const art = {
  offline: `<svg viewBox="0 0 120 96" aria-hidden="true">
<rect x="12" y="12" width="96" height="72" fill="none" stroke="currentColor" stroke-width="1.2" opacity=".45"/>
<circle cx="60" cy="46" r="22" fill="none" stroke="currentColor" stroke-width="1.4"/>
<circle cx="60" cy="46" r="4" fill="currentColor"/>
<path d="M60 24v8M60 60v8M38 46h8M74 46h8" stroke="currentColor" stroke-width="1.4"/>
<path d="M46 76l7 7 15-16" fill="none" stroke="currentColor" stroke-width="1.6"/>
<rect x="76" y="20" width="8" height="8" fill="currentColor" opacity=".35"/>
<rect x="88" y="20" width="8" height="8" fill="currentColor" opacity=".7"/>
</svg>`,
  config: `<svg viewBox="0 0 120 96" aria-hidden="true">
<rect x="12" y="12" width="96" height="72" fill="none" stroke="currentColor" stroke-width="1.2" opacity=".45"/>
<path d="M24 28h72M24 46h72M24 64h72" stroke="currentColor" opacity=".35"/>
<rect x="38" y="24" width="18" height="8" fill="currentColor"/>
<rect x="68" y="42" width="18" height="8" fill="currentColor"/>
<rect x="30" y="60" width="18" height="8" fill="currentColor" opacity=".7"/>
<path d="M24 84h26M64 84h32" stroke="currentColor" stroke-width="1.5"/>
<rect x="58" y="80" width="6" height="8" fill="currentColor"/>
</svg>`,
  visual: `<svg viewBox="0 0 120 96" aria-hidden="true">
<rect x="12" y="12" width="96" height="72" fill="none" stroke="currentColor" stroke-width="1.2" opacity=".45"/>
<g stroke="currentColor" opacity=".25">
<path d="M36 12v72M60 12v72M84 12v72M12 36h96M12 60h96"/>
</g>
<g transform="translate(42 25) scale(1.15)">
<path d="M8 4H24L32 16 24 28H8L0 16Z M7 10H11L16 15 21 10H25V22H21V16L16 21 11 16V22H7Z" fill="currentColor" fill-rule="evenodd"/>
</g>
<path d="M84 72h12M90 66v12" stroke="currentColor" stroke-width="1.5"/>
</svg>`,
  boot: `<svg viewBox="0 0 120 96" aria-hidden="true">
<rect x="12" y="12" width="96" height="72" fill="none" stroke="currentColor" stroke-width="1.2" opacity=".45"/>
<g transform="translate(51 26) scale(.56)">
<path d="M8 4H24L32 16 24 28H8L0 16Z M7 10H11L16 15 21 10H25V22H21V16L16 21 11 16V22H7Z" fill="currentColor" fill-rule="evenodd"/>
</g>
<g fill="currentColor">
<rect x="23" y="64" width="4" height="4" opacity=".22"/>
<rect x="30" y="64" width="4" height="4" opacity=".28"/>
<rect x="37" y="64" width="4" height="4" opacity=".36"/>
<rect x="44" y="64" width="4" height="4" opacity=".48"/>
<rect x="51" y="64" width="4" height="4" opacity=".64"/>
<rect x="58" y="64" width="4" height="4"/>
<rect x="65" y="64" width="4" height="4" opacity=".64"/>
<rect x="72" y="64" width="4" height="4" opacity=".48"/>
<rect x="79" y="64" width="4" height="4" opacity=".36"/>
<rect x="86" y="64" width="4" height="4" opacity=".28"/>
<rect x="93" y="64" width="4" height="4" opacity=".22"/>
</g>
<path d="M23 74h28" stroke="currentColor" opacity=".35"/>
<path d="M60 74h14" stroke="currentColor" stroke-width="1.6"/>
</svg>`,
  light: `<svg viewBox="0 0 120 96" aria-hidden="true">
<rect x="12" y="12" width="96" height="72" fill="none" stroke="currentColor" stroke-width="1.2" opacity=".45"/>
<rect x="24" y="26" width="60" height="34" fill="none" stroke="currentColor" opacity=".7"/>
<path d="M24 34h60" stroke="currentColor" opacity=".35"/>
<path d="M32 52l10-10 8 6 12-14 14 12 12-8" fill="none" stroke="currentColor" stroke-width="1.6"/>
<circle cx="82" cy="44" r="3" fill="currentColor"/>
<rect x="24" y="70" width="44" height="4" opacity=".55" fill="currentColor"/>
<rect x="76" y="70" width="20" height="4" fill="currentColor"/>
</svg>`,
  reuse: `<svg viewBox="0 0 120 96" aria-hidden="true">
<rect x="12" y="12" width="96" height="72" fill="none" stroke="currentColor" stroke-width="1.2" opacity=".45"/>
<rect x="24" y="26" width="22" height="18" fill="currentColor" fill-opacity=".15" stroke="currentColor"/>
<rect x="52" y="26" width="18" height="18" fill="none" stroke="currentColor" opacity=".7"/>
<rect x="76" y="26" width="18" height="18" fill="none" stroke="currentColor" opacity=".45"/>
<rect x="24" y="54" width="38" height="18" fill="none" stroke="currentColor" opacity=".7"/>
<rect x="70" y="54" width="24" height="18" fill="currentColor" fill-opacity=".12" stroke="currentColor"/>
<path d="M24 84h68" stroke="currentColor" opacity=".35"/>
<path d="M86 80l6 4-6 4" fill="none" stroke="currentColor" stroke-width="1.3"/>
</svg>`,
  arch: `<svg viewBox="0 0 120 96" aria-hidden="true">
<rect x="12" y="12" width="96" height="72" fill="none" stroke="currentColor" stroke-width="1.2" opacity=".45"/>
<rect x="24" y="24" width="72" height="38" fill="none" stroke="currentColor" opacity=".75"/>
<path d="M33 36l5 4-5 4M44 44h24M78 36h8" fill="none" stroke="currentColor" stroke-width="1.5"/>
<g fill="currentColor">
<rect x="24" y="72" width="16" height="4"/>
<rect x="45" y="72" width="16" height="4" opacity=".6"/>
<rect x="66" y="72" width="16" height="4" opacity=".6"/>
<rect x="87" y="72" width="9" height="4" opacity=".85"/>
</g>
</svg>`,
  privacy: `<svg viewBox="0 0 120 96" aria-hidden="true">
<rect x="12" y="12" width="96" height="72" fill="none" stroke="currentColor" stroke-width="1.2" opacity=".45"/>
<rect x="46" y="42" width="28" height="24" fill="currentColor" fill-opacity=".12" stroke="currentColor"/>
<path d="M52 42v-7a8 8 0 0 1 16 0v7" fill="none" stroke="currentColor" stroke-width="1.5"/>
<path d="M60 49v8" stroke="currentColor" stroke-width="1.8"/>
<path d="M24 28h18M24 36h12M78 66h18M84 74h12" stroke="currentColor" opacity=".5"/>
</svg>`
};

const cards = [
  {id: 'offline', tone: 'verify', art: art.offline},
  {id: 'config', tone: 'ready', art: art.config},
  {id: 'visual', tone: 'preview', art: art.visual},
  {id: 'boot', tone: 'verify', art: art.boot},
  {id: 'light', tone: 'preview', art: art.light},
  {id: 'reuse', tone: 'ready', art: art.reuse},
  {id: 'arch', tone: 'verify', art: art.arch},
  {id: 'privacy', tone: 'active', art: art.privacy}
];

export function renderInnovation({t, base}) {
  const h = escapeHtml;
  const cardsHtml = cards.map((card, index) => `<article class="innovation-card" id="i-${card.id}" data-tone="${card.tone}">
<div class="innovation-head"><span class="innovation-index">${String(index + 1).padStart(2, '0')}</span><span class="innovation-status">${h(t(`innovation.${card.id}.status`))}</span></div>
<div class="innovation-body">
<div class="innovation-copy">
<h2>${h(t(`innovation.${card.id}.title`))}</h2>
<p>${h(t(`innovation.${card.id}.body`))}</p>
<ul>
<li>${h(t(`innovation.${card.id}.point1`))}</li>
<li>${h(t(`innovation.${card.id}.point2`))}</li>
<li>${h(t(`innovation.${card.id}.point3`))}</li>
</ul>
</div>
<div class="innovation-art" aria-hidden="true">${card.art}</div>
</div>
</article>`).join('\n');
  const steps = [1, 2, 3, 4, 5]
    .map(n => `<li><b>0${n}</b><span>${h(t(`innovation.ladder.step${n}`))}</span></li>`)
    .join('\n');
  return `<section class="content innovation-page" id="innovation">
<div class="innovation-grid">
${cardsHtml}
</div>
<section class="innovation-ladder" aria-label="${h(t('innovation.ladder.title'))}">
<div class="innovation-ladder-head">
<h2>${h(t('innovation.ladder.title'))}</h2>
<p>${h(t('innovation.ladder.lead'))}</p>
</div>
<ol class="innovation-steps">
${steps}
</ol>
</section>
<p class="innovation-note">${h(t('innovation.note'))} <a href="${h(base)}progress.html">${h(t('nav.progress'))} →</a></p>
</section>`;
}
