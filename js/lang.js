/* ============================================================
   nvx — lang.js
   Language core: codes, labels, helpers, and applyLang().
   Supported: pt (Português), en (English), es (Español), de (Deutsch).
   ============================================================ */

const LANGS = ['pt', 'en', 'es', 'de'];

const LANG_LABEL = {
  pt: 'PT',
  en: 'EN',
  es: 'ES',
  de: 'DE',
};

let CURRENT_LANG = 'pt';
try {
  const saved = localStorage.getItem('nvx-lang');
  if (LANGS.indexOf(saved) !== -1) CURRENT_LANG = saved;
} catch (e) { /* no-op */ }

function tr(dict) {
  if (!dict) return '';
  if (dict[CURRENT_LANG] !== undefined) return dict[CURRENT_LANG];
  return dict[LANGS[0]] || '';
}

/* ===== COLEÇÃO TITLES (keyed by tk) ===== */
const WOR_TITLE = {
  'c01': { pt: 'CAMINHOS ESCOLHIDOS', en: 'CHOSEN PATHS', es: 'CAMINOS ELEGIDOS', de: 'GEWÄHLTE PFADE' },
  'c02': { pt: 'FORA DO PADRÃO', en: 'OFF THE GRID', es: 'FUERA DEL ESTÁNDAR', de: 'AUSSERHALB DES RAHMENS' },
  'c03': { pt: 'NOVO UNIVERSO', en: 'NEW UNIVERSE', es: 'NUEVO UNIVERSO', de: 'NEUES UNIVERSUM' },
  'c04': { pt: 'QUESTIONAR', en: 'QUESTION', es: 'CUESTIONAR', de: 'HINTERFRAGEN' },
  'c05': { pt: 'CRIAR', en: 'CREATE', es: 'CREAR', de: 'ERSCHAFFEN' },
  'c06': { pt: 'EXPLORAR', en: 'EXPLORE', es: 'EXPLORAR', de: 'ERKUNDEN' },
  'c07': { pt: 'ALÉM DO ÓBVIO', en: 'BEYOND THE OBVIOUS', es: 'MÁS ALLÁ DE LO OBVIO', de: 'JENSEITS DES OFFENSICHTLICHEN' },
  'c08': { pt: 'EDIÇÃO ÚNICA', en: 'UNIQUE EDITION', es: 'EDICIÓN ÚNICA', de: 'EINZIGARTIGE AUSGABE' },
  'loja1': { pt: 'MOLETOM NVX', en: 'NVX HOODIE', es: 'MOLETOM NVX', de: 'NVX HOODIE' },
  'loja2': { pt: 'CAMISETA NVX', en: 'NVX TEE', es: 'CAMISETA NVX', de: 'NVX T-SHIRT' },
};

/* ===== COLEÇÃO CATEGORIES (keyed by ck) ===== */
const WOR_CAT = {
  'drop': { pt: 'DROP / COLEÇÃO', en: 'DROP / COLLECTION', es: 'DROP / COLECCIÓN', de: 'DROP / KOLLEKTION' },
};

/* ============ apply language ============ */
function applyLang(code) {
  if (LANGS.indexOf(code) === -1) return;
  CURRENT_LANG = code;

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    if (key && LOCAL[key]) el.textContent = tr(LOCAL[key]);
  });

  document.title = LOCAL.appTitle[code];
  const meta = document.querySelector('meta[name="description"]');
  if (meta) meta.setAttribute('content', LOCAL.desc[code]);
  document.documentElement.setAttribute('lang', code);

  document.querySelectorAll('.lang-switch [data-lang]').forEach((a) => {
    a.classList.toggle('active', a.dataset.lang === code);
  });

  try { localStorage.setItem('nvx-lang', code); } catch (e) {}

  const wg = document.getElementById('colecaoGrid');
  if (wg) wg.innerHTML = '';
  const sg = document.getElementById('storeGrid');
  if (sg) sg.innerHTML = '';
  if (typeof renderGrid === 'function') renderGrid();
  if (typeof renderStore === 'function') renderStore();
  if (typeof observeReveals === 'function') observeReveals();
}

function setLang(lang) { applyLang(lang); }