import { HatchFlow } from './hatch.js';
import { Noa } from './noa/noa.js';

const $ = (name) => document.querySelector(`[data-js="${name}"]`);

const stage = document.querySelector('.stage');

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
