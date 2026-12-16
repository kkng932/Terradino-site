import { TALK, WANDER } from '../config.js';
import { t } from '../i18n/i18n.js';
import { TimerGroup } from '../utils/timer-group.js';
import { createRig } from './rig.js';
import { FRONT_RIG, SIDE_RIG } from './rig-data.js';

const randomBetween = (min, max) => min + Math.random() * (max - min);

// 테라리움 속 노아: Idle ↔ Walk 배회, 클릭하면 공룡어 대답
export class Noa {
  #el;
  #speech;
  #speechText;
  #x = 50;
  #isTalking = false;
  #canWander;
  #wanderTimers = new TimerGroup();
  #talkTimers = new TimerGroup();

  constructor({ el, speech, speechText, rigSlot, button, canWander }) {
    this.#el = el;
    this.#speech = speech;
    this.#speechText = speechText;
    this.#canWander = canWander;

    rigSlot.append(createRig(FRONT_RIG, 'idle'), createRig(SIDE_RIG, 'walk'));
    button.addEventListener('click', () => this.talk());
  }

  startWandering() {
    this.#wanderTimers.clear();
    this.#wanderTimers.after(randomBetween(WANDER.idleMin, WANDER.idleMax), () => {
      if (this.#canWander()) this.#walkSomewhere();
      else this.startWandering();
    });
  }

  #walkSomewhere() {
    const from = this.#x;
    let to = from;
    while (Math.abs(to - from) < WANDER.minDistance) {
      to = randomBetween(WANDER.minX, WANDER.maxX);
    }
    const seconds = Math.abs(to - from) * WANDER.secondsPerPercent;

    this.#el.dataset.mode = 'walk';
    this.#el.dataset.facing = to > from ? 'right' : 'left';
    this.#el.style.transition = `left ${seconds}s linear`;
    this.#el.style.left = `${to}%`;
    this.#x = to;

    this.#wanderTimers.after(seconds * 1000, () => {
      this.#el.dataset.mode = 'idle';
      this.#el.style.transition = 'none';
      this.startWandering();
    });
  }

  talk() {
    if (this.#isTalking) return;
    this.#isTalking = true;

    const word = TALK.words[Math.floor(Math.random() * TALK.words.length)];
    this.#speech.hidden = false;
    this.#showThinking(1);

    for (let step = 1; step < TALK.dotSteps; step++) {
      this.#talkTimers.after(step * TALK.dotInterval, () => this.#showThinking((step % 3) + 1));
    }
    this.#talkTimers.after(TALK.answerDelay, () => this.#showAnswer(word));
    this.#talkTimers.after(TALK.hideDelay, () => this.#hideSpeech());
  }

  #showThinking(dotCount) {
    this.#speechText.classList.add('is-thinking');
    this.#speechText.textContent = '.'.repeat(dotCount);
    this.#speech.setAttribute('aria-label', t('noa.thinking'));
  }

  #showAnswer(word) {
    this.#speechText.classList.remove('is-thinking');
    this.#speechText.textContent = word;
    this.#speech.setAttribute('aria-label', word);
  }

  #hideSpeech() {
    this.#speech.hidden = true;
    this.#isTalking = false;
  }

  reset() {
    this.#wanderTimers.clear();
    this.#talkTimers.clear();
    this.#hideSpeech();

    this.#x = 50;
    this.#el.dataset.mode = 'idle';
    this.#el.style.transition = 'none';
    this.#el.style.left = '50%';
  }
}
