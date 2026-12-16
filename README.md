# 아기 공룡 키우기 인터랙티브 포트폴리오

작은 유리 속에서 잊힌 생명이 다시 숨을 쉬는, 1인 개발 공룡 육성 게임 "아기 공룡 키우기"의 소개 페이지입니다.

### ▶ [페이지 바로가기](https://kkng932.github.io/Terradino-site/)

- 게임: Unity 6, C# · 1인 개발 · 2025.10 – 진행 중 · Android 출시 예정 (iOS 예정)
- 역할: 기획 · 디자인 · 개발

## 구조

```
index.html
css/
  base.css          디자인 토큰, 리셋, 공통 스타일
  layout.css        고정 화면, 실험실 배경, 클립보드, 테라리움
  components.css    문서 안 요소 (표, 카드, 칩, 이미지, 버튼)
  noa.css           알 · 노아 리그 · 말풍선 애니메이션
js/
  main.js           진입점, 모듈 연결
  config.js         연출 타이밍과 문구
  hatch.js          알 터치 → 부화 흐름
  noa/
    noa.js          노아 Idle ↔ Walk 배회, 대화
    rig.js          파츠 데이터로 리그 DOM 조립
    rig-data.js     정면·측면 파츠 좌표와 레이어 순서
  i18n/
    i18n.js         언어 감지·전환, data-i18n 번역 적용
    locales/
      ko.js         한국어 (스크립트 문구만, 본문은 index.html 원문 사용)
      en.js         영어 (본문 + 스크립트 문구)
  utils/
    timer-group.js  타이머 묶음 관리
assets/
```

화면 단계는 `.stage`의 `data-phase`(`egg` → `hatching` → `done`)로, 노아 상태는 `data-mode`(`idle` | `walk`)로 전환하고 실제 모습은 CSS가 담당합니다.

## 다국어 (한국어 · English)

오른쪽 위 `KO / EN` 버튼으로 전환합니다. 처음 열 때는 `?lang=en` 주소 → 이전 선택 → 브라우저 언어 순서로 언어를 정합니다.

- 영어 페이지 링크: `https://kkng932.github.io/Terradino-site/?lang=en`
- 문구 추가: HTML 요소에 `data-i18n="key"`를 달고 `js/i18n/locales/en.js`에 같은 키를 추가합니다. 이미지 대체 텍스트는 `data-i18n-alt`, 접근성 라벨은 `data-i18n-aria-label`을 씁니다.

## 로컬 실행

ES 모듈을 사용하기 때문에 `index.html`을 파일로 바로 열면 스크립트가 동작하지 않습니다. 로컬 서버로 열어 주세요.

```bash
python -m http.server 8000
# 또는 VS Code Live Server
```
