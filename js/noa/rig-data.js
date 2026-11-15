// 노아 파츠 리그 데이터
// 좌표(x, y)와 크기(w, h)는 완성 이미지(정면 194×316, 측면 246×316) 기준 px.
// 배열 순서 = 레이어 순서(뒤 → 앞). children이 있으면 전체 크기 그룹으로 함께 움직인다.
// anim은 css/noa.css의 .anim-* 클래스 이름, origin은 회전·스케일 기준점.

const front = (name) => `assets/noa/front/${name}.png`;
const side = (name) => `assets/noa/side/${name}.png`;

export const FRONT_RIG = {
  width: 194,
  height: 316,
  layers: [
    { src: front('tail'), x: 129, y: 171, w: 65, h: 111, anim: 'idle-tail', origin: '2px 92px' },
    { src: front('body'), x: 20, y: 85, w: 143, h: 222, anim: 'idle-breath' },
    {
      anim: 'idle-bob',
      children: [
        { src: front('head'), x: 12, y: 8, w: 148, h: 133 },
        { src: front('deco'), x: 27, y: 0, w: 38, h: 43 },
        { src: front('tongue'), x: 71, y: 95, w: 32, h: 20 },
        { src: front('eye_l'), x: 49, y: 72, w: 13, h: 10, anim: 'blink' },
        { src: front('eye_r'), x: 113, y: 72, w: 13, h: 9, anim: 'blink' },
        { src: front('mouth'), x: 45, y: 88, w: 83, h: 20 },
      ],
    },
    { src: front('lower_a'), x: 0, y: 244, w: 51, h: 60 },
    { src: front('lower_b'), x: 133, y: 248, w: 58, h: 55 },
    { src: front('hand'), x: 64, y: 127, w: 31, h: 29, anim: 'idle-bob' },
    { src: front('leg_a'), x: 38, y: 234, w: 58, h: 82 },
    { src: front('leg_b'), x: 90, y: 233, w: 53, h: 83 },
  ],
};

export const SIDE_RIG = {
  width: 246,
  height: 316,
  layers: [
    {
      anim: 'walk-bob',
      children: [
        { src: side('tail'), x: 188, y: 138, w: 58, h: 111, anim: 'walk-tail', origin: '8px 96px' },
      ],
    },
    { src: side('leg_hind_a'), x: 136, y: 256, w: 56, h: 50, anim: 'walk-step-alt', origin: '28px 6px' },
    { src: side('leg_front_a'), x: 45, y: 233, w: 55, h: 74, anim: 'walk-step', origin: '27px 6px' },
    {
      anim: 'walk-bob',
      children: [{ src: side('body'), x: 45, y: 96, w: 169, h: 191 }],
    },
    { src: side('leg_hind_b'), x: 157, y: 260, w: 57, h: 52, anim: 'walk-step', origin: '28px 6px' },
    {
      anim: 'walk-bob',
      children: [
        {
          anim: 'walk-nod',
          origin: '100px 140px',
          children: [
            { src: side('deco'), x: 17, y: -1, w: 42, h: 44 },
            { src: side('head'), x: 0, y: 7, w: 144, h: 135 },
            { src: side('hand'), x: 44, y: 129, w: 32, h: 29 },
            { src: side('tongue'), x: 17, y: 101, w: 27, h: 19 },
            { src: side('nostril'), x: 15, y: 75, w: 8, h: 9 },
            { src: side('eye'), x: 56, y: 75, w: 12, h: 10, anim: 'blink' },
            { src: side('mouth'), x: 6, y: 96, w: 59, h: 17 },
          ],
        },
      ],
    },
    { src: side('leg_front_b'), x: 79, y: 241, w: 54, h: 75, anim: 'walk-step-alt', origin: '27px 6px' },
  ],
};
