// 한국어 — 스크립트에서 만드는 문구만 둔다.
// HTML 본문은 index.html에 한국어로 적혀 있고, i18n.js가 그 원문을 기본값으로 사용한다.
// 알 문구는 게임 Localization 테이블(egg_ready_*, hatch_complete, msg_terrarium_deploy) 기준.

export default {
  'egg.messages': [
    '안에서 작은 심장이 두근거려요...',
    '빛을 향해 나오려 하고 있어요.',
    '껍질이 흔들리고 있어요...',
    '곧 만날 수 있을 것 같아요!',
  ],
  'egg.hint': (remaining) => `알을 톡톡 두드려 보세요 · ${remaining}번 남았어요`,
  'egg.hatchedTitle': '노아가 눈을 떴어요.',
  'egg.hatchedHint': '테라리움으로 내보냅니다.',
  'noa.thinking': '생각하는 중',
};
