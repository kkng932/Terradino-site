import en from './locales/en.js';
import ko from './locales/ko.js';

// 간단한 다국어 처리
// - HTML: data-i18n="key"(내용), data-i18n-alt / data-i18n-aria-label(속성)
// - 한국어 원문은 index.html에 그대로 두고, 처음 읽을 때 기본값으로 저장해 둔다.
// - 언어 우선순위: ?lang= → 이전 선택(localStorage) → 브라우저 언어

const LOCALES = { ko, en };
const DEFAULT_LANG = 'ko';
const STORAGE_KEY = 'terradino.lang';
const ATTRS = ['alt', 'aria-label'];

const originals = new Map(); // element → { html, alt, aria-label }
const listeners = new Set();
let current = DEFAULT_LANG;

export const getLang = () => current;

export function t(key, ...args) {
  const value = LOCALES[current][key] ?? LOCALES[DEFAULT_LANG][key];
  if (value === undefined) {
    console.warn(`[i18n] missing key: ${key}`);
    return key;
  }
  return typeof value === 'function' ? value(...args) : value;
}

export function onLangChange(callback) {
  listeners.add(callback);
  return () => listeners.delete(callback);
}

export function setLang(lang) {
  if (!LOCALES[lang]) return;
  current = lang;

  document.documentElement.lang = lang;
  translateDocument();
  saveLang(lang);
  syncUrl(lang);
  listeners.forEach((callback) => callback(lang));
}

export function initI18n(root = document) {
  root.querySelectorAll('[data-i18n], [data-i18n-alt], [data-i18n-aria-label]').forEach(rememberOriginal);
  setLang(detectLang());
}

function rememberOriginal(el) {
  const original = { html: el.innerHTML };
  ATTRS.forEach((attr) => {
    if (el.hasAttribute(attr)) original[attr] = el.getAttribute(attr);
  });
  originals.set(el, original);
}

function translateDocument() {
  const dict = LOCALES[current];

  originals.forEach((original, el) => {
    const key = el.dataset.i18n;
    if (key) {
      const text = current === DEFAULT_LANG ? undefined : dict[key];
      el.innerHTML = text ?? original.html;
    }

    ATTRS.forEach((attr) => {
      const attrKey = el.getAttribute(`data-i18n-${attr}`);
      if (!attrKey) return;
      const text = current === DEFAULT_LANG ? undefined : dict[attrKey];
      el.setAttribute(attr, text ?? original[attr] ?? '');
    });
  });
}

function detectLang() {
  const fromUrl = new URLSearchParams(location.search).get('lang');
  if (LOCALES[fromUrl]) return fromUrl;

  const saved = readSavedLang();
  if (LOCALES[saved]) return saved;

  return navigator.language?.toLowerCase().startsWith('ko') ? 'ko' : 'en';
}

function readSavedLang() {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

function saveLang(lang) {
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    // 시크릿 모드 등 저장소를 쓸 수 없는 환경에서는 무시
  }
}

// 지금 보고 있는 언어 그대로 링크를 공유할 수 있게 주소에 반영
function syncUrl(lang) {
  const url = new URL(location.href);
  if (lang === DEFAULT_LANG) url.searchParams.delete('lang');
  else url.searchParams.set('lang', lang);
  history.replaceState(null, '', url);
}
