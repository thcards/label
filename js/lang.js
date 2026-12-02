/* nvx lang.js */
const LANGS = ['pt','en','es','de'];
let CURRENT_LANG = 'pt';
function tr(dict){if(!dict)return '';if(dict[CURRENT_LANG]!==undefined)return dict[CURRENT_LANG];return dict[LANGS[0]]||'';}
const WOR_TITLE = {'c01':{pt:'CAMINHOS ESCOLHIDOS',en:'CHOSEN PATHS'},'c02':{pt:'FORA DO PADRÃO',en:'OFF THE GRID'}};
function applyLang(code){CURRENT_LANG=code;document.querySelectorAll('[data-i18n]').forEach((el)=>{const key=el.dataset.i18n;if(key&&LOCAL[key])el.textContent=tr(LOCAL[key]);});}
function setLang(lang){applyLang(lang);}