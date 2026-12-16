// 연출 타이밍과 노아 대답 단어. 숫자를 바꿔 템포를 조절할 수 있다. (단위: ms)

export const HATCH = {
  tapsToHatch: 3,
  wiggleDuration: 560,
  hatchDelay: 1250, // 마지막 탭 → 알이 터지기까지 (빠른 꿈틀 6회)
  revealDelay: 3100, // 마지막 탭 → 클립보드·테라리움 등장
};

// 화면 문구는 js/i18n/locales/ 에 있다.

export const WANDER = {
  idleMin: 3000,
  idleMax: 7000,
  minX: 14, // 테라리움 너비 기준 %
  maxX: 86,
  minDistance: 15,
  secondsPerPercent: 0.12,
};

export const TALK = {
  // 게임과 같은 4개 단어만 공룡어(DinoFont)로 대답
  words: ['HAPPY', 'HELLO', 'THANKS', 'NICE'],
  dotInterval: 300,
  dotSteps: 6,
  answerDelay: 1800,
  hideDelay: 3600,
};
