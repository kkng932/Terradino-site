import { HATCH } from './config.js';
import { onLangChange, t } from './i18n/i18n.js';
import { TimerGroup } from './utils/timer-group.js';

const EGG_STATES = ['is-breathing', 'is-wiggle-left', 'is-wiggle-right', 'is-wiggle-fast'];

// 알 터치 → 꿈틀 → 부화 흐름. 화면 단계는 stage의 data-phase로 전환한다.
export class HatchFlow {
  #stage;
  #egg;
  #title;
  #hint;
  #dots;
  #taps = 0;
  #timers = new TimerGroup();

  constructor({ stage, egg, title, hint, dots }) {
    this.#stage = stage;
    this.#egg = egg;
    this.#title = title;
    this.#hint = hint;
    this.#dots = dots;

    egg.addEventListener('click', () => this.#tap());
    onLangChange(() => this.#render());
    this.#render();
  }

  get phase() {
    return this.#stage.dataset.phase;
  }

  #setPhase(phase) {
    this.#stage.dataset.phase = phase;
    this.#render();
  }

  #tap() {
    if (this.phase !== 'egg' || this.#taps >= HATCH.tapsToHatch) return;

    this.#taps += 1;
    this.#render();

    if (this.#taps < HATCH.tapsToHatch) {
      const tapCount = this.#taps;
      this.#setEggState(tapCount % 2 ? 'is-wiggle-left' : 'is-wiggle-right');
      this.#timers.after(HATCH.wiggleDuration, () => {
        if (this.#taps === tapCount) this.#setEggState('is-breathing');
      });
      return;
    }

    this.#setEggState('is-wiggle-fast');
    this.#timers.after(HATCH.hatchDelay, () => this.#setPhase('hatching'));
    this.#timers.after(HATCH.revealDelay, () => this.#setPhase('done'));
  }

  #setEggState(state) {
    this.#egg.classList.remove(...EGG_STATES);
    void this.#egg.offsetWidth; // 같은 애니메이션을 연달아 재생하기 위해 리플로우
    this.#egg.classList.add(state);
  }

  #render() {
    this.#dots.forEach((dot, i) => dot.classList.toggle('is-filled', i < this.#taps));

    if (this.phase === 'hatching') {
      this.#title.textContent = t('egg.hatchedTitle');
      this.#hint.textContent = t('egg.hatchedHint');
      return;
    }

    const remaining = Math.max(HATCH.tapsToHatch - this.#taps, 0);
    const messages = t('egg.messages');
    this.#title.textContent = messages[Math.min(this.#taps, messages.length - 1)];
    this.#hint.textContent = t('egg.hint', remaining);
  }

  reset() {
    this.#timers.clear();
    this.#taps = 0;
    this.#setEggState('is-breathing');
    this.#setPhase('egg');
  }
}
