import { HatchFlow } from './hatch.js';
import { getLang, initI18n, onLangChange, setLang } from './i18n/i18n.js';
import { Noa } from './noa/noa.js';

const $ = (name) => document.querySelector(`[data-js="${name}"]`);

const stage = document.querySelector('.stage');

// 언어는 다른 모듈보다 먼저 정해 둔다
initI18n();

const langButtons = document.querySelectorAll('[data-lang]');
const syncLangButtons = () => {
  langButtons.forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.lang === getLang())));
};
langButtons.forEach((button) => button.addEventListener('click', () => setLang(button.dataset.lang)));
onLangChange(syncLangButtons);
syncLangButtons();

const hatch = new HatchFlow({
  stage,
  egg: $('egg'),
  title: $('intro-title'),
  hint: $('intro-hint'),
  dots: document.querySelectorAll('.tap-dots__dot'),
});

const noa = new Noa({
  el: $('noa'),
  speech: $('speech'),
  speechText: $('speech-text'),
  rigSlot: $('noa-rigs'),
  button: $('noa-button'),
  canWander: () => hatch.phase === 'done',
});

noa.startWandering();

$('reset').addEventListener('click', () => {
  hatch.reset();
  noa.reset();
  noa.startWandering();
  $('paper').scrollTop = 0;
});
