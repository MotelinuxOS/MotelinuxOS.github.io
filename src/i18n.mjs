import {readFileSync} from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));

export const LANGUAGES = ['zh', 'en'];

export const LANG_META = {
  zh: {htmlLang: 'zh-CN', hreflang: 'zh-CN', dir: ''},
  en: {htmlLang: 'en', hreflang: 'en', dir: 'en'}
};

export function loadDictionary(lang) {
  const file = path.join(here, 'locales', lang + '.json');
  const dict = JSON.parse(readFileSync(file, 'utf8'));
  for (const [key, value] of Object.entries(dict)) {
    if (typeof value !== 'string' || !value.trim()) throw new Error(`Empty translation: ${lang}/${key}`);
  }
  return dict;
}

export function validateDictionaries(dicts) {
  const [first, ...rest] = LANGUAGES.map(lang => ({lang, dict: dicts[lang]}));
  const keys = new Set(Object.keys(first.dict));
  for (const {lang, dict} of rest) {
    const own = new Set(Object.keys(dict));
    const missing = [...keys].filter(key => !own.has(key));
    const extra = [...own].filter(key => !keys.has(key));
    if (missing.length || extra.length) {
      throw new Error(`Locale key mismatch (${first.lang} vs ${lang}):` +
        (missing.length ? ` missing in ${lang}: ${missing.join(', ')}` : '') +
        (extra.length ? ` extra in ${lang}: ${extra.join(', ')}` : ''));
    }
  }
}

export function translator(dict) {
  return function translate(key, vars = {}) {
    const value = dict[key];
    if (typeof value !== 'string') throw new Error(`Missing translation key: ${key}`);
    return value.replace(/\{(\w+)\}/g, (_, name) => {
      if (!(name in vars)) throw new Error(`Missing placeholder {${name}} for ${key}`);
      return String(vars[name]);
    });
  };
}

export function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char]);
}

// {{t:key}} is an escaped translation; {{name}} injects a trusted build value (paths, rendered sections).
export function fillTemplate(template, t, values = {}) {
  return template.replace(/\{\{(t:)?([A-Za-z0-9_.-]+)\}\}/g, (match, isTranslation, key) => {
    if (isTranslation) return escapeHtml(t(key, values.vars || {}));
    if (!Object.prototype.hasOwnProperty.call(values, key)) throw new Error(`Missing template value: ${key}`);
    return String(values[key]);
  });
}
