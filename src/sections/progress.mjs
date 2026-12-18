import {escapeHtml} from '../i18n.mjs';

const label = (text) => `<text x="18" y="151" fill="currentColor" opacity=".75" font-family="ui-monospace,Menlo,monospace" font-size="8.5" letter-spacing="1.3">${text}</text>`;

function brandingArt() {
  return `<svg viewBox="0 0 260 170" aria-hidden="true">
<rect x="8" y="8" width="244" height="154" fill="none" stroke="currentColor" stroke-width="1.2" opacity=".35"/>
<g transform="translate(32 36) scale(3.1)">
<path d="M8 4H24L32 16 24 28H8L0 16Z M7 10H11L16 15 21 10H25V22H21V16L16 21 11 16V22H7Z" fill="currentColor" fill-rule="evenodd"/>
</g>
<g fill="currentColor">
<rect x="154" y="40" width="76" height="5" opacity=".9"/>
<rect x="154" y="56" width="52" height="4" opacity=".5"/>
<rect x="154" y="70" width="64" height="4" opacity=".5"/>
<rect x="154" y="84" width="44" height="4" opacity=".5"/>
<rect x="154" y="98" width="70" height="4" opacity=".5"/>
<rect x="154" y="112" width="58" height="4" opacity=".5"/>
<rect x="220" y="20" width="10" height="10" opacity=".85"/>
<rect x="234" y="20" width="10" height="10" opacity=".32"/>
</g>
<path d="M154 128h76" stroke="currentColor" opacity=".4"/>
${label('BRAND / FASTFETCH')}
</svg>`;
}

function componentsArt() {
  return `<svg viewBox="0 0 260 170" aria-hidden="true">
<rect x="8" y="8" width="244" height="154" fill="none" stroke="currentColor" stroke-width="1.2" opacity=".35"/>
<rect x="24" y="24" width="212" height="18" fill="none" stroke="currentColor" opacity=".55"/>
<circle cx="36" cy="33" r="4" fill="currentColor"/>
<rect x="48" y="31" width="26" height="4" fill="currentColor" opacity=".6"/>
<rect x="160" y="31" width="16" height="4" fill="currentColor" opacity=".4"/>
<rect x="182" y="31" width="16" height="4" fill="currentColor" opacity=".4"/>
<rect x="204" y="31" width="20" height="4" fill="currentColor" opacity=".75"/>
<g stroke="currentColor" fill="none">
<rect x="24" y="62" width="60" height="70" opacity=".8"/>
<rect x="100" y="62" width="60" height="70" fill="currentColor" fill-opacity=".12"/>
<rect x="176" y="62" width="60" height="70" opacity=".8"/>
</g>
<g fill="currentColor" opacity=".85">
<rect x="42" y="82" width="8" height="8"/><rect x="54" y="82" width="8" height="8"/><rect x="66" y="82" width="8" height="8"/>
<rect x="42" y="94" width="8" height="8" opacity=".45"/><rect x="54" y="94" width="8" height="8" opacity=".45"/><rect x="66" y="94" width="8" height="8" opacity=".45"/>
</g>
<g stroke="currentColor" stroke-width="1.3">
<path d="M114 84h32M114 96h32M114 108h32"/>
<rect x="122" y="80" width="8" height="8" fill="currentColor"/>
<rect x="138" y="92" width="8" height="8" fill="currentColor"/>
<rect x="118" y="104" width="8" height="8" fill="currentColor"/>
</g>
<g stroke="currentColor" stroke-width="1.3" fill="none">
<circle cx="206" cy="94" r="12"/>
<path d="M206 86v8l6 4"/>
</g>
${label('LABWC / LAUNCHER / PANEL')}
</svg>`;
}

function gridArt() {
  let cells = '';
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 8; col++) {
      const on = (row * 3 + col * 5) % 7;
      const opacity = on === 0 ? .8 : on === 1 ? .45 : on === 2 ? .22 : .09;
      cells += `<rect x="${50 + col * 24}" y="${60 + row * 20}" width="16" height="14" fill="currentColor" opacity="${opacity}"/>`;
    }
  }
  return `<svg viewBox="0 0 260 170" aria-hidden="true">
<rect x="8" y="8" width="244" height="154" fill="none" stroke="currentColor" stroke-width="1.2" opacity=".35"/>
<rect x="38" y="26" width="184" height="112" fill="none" stroke="currentColor" stroke-width="1.3"/>
<rect x="38" y="26" width="184" height="20" fill="currentColor" fill-opacity=".12"/>
<rect x="46" y="33" width="18" height="6" fill="currentColor" opacity=".9"/>
<rect x="190" y="33" width="10" height="6" fill="currentColor" opacity=".45"/>
<rect x="204" y="33" width="10" height="6" fill="currentColor" opacity=".45"/>
${cells}
${label('MOTE GRID / INTERACTIVE PREVIEW')}
</svg>`;
}

function filesArt() {
  return `<svg viewBox="0 0 260 170" aria-hidden="true">
<rect x="8" y="8" width="244" height="154" fill="none" stroke="currentColor" stroke-width="1.2" opacity=".35"/>
<rect x="24" y="26" width="50" height="116" fill="none" stroke="currentColor" opacity=".7"/>
<g fill="currentColor" opacity=".65">
<rect x="34" y="40" width="30" height="4"/><rect x="34" y="56" width="24" height="4"/><rect x="34" y="72" width="28" height="4"/><rect x="34" y="88" width="20" height="4"/>
</g>
<g stroke="currentColor" fill="none">
<rect x="88" y="34" width="148" height="20" opacity=".45"/>
<rect x="88" y="60" width="148" height="24" fill="currentColor" fill-opacity=".12"/>
<rect x="88" y="90" width="148" height="20" opacity=".45"/>
<rect x="88" y="116" width="148" height="20" opacity=".45"/>
</g>
<g fill="currentColor" opacity=".75">
<rect x="98" y="42" width="10" height="5"/><rect x="98" y="69" width="10" height="6"/><rect x="98" y="98" width="10" height="5"/><rect x="98" y="124" width="10" height="5"/>
<rect x="116" y="42" width="58" height="4" opacity=".6"/><rect x="116" y="70" width="76" height="4" opacity=".8"/><rect x="116" y="98" width="46" height="4" opacity=".6"/><rect x="116" y="124" width="64" height="4" opacity=".6"/>
</g>
<path d="M206 76l10 24 6-9 8 10 4-3-8-10 10-2Z" fill="currentColor" opacity=".9"/>
${label('FLEA / ADAPTATION')}
</svg>`;
}

function installerArt() {
  const steps = [24, 82, 140, 198];
  let boxes = '';
  steps.forEach((x, i) => {
    boxes += `<rect x="${x}" y="52" width="42" height="50" fill="${i < 3 ? 'currentColor' : 'none'}" fill-opacity="${i < 3 ? '.1' : '0'}" stroke="currentColor" opacity="${i === 3 ? '.45' : '.85'}" ${i === 3 ? 'stroke-dasharray="4 4"' : ''}/>`;
    boxes += `<text x="${x + 6}" y="72" fill="currentColor" opacity=".75" font-family="ui-monospace,Menlo,monospace" font-size="8">0${i + 1}</text>`;
    if (i < 3) {
      boxes += `<path d="M${x + 12} 86l5 5 10-11" fill="none" stroke="currentColor" stroke-width="1.6"/>`;
      if (i < 3) boxes += `<path d="M${x + 42} 77h14" stroke="currentColor" opacity=".5"/><path d="M${56 + x} 77l-4-3M${56 + x} 77l-4 3" stroke="currentColor" opacity=".5"/>`;
    } else {
      boxes += `<path d="M${x + 14} 82h14M${x + 14} 88h14M${x + 14} 94h9" stroke="currentColor" opacity=".55"/>`;
    }
  });
  return `<svg viewBox="0 0 260 170" aria-hidden="true">
<rect x="8" y="8" width="244" height="154" fill="none" stroke="currentColor" stroke-width="1.2" opacity=".35"/>
${boxes}
<path d="M24 122h216" stroke="currentColor" opacity=".3"/>
<path d="M24 132h96" stroke="currentColor" stroke-width="2"/>
<rect x="120" y="128" width="8" height="8" fill="currentColor"/>
${label('OFFLINE PIPELINE / LOCAL TESTS')}
</svg>`;
}

function isoArt() {
  return `<svg viewBox="0 0 260 170" aria-hidden="true">
<rect x="8" y="8" width="244" height="154" fill="none" stroke="currentColor" stroke-width="1.2" opacity=".35" stroke-dasharray="6 5"/>
<rect x="58" y="24" width="144" height="120" fill="none" stroke="currentColor" opacity=".75"/>
<path d="M182 24v20h20" fill="none" stroke="currentColor" opacity=".55"/>
<path d="M182 24l20 20" stroke="currentColor" opacity=".35"/>
<g fill="currentColor" opacity=".55">
<rect x="72" y="54" width="70" height="5" opacity=".9"/>
<rect x="72" y="74" width="104" height="4"/>
<rect x="72" y="88" width="92" height="4"/>
<rect x="72" y="102" width="98" height="4"/>
<rect x="72" y="116" width="64" height="4"/>
</g>
<g stroke="currentColor" fill="none" opacity=".75">
<circle cx="170" cy="104" r="17" stroke-dasharray="4 4"/>
<path d="M170 95v18M161 104h18"/>
</g>
<text x="18" y="151" fill="currentColor" opacity=".75" font-family="ui-monospace,Menlo,monospace" font-size="8.5" letter-spacing="1.3">0.1.0-preview.1 / VM + HARDWARE</text>
</svg>`;
}

const items = [
  {id: 'branding', state: 'ready', art: brandingArt()},
  {id: 'components', state: 'preview', art: componentsArt()},
  {id: 'preview', state: 'preview', art: gridArt()},
  {id: 'files', state: 'active', art: filesArt()},
  {id: 'installer', state: 'verify', art: installerArt()},
  {id: 'iso', state: 'planned', art: isoArt()}
];

export function renderProgress({t}) {
  const h = escapeHtml;
  const rail = items.map((it, i) => `<a href="#m-${it.id}" data-state="${it.state}"><span>${String(i + 1).padStart(2, '0')}</span><b>${h(t(`progress.${it.id}.short`))}</b></a>`).join('\n');
  const goals = ['install', 'boot', 'update', 'recover'].map((key, i) => `<li><b>0${i + 1}</b><span>${h(t(`progress.goal.${key}`))}</span></li>`).join('\n');
  const roadmap = items.map((it, i) => `<li class="roadmap-item" id="m-${it.id}" data-state="${it.state}"><div class="roadmap-index" aria-hidden="true">${String(i + 1).padStart(2, '0')}</div>
<div class="roadmap-main">
<div class="roadmap-head">
<h2>${h(t(`progress.${it.id}.title`))}</h2>
<span class="roadmap-status">${h(t(`progress.${it.id}.status`))}</span>
</div>
<p>${h(t(`progress.${it.id}.detail`))}</p>
</div>
<div class="roadmap-art" aria-hidden="true">${it.art}</div>
</li>`).join('\n');

  return `<section class="content progress-page" id="progress">
<nav class="progress-rail" aria-label="${h(t('progress.railLabel'))}">
${rail}
</nav>
<div class="goal-band">
<div class="goal-label">
<small>0.1.0-preview.1</small>
<strong>${h(t('progress.goal.heading'))}</strong>
</div>
<ul class="goal-list">
${goals}
</ul>
</div>
<ol class="roadmap">
${roadmap}
</ol>
<p class="progress-note">${h(t('progress.note'))}</p>
</section>`;
}
