# BASIC 1-1 · 포트폴리오 웹사이트

> 미션: **나를 소개하는 웹페이지 처음부터 만들기**
> 외부 라이브러리 없이 순수 HTML·CSS·JavaScript로 만든 반응형 포트폴리오다. GitHub API로 저장소 목록을 불러오고, 다크 모드·햄버거 메뉴·스크롤 애니메이션·폼 검증을 **"이벤트 → 상태 → 렌더링"** 흐름으로 구현했다.

[AI/SW Basic 목록으로](../README.md)

## 한눈에 보기

| 항목 | 내용 |
| --- | --- |
| 배포 URL | https://2dion.github.io/daejeon-codyssey-ai-all-in-one-1st/basic/1-1/ |
| 섹션 | Header(로고·메뉴·다크 모드) · Hero · About · Skills(누르면 정의) · Projects · Contact · Footer |
| 사용 기술 | HTML5 시맨틱 태그, CSS(변수·Flexbox·Grid·미디어 쿼리), JavaScript ES6+(fetch·async/await, 배열 메서드) |
| 외부 라이브러리 | 없음 (React·jQuery·Bootstrap·Tailwind 등 사용하지 않음) |
| 글꼴 | Google Fonts의 Space Grotesk(제목·버튼), IBM Plex Sans KR(본문). 글꼴 파일만 받고, 못 받으면 시스템 글꼴로 대신한다 |
| 외부 API | GitHub REST API `GET /users/2dion/repos` (인증 없이 호출) |
| 확인 브라우저 | 최신 Chrome |

## 스크린샷

| 데스크톱 | 모바일 | 다크 모드 |
| --- | --- | --- |
| ![데스크톱 화면](screenshots/desktop.png) | ![모바일 화면](screenshots/mobile.png) | ![다크 모드 화면](screenshots/dark.png) |

## 1. 실행 방법과 파일 구성

**배포 URL을 열면 바로 동작한다.** 로컬에서는 VS Code의 Live Server로 `index.html`을 열거나, 이 폴더에서 `python3 -m http.server`를 실행한 뒤 `http://localhost:8000`을 연다.

```text
basic/1-1/
├── index.html          # 시맨틱 구조. 외부 CSS·JS 연결 (JS는 defer)
├── css/style.css       # 변수, 레이아웃, 반응형, 다크 모드, 애니메이션
├── js/main.js          # 모든 동작 (머리말에 목차와 상태 표)
├── images/             # 파비콘
└── screenshots/        # README용 화면 캡처
```

## 2. 사전 질문으로 정리한 개념

미션을 시작하기 전에 적어 둔 질문과, 공식 문서를 근거로 정리한 답이다. 각 답 끝의 **이 사이트에서는**이 실제 코드와 이어지는 부분이다. 질문을 누르면 펼쳐진다.

### 웹이 동작하는 흐름

<details>
<summary><b>Q1. 웹 동작은 "사용자 이벤트 → DOM 조작 → 화면 변화"가 전부인가? 이벤트와 DOM은 정확히 무엇인가?</b></summary>

전부가 아니라 **상호작용 부분만** 떼어 말한 것이다. 브라우저는 그 앞뒤로 문서 불러오기, 그리기, 네트워크 요청도 처리한다.

| 단계 | 흐름 |
| --- | --- |
| 불러오기 | HTML 받기 → 파싱 → DOM 생성 / CSS 파싱 → CSSOM 생성 |
| 그리기 | 스타일 계산 → 레이아웃(위치·크기) → 페인트 → 화면 합성 |
| 상호작용 | 이벤트 → JS 실행(상태 변경) → DOM 수정 → 브라우저가 다시 그리기 |
| 그 밖 | 네트워크 요청(fetch), 타이머, 저장소 등 |

- **이벤트**: 시스템에서 일어난 일을 코드에 알려 주는 것(MDN). 클릭·입력 같은 사용자 이벤트는 그 일부이고, `DOMContentLoaded`(문서 준비), `resize`(창 크기), `storage`(다른 탭의 저장소 변경)처럼 사람이 하지 않은 이벤트도 있다.
- **DOM**(Document Object Model): 브라우저가 HTML을 읽어 **메모리에 만든 객체 트리**다. HTML 파일 자체가 아니라서, "페이지 소스 보기"(원본)와 개발자 도구 Elements 패널(지금의 DOM)이 다를 수 있다. JS는 이 트리를 읽고 바꾸는 API로 DOM을 쓴다.

**이 사이트에서는** Projects 카드가 원본 HTML에는 없다. `fetch`로 받은 데이터를 JS가 DOM에 붙이기 때문에, 소스 보기에는 빈 `div.project-grid`만 보이고 Elements 패널에는 카드가 보인다.

출처: [MDN Introduction to the DOM](https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model/Introduction) · [MDN Introduction to events](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Events) · [WHATWG DOM Standard](https://dom.spec.whatwg.org/)
</details>

<details>
<summary><b>Q2. API는 정확히 무엇인가? 웹에서 쓰는 API와 프로그램에서 쓰는 API는 다른가?</b></summary>

API는 **프로그램끼리 쓰는 약속된 창구**다(MDN: 사람이 쓰는 UI가 아니라 다른 소프트웨어가 그 프로그램과 상호작용하게 해 주는 기능과 규칙의 모음). 둘의 차이는 창구가 어디 있고 어떻게 부르느냐다.

|  | 프로그램 안의 API (브라우저 API 등) | 네트워크 너머의 API (웹 서버 API) |
| --- | --- | --- |
| 위치 | 같은 프로그램 안 (내 브라우저) | 네트워크 너머의 서버 |
| 부르는 법 | 함수 호출: `document.querySelector()`, `localStorage.setItem()` | HTTP 요청: `GET https://api.github.com/...` |
| 결과 | 바로 돌아옴 | JSON 등으로 돌아옴 (시간이 걸리고 실패할 수 있음) |

**이 사이트에서는** 두 종류가 한 줄에서 만난다. `fetch`는 브라우저 API이고, 그것으로 GitHub의 서버 API(`/users/2dion/repos`)를 부른다(`main.js` 7절).

출처: [MDN Glossary: API](https://developer.mozilla.org/en-US/docs/Glossary/API)
</details>

### HTML 구조와 CSS 레이아웃

<details>
<summary><b>Q3. 시맨틱 태그의 정확한 정의는? 접근성과 SEO에는 어떻게 도움이 되나?</b></summary>

**"어떻게 보이는지"가 아니라 "이것이 무엇인지"를 말하는 태그**다. HTML 명세는 요소마다 정해진 의미(semantics)가 있다고 정의한다. `<div>`는 의미 없는 상자이고 `<nav>`는 "이건 내비게이션"이라는 선언이다.

| 누구에게 | 좋아지는 점 |
| --- | --- |
| 스크린리더 사용자 | 태그마다 기본 ARIA 역할(landmark)이 있어 바로 이동한다. `<header>`=banner, `<nav>`=navigation, `<main>`=main, `<footer>`=contentinfo |
| 키보드 사용자 | `<button>`은 포커스, Enter·Space 동작이 기본으로 따라온다. `<div onclick>`이면 전부 직접 만들어야 한다 |
| 검색엔진 | 본문과 메뉴를 구분하는 등 구조를 이해하기 쉬워진다. 순위를 직접 올린다는 공식 근거는 없다 |
| 개발자 | 태그 이름만 봐도 역할을 알 수 있다 |

**이 사이트에서는** 버튼처럼 동작하는 것(🌙, ☰, 기술 이름, 맨 위로)은 모두 `<button>`이고, 프로젝트 카드는 떼어 내도 뜻이 통하므로 `<article>`이다.

출처: [MDN Glossary: Semantics](https://developer.mozilla.org/en-US/docs/Glossary/Semantics) · [HTML Standard: Semantics](https://html.spec.whatwg.org/multipage/dom.html#semantics-2) · [W3C ARIA in HTML](https://www.w3.org/TR/html-aria/)
</details>

<details>
<summary><b>Q4. flex와 flexbox는 같은가? grid가 최신 표준인데 flex를 써야 할 때는?</b></summary>

**flex와 flexbox는 같은 기술**(정식 이름 CSS Flexible Box Layout)이고, **grid와 flex는 둘 다 현재 표준**이다. grid가 flex를 대체하는 관계가 아니다.

|  | Flexbox | Grid |
| --- | --- | --- |
| 차원 | 1차원 (한 줄 방향) | 2차원 (행과 열을 함께) |
| 크기 결정 | 콘텐츠가 먼저: 내용물 크기대로 배치 | 레이아웃이 먼저: 칸을 정하고 내용을 넣음 |
| 줄바꿈 시 | 줄마다 따로 정렬 | 모든 행과 열이 맞춰짐 |

flex가 더 맞는 곳은 길이가 제각각인 것을 한 줄로 늘어놓을 때다: 로고 왼쪽·메뉴 오른쪽(`justify-content: space-between`), 태그·버튼 묶음, 입력창은 `flex: 1`이고 버튼은 고정 폭인 줄.

**이 사이트에서는** 헤더·메뉴·기술 버튼 목록은 flex, 프로젝트 카드는 grid(`repeat(auto-fit, minmax(260px, 1fr))`)다.

출처: [MDN Basic concepts of flexbox](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_flexible_box_layout/Basic_concepts_of_flexbox) · [MDN Relationship of grid layout to other layout methods](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout/Relationship_of_grid_layout_with_other_layout_methods)
</details>

<details>
<summary><b>Q5. 반응형과 적응형은 왜 이렇게 헷갈릴까?</b></summary>

번역 탓도 있지만 **업계에서도 섞어 쓰기** 때문이다. 지금 흔히 쓰는 뜻은 이렇다.

|  | Responsive (반응형) | Adaptive (적응형) |
| --- | --- | --- |
| 뜻 | 하나의 유동적인 레이아웃이 폭에 따라 연속으로 늘고 줄어듦 | 몇 개의 고정 레이아웃 중 폭이나 기기에 맞는 것을 골라 보여줌 |
| 비유 | 물: 그릇 모양대로 채워짐 | 옷: S, M, L 중 하나 |
| 기술 | `%`, `fr`, `minmax()`, `clamp()`, 미디어 쿼리 | 구간별 고정 폭, 서버가 기기별로 다른 페이지 제공 |
| 처음 쓴 곳 | Ethan Marcotte, 2010, A List Apart | Aaron Gustafson, 2011 (원래는 점진적 향상이라는 더 넓은 뜻) |

**이 사이트에서는** 둘을 섞는다. 카드 grid의 `auto-fit`·`minmax`는 유동적(반응형)이고, 768px·1024px 브레이크포인트에서 레이아웃이 바뀌는 것은 구간 전환이다.

출처: [A List Apart: Responsive Web Design](https://alistapart.com/article/responsive-web-design/) · [MDN Responsive design](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Responsive_Design)
</details>

### 다크 모드와 저장소

<details>
<summary><b>Q6. 다크 모드는 어떻게 처리되나? 구현하면 프론트 개발 부담이 커지지 않나?</b></summary>

**`<html>`의 속성 하나를 바꾸면 CSS 변수 값이 통째로 바뀌는 구조**다. 토글 스위치는 그 속성을 바꾸는 버튼일 뿐이다.

부담의 정체는 "색을 쓰는 곳마다 다크 버전을 따로 지정하는 것"이다. **색을 직접 쓰지 않고 변수(디자인 토큰) 이름으로만 쓰면** 다크 모드 비용은 "변수 세트 하나"로 줄어든다.

```css
/* 나쁜 예: 색을 쓰는 곳 N개 = 다크용 규칙 N개 */
.card   { background: #fff; }   [data-theme="dark"] .card   { background: #121212; }
.header { background: #fff; }   [data-theme="dark"] .header { background: #121212; }

/* 좋은 예: 바꾸는 곳은 변수 정의 하나 */
:root               { --color-card: #fff; }
[data-theme="dark"] { --color-card: #121212; }
.card, .header      { background: var(--color-card); }
```

**이 사이트에서는** 색이 모두 `style.css` 1절의 `:root` 변수로만 쓰이고, `[data-theme="dark"]`에서 값만 바꾼다. `main.js` 1절의 `renderTheme`가 `<html>`에 `data-theme`를 붙였다 뗐다 한다.

출처: [MDN Using CSS custom properties](https://developer.mozilla.org/en-US/docs/Web/CSS/Using_CSS_custom_properties) · [MDN color-scheme](https://developer.mozilla.org/en-US/docs/Web/CSS/color-scheme)
</details>

<details>
<summary><b>Q7. 다크 모드는 왜 sessionStorage가 아니라 localStorage에 저장하나? 실제로 어디에 저장되고, 용량 제한은?</b></summary>

다크 모드는 "내일 다시 와도 기억해야 하는 설정"이기 때문이다.

|  | localStorage | sessionStorage |
| --- | --- | --- |
| 유지 기간 | 직접 지울 때까지 | 탭을 닫으면 사라짐 |
| 공유 범위 | 같은 출처의 모든 탭 | 그 탭 하나 |

- **어디에**: 개발자 도구 Application(Chrome) 탭 → Local Storage → 사이트 주소에서 보고 고칠 수 있다. 디스크에서는 브라우저 프로필 폴더에 저장된다(Chrome은 LevelDB 형식).
- **저장 단위는 출처**(프로토콜 + 도메인 + 포트)다. 경로는 따지지 않는다. GitHub Pages는 `https://2dion.github.io` 전체가 한 출처라, 같은 계정의 다른 Pages 프로젝트와 공간을 함께 쓴다.
- **용량과 속도**: 출처당 약 5MiB, 넘으면 `QuotaExceededError`. 쓰기 횟수 제한은 없다. 다만 **동기 API**라 읽고 쓰는 동안 화면이 멈추므로 큰 데이터를 자주 쓰면 버벅인다. 문자열만 저장된다.
- **시스템 설정**(OS 다크 모드)은 저장소가 아니라 `prefers-color-scheme` 미디어 쿼리로 브라우저가 매번 OS에 묻는 값이다. 흔한 설계의 우선순위는 사용자 선택(localStorage) > 시스템 설정 > 기본값이다.

**이 사이트에서는** 미션 명세대로 키 `theme`에 `'light'`/`'dark'`를 저장하고, 기록이 없으면 `'light'`로 시작한다. 시스템 설정은 따르지 않는다. 같은 출처의 다른 프로젝트와 겹치지 않게 하려면 키를 `portfolio-theme`처럼 구체적으로 지으면 된다.

출처: [MDN Web Storage API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API) · [MDN Storage quotas and eviction criteria](https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria) · [MDN prefers-color-scheme](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-color-scheme)
</details>

### 인터랙션

<details>
<summary><b>Q8. querySelector의 query, addEventListener의 "이벤트를 듣는다"는 무슨 뜻인가?</b></summary>

- **query**는 SQL의 Q와 같은 "질의(물어보기)"다. CSS 선택자를 조건으로 문서에 "이 조건에 맞는 요소 있어?"라고 묻는다. `querySelector`는 첫 요소(없으면 `null`), `querySelectorAll`은 전부를 돌려준다.
- **listener**는 "미리 등록해 두고 기다리는 함수"다. 라디오를 켜 두고 방송을 기다리는 것과 같다. 내가 함수를 부르는 게 아니라 **이벤트가 나면 브라우저가 불러 준다**(콜백).

```js
button.addEventListener('click', handleClick);
//      ↑ 이 요소에서  ↑ 이 이벤트가 나면  ↑ 이 함수를 호출
```

`onclick` 속성은 함수를 하나만 달 수 있지만 `addEventListener`는 여러 개를 달고 `once` 같은 옵션도 줄 수 있다. 미션이 이것을 요구하는 이유다.

**이 사이트에서는** `main.js` 맨 위에서 `querySelector`로 요소를 찾아 두고, 각 절에서 `addEventListener`로 함수를 등록만 해 둔다.

출처: [MDN Document.querySelector()](https://developer.mozilla.org/en-US/docs/Web/API/Document/querySelector) · [MDN EventTarget.addEventListener()](https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener)
</details>

<details>
<summary><b>Q9. 스크롤 애니메이션도 종류가 많지 않나? 이건 UI/UX의 영역인가?</b></summary>

**무엇을 언제 움직일지는 UI/UX의 결정이고, 구현은 프론트엔드의 몫**이다.

| 종류 | 설명 | 구현 |
| --- | --- | --- |
| 스크롤 트리거 | 요소가 화면에 들어오면 한 번 재생 | Intersection Observer + CSS transition |
| 스크롤 연동 | 스크롤 위치에 비례해 진행 (진행 막대, 패럴랙스) | CSS `animation-timeline: scroll()` |
| 부드러운 스크롤 | 앵커 이동을 애니메이션으로 | `scrollIntoView({ behavior: 'smooth' })`, `scroll-behavior` |
| 고정·스냅 | 헤더 고정, 섹션 단위로 멈춤 | `position: sticky`, `scroll-snap-type` |

`threshold: 0.2`는 **요소가 20% 보이면 콜백을 실행**하라는 뜻이다. UX에서는 멀미를 느끼는 사용자를 위해 OS의 "동작 줄이기" 설정(`prefers-reduced-motion`)을 감지해 애니메이션을 끄는 것이 권장된다(WCAG 2.3.3).

**이 사이트에서는** 트리거(섹션 페이드인), 부드러운 스크롤(메뉴 클릭), 고정(sticky 헤더) 세 가지를 쓴다. 움직임은 위치 이동 없이 투명도만 바꾸는 페이드로 줄였다.

출처: [MDN Intersection Observer API](https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API) · [MDN CSS scroll-driven animations](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_scroll-driven_animations) · [W3C Understanding SC 2.3.3](https://www.w3.org/WAI/WCAG21/Understanding/animation-from-interactions.html)
</details>

<details>
<summary><b>Q10. 폼 유효성 검사는 프론트와 백엔드 모두 해야 한다는데, 유의할 점과 서로 어긋날 때는? 그리고 폼은 왜 제출하면 새로고침되나?</b></summary>

**프론트 검증은 사용자 편의, 백엔드 검증은 보안과 데이터 정합성**을 위한 것이다. 개발자 도구나 `curl`로 요청을 직접 보내면 프론트 검증은 건너뛸 수 있어서(MDN: 클라이언트 측 검증은 서버 측 검증을 대체할 수 없다) **최종 판단은 항상 서버**다.

- 규칙은 한 곳에서 관리한다. 정규식을 양쪽에 복사하면 언젠가 어긋난다.
- 같은 "이메일"도 기준이 다르다. HTML의 `type="email"` 규칙은 RFC 5322를 일부러 따르지 않는다.
- 어긋나면 서버가 **400 또는 422 응답에 필드별 에러**를 담아 보내고, 프론트가 해당 칸 옆에 보여 준다. "이미 가입된 이메일"처럼 서버만 아는 검증도 있어서 어긋나는 것은 정상적인 일이다.

**새로고침되는 이유**: `<form>`의 기본 동작은 입력값을 `action` 주소로 보내고 서버가 돌려준 새 페이지를 여는 것이다. JS가 없던 시절부터 있던, 필요한 동작이다. `action`이 없으면 지금 주소로 다시 보내므로 새로고침처럼 보인다. JS로 직접 처리할 때는 `event.preventDefault()`로 이 기본 동작을 막는다.

**이 사이트에서는** 백엔드가 없어 프론트 검증만 한다. `main.js` 8절에서 `submit` 이벤트의 기본 동작을 막고 필수값·이메일 형식을 확인한 뒤 안내 문구만 보여 준다.

출처: [MDN Client-side form validation](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Form_validation) · [OWASP Input Validation Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html) · [MDN Event.preventDefault()](https://developer.mozilla.org/en-US/docs/Web/API/Event/preventDefault)
</details>

### 데이터 불러오기와 상태

<details>
<summary><b>Q11. 화살표 함수, 구조 분해 할당, map/filter, fetch, async/await는 각각 무엇이고 Promise는 무엇인가?</b></summary>

이 문법들은 **데이터를 가져와(fetch, async/await) 필요한 것만 고르고(filter) 바꿔서(map) 화면에 붙이는** 한 흐름으로 이어진다.

| 문법 | 한 줄 요약 | 예 |
| --- | --- | --- |
| 화살표 함수 | 함수를 짧게 쓰는 문법 | `const double = (n) => n * 2;` |
| 구조 분해 할당 | 객체·배열에서 필요한 값만 꺼내 변수로 | `const { name, language } = repo;` |
| `map` | 각 요소를 바꾼 새 배열 (개수 유지) | `repos.map(createProjectCard)` |
| `filter` | 조건에 맞는 요소만 남긴 새 배열 (개수 줄어듦) | `messages.filter((m) => m !== '')` |
| `fetch` | 네트워크 요청을 보내고 Promise를 돌려줌 | `fetch(url)` |
| `async`/`await` | Promise가 끝날 때까지 기다리는 코드를 위에서 아래로 읽히게 씀 | `const res = await fetch(url);` |

**Promise**는 "지금은 없지만 나중에 생길 값"을 담는 객체다. 카페의 진동벨과 같다. 주문하면 커피 대신 벨을 먼저 받고(pending), 벨이 울리면 커피를 받거나(fulfilled) 품절 안내를 듣는다(rejected). 한 번 결과가 나면 다시 바뀌지 않는다.

- `await`는 그 함수만 멈추고, 브라우저는 그동안 스크롤·클릭 처리를 계속한다.
- `fetch`는 **네트워크가 끊겼을 때만 rejected**다. 403·404도 응답은 온 것이라 fulfilled이므로 `res.ok`를 직접 확인해야 한다.

**이 사이트에서는** `main.js` 7절이 이 흐름 그대로다. `loadRepos`가 `await fetch` → `response.ok` 확인 → `await response.json()`으로 데이터를 받고, `renderProjects`가 `map`(저장소 → 카드 HTML)으로 바꿔 화면에 붙인다. `filter`는 문의 폼(8절)에서 에러 문구가 있는 칸만 골라 세는 데 쓴다. 카드를 만드는 `createProjectCard`는 구조 분해로 `({ name, description, language, ... })`를 받는 화살표 함수다.

출처: [MDN Arrow functions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Arrow_functions) · [MDN Destructuring](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Destructuring) · [MDN Using the Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch) · [MDN Promise](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise)
</details>

<details>
<summary><b>Q12. 예전 다른 GitHub 계정의 저장소나 fork한 저장소도 띄울 수 있나? fork는 무슨 뜻인가?</b></summary>

둘 다 띄울 수 있다. 단, **공개 저장소만** 나온다.

- **fork**: 원본(upstream) 저장소를 내 계정 아래로 통째로 복제하고, 원본과의 연결 관계를 기억하는 새 저장소다(GitHub Docs). 원래는 남의 프로젝트를 고쳐 PR을 보내려고 쓰는 기능이다.
- **fork한 저장소**: 지금 계정의 `/users/{아이디}/repos`에 `"fork": true`로 함께 나온다.
- **다른 계정의 저장소**: `/users/{다른아이디}/repos`를 한 번 더 불러 두 배열을 합친다(`Promise.all`). 요청이 두 배라 시간당 60회 한도에 더 빨리 닿는다.
- **transfer(소유권 이전)**: 저장소를 지금 계정으로 옮기면 스타·이슈·커밋 기록이 그대로 오고 예전 URL은 자동으로 넘어간다. "내 저장소"로 보여 주는 게 목적이면 fork보다 깔끔하다.

**이 사이트에서는** `2dion` 계정만 부르고, fork도 구분하지 않고 함께 보여 준다(수행자의 선택).

출처: [GitHub Docs: About forks](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/working-with-forks/about-forks) · [GitHub Docs: Transferring a repository](https://docs.github.com/en/repositories/creating-and-managing-repositories/transferring-a-repository)
</details>

<details>
<summary><b>Q13. React에서 말하는 상태와 여기서 말하는 상태는 같은 뜻인가?</b></summary>

**개념은 같고, 화면에 반영하는 방식이 다르다.** 상태는 **시간이 지나면서 바뀌고, 지금 화면을 어떻게 보여 줄지 정하는 값**이다(React 문서: State, a component's memory). 바뀌지 않는 값(API 주소)이나 계산 중에 잠깐 쓰는 값(반복문의 `i`)은 변수이지만 상태가 아니다. 부를 때는 "UI 상태" 또는 "애플리케이션 상태"라고 한다.

|  | 이 사이트 (바닐라 JS) | React |
| --- | --- | --- |
| 상태 보관 | 내가 만든 변수 `let theme = 'light'` | `useState` |
| 상태가 바뀌면 | 내가 render 함수로 DOM을 직접 고침 (명령형) | React가 알아서 다시 그림 (선언형) |
| 실수 가능성 | 상태만 바꾸고 render를 깜빡하면 화면과 어긋남 | 상태만 바꾸면 화면은 항상 상태와 일치 |

엘리베이터로 보면 "지금 몇 층인가", "문이 열려 있는가"는 상태이고, 층 표시판은 상태를 보여 주는 화면이며, 건물 주소는 바뀌지 않으니 상태가 아니다.

**이 사이트에서는** 상태 5개(`theme`, `isMenuOpen`, `selectedSkill`, `repoStatus`, `formErrors`)를 두고, 이벤트 함수는 상태만 바꾸고 render 함수만 DOM을 고치게 해서 React의 사고방식을 바닐라 JS로 연습했다.

출처: [react.dev State: A Component's Memory](https://react.dev/learn/state-a-components-memory) · [react.dev Reacting to Input with State](https://react.dev/learn/reacting-to-input-with-state)
</details>

## 3. 기능 요구 사항 대응표

| 요구 사항 | 구현 | 위치 |
| --- | --- | --- |
| 시맨틱 태그 | header, nav, main, section 5개, article(카드), footer | `index.html` |
| 앵커 메뉴, label for-id | 메뉴 4개 → 섹션 id, 폼 3칸 label-id 짝 | `index.html` |
| CSS 변수, 다크 모드 변수 | `:root` 색·글꼴·간격, `[data-theme="dark"]` 별도 정의 | `style.css` 1절 |
| Flexbox / Grid | 헤더 Flexbox(로고 왼쪽, 메뉴 오른쪽), 카드 Grid `repeat(auto-fit, minmax(260px, 1fr))` | `style.css` 4절 |
| 섹션 높이 | 섹션마다 최소 한 화면 높이 `calc(100vh - 헤더 높이)`, 내용은 세로 가운데 | `style.css` 3절 |
| 모바일 퍼스트, 768px·1024px | 기본 규칙은 휴대폰, `min-width` 768px·1024px에서 덧씌움. 767px 이하는 햄버거 메뉴 | `style.css` 5절 |
| hover·transition·box-shadow | 버튼·카드·기술 버튼 hover(움직임 없이 색만 바뀜), 카드·버튼의 번지지 않는 단색 그림자 `6px 6px 0` | `style.css` |
| defer, const/let, addEventListener | `var`·`onclick`·인라인 style 없음 | 전체 |
| 햄버거 메뉴 | `classList.toggle('active', ...)`로 열고 닫기, 메뉴 누르면 닫힘 | `main.js` 2절 |
| 부드러운 스크롤 | `#` 링크 click → `preventDefault` → `scrollIntoView({ behavior: 'smooth' })` | `main.js` 3절 |
| 헤더 변경, 맨 위로 버튼 | scroll 이벤트, 60px·300px 기준 | `main.js` 4절 |
| 다크 모드 유지 | `localStorage`에 `theme` 저장, 열 때 복원 | `main.js` 1절 |
| 스크롤 애니메이션 | Intersection Observer, `threshold: 0.2` | `main.js` 5절 |
| 템플릿 리터럴, 구조분해, 화살표 함수 | 카드 HTML 생성, `({ name, description, ... }) =>` | `main.js` 7절 |
| map / filter / forEach | 저장소 → 카드(map), 폼의 잘못된 칸 고르기(filter), 기술 버튼 이벤트 연결(forEach) | `main.js` 6·7·8절 |
| fetch + async/await, try/catch | `response.ok` 확인 후 실패면 에러로 처리 | `main.js` 7절 |
| 로딩·성공·에러·빈 상태 | 스피너 "로딩 중...", 카드 목록, "프로젝트를 불러올 수 없습니다." + 다시 시도, "표시할 프로젝트가 없습니다." | `main.js` 7절 |
| 403(요청 한도) 처리 | 에러 화면에 "시간당 60회 한도 초과" 안내를 덧붙임 | `main.js` 7절 |
| 폼 검증 | 필수값, 이메일 형식, 칸 아래 에러 문구, `preventDefault` 후 성공 문구 | `main.js` 8절 |
| 카드 높이 맞춤 (추가) | 제목은 다 보이고, 설명은 두 줄까지 보이고 넘치면 말줄임표(…). 카드 높이를 모두 같게 하고 언어·별과 "저장소 보기"를 카드 아래쪽에 붙임 | `style.css` 4절 |
| 기술 정의 보기 (추가) | Skills의 기술 버튼을 누르면 아래 칸에 정의와 출처가 나오고, 다시 누르면 접힘 | `main.js` 6절 |

## 4. 이벤트 → 상태 → 렌더링

**화면을 바꾸는 기능은 모두 같은 모양이다.** 이벤트가 생기면 상태 변수만 바꾸고, render 함수가 그 상태를 보고 화면을 그린다. 미션은 3개 이상을 요구하며 여기서는 5개다. 상태의 뜻과 React와의 차이는 2절 Q13에 정리했다.

| 이벤트 | 상태 | 렌더링 |
| --- | --- | --- |
| 🌙 버튼 click | `theme` (`'light'` / `'dark'`) | `renderTheme`: html의 `data-theme`, 버튼 아이콘 |
| ☰ 버튼 click, 메뉴 링크 click | `isMenuOpen` | `renderMenu`: 메뉴·햄버거의 `active` 클래스 |
| 기술 버튼 click | `selectedSkill` (기술 키 또는 `null`) | `renderSkill`: 버튼 `active`, 정의 칸 |
| 페이지 열림, 다시 시도 click | `repoStatus` (`loading` / `success` / `error` / `empty`) | `renderRepoStatus`: 안내 영역, 카드 |
| 폼 submit, input | `formErrors`, `isFormSent` | `renderFormErrors`: 에러 문구, 빨간 테두리, 성공 문구 |

`localStorage`는 상태 자체가 아니라, 새로 고침 뒤에도 상태를 되살리려고 적어 두는 기록이다.

## 5. 기준값

미션이 제시한 기본값을 그대로 썼다. 바꾼 값은 없다.

| 항목 | 값 | 코드 |
| --- | --- | --- |
| 맨 위로 버튼 표시 | 300px 이상 스크롤 | `SCROLL_TOP_SHOW_Y = 300` |
| 헤더 배경 변경 | 60px 이상 스크롤 | `HEADER_CHANGE_Y = 60` |
| 스크롤 애니메이션 | 요소의 20%가 보일 때 | `threshold: 0.2` |

## 6. 과제 목표 정리

사전 질문(2절)에서 정리한 개념을 이 사이트의 코드에 맞춰 다시 한 줄로 줄였다.

| 목표 | 정리 |
| --- | --- |
| 시맨틱 태그를 쓰는 이유와 구조 설계 기준 | `div`만 쓰면 화면은 같아도 브라우저·스크린 리더·검색 엔진이 영역의 뜻을 잃는다. 기준: 공통 위·아래는 header/footer, 핵심 내용은 main 하나, 메뉴로 이동하는 큰 덩어리는 제목 있는 section, 떼어 내도 뜻이 통하는 카드는 article |
| Flexbox와 Grid의 차이와 선택 기준 | Flexbox는 1차원(한 방향으로 늘어놓기)이라 길이가 제각각인 메뉴에, Grid는 2차원(행과 열을 함께)이라 틀을 먼저 정하고 채우는 카드 목록에 썼다 |
| querySelector → addEventListener 흐름 | 페이지가 열릴 때 `querySelector`로 요소를 찾아 두고 `addEventListener`로 함수를 등록만 해 둔다. 이벤트가 일어나면 그때 함수가 실행되어 `textContent`, `classList`로 화면을 바꾼다 |
| 화살표 함수, 구조분해, map/filter | map은 항목을 바꾼 새 배열(저장소 → 카드), filter는 조건에 맞는 항목만 남긴 새 배열(에러가 있는 칸)을 만들고 원본은 그대로 둔다. 구조분해는 `repo.`을 반복하지 않고 필요한 값만 꺼낸다 |
| fetch + async/await, 상태 UI | fetch로 요청하고 await로 응답을 기다린다. 403처럼 실패 응답에도 fetch는 에러를 내지 않으므로 `response.ok`를 확인한다. 화면은 `repoStatus` 하나를 보고 네 상태 중 하나로 그린다 |
| 이벤트 → 상태 → DOM 업데이트 | 이벤트 함수는 상태만 바꾸고 render 함수가 상태를 보고 그린다. 상태 하나만 보면 화면이 어떤 모습일지 알 수 있다 (4절 표) |

## 7. 작업 방식

- 기능 요구 사항 순서대로 단계마다 커밋했다: 기본 구성·HTML → CSS 레이아웃·반응형 → DOM·이벤트(폼) → 인터랙션 → 배열 메서드 → GitHub API → 상태 패턴 정리 → 배포.
- 코드는 AI 코딩 도구(Claude)가 작성했다. 수행자는 시작 전에 궁금한 점을 질문으로 정리해 답을 찾았고(2절), 단계마다 변경 이유를 듣고, 개발자 도구로 확인하고, 코드 한 줄을 바꿨을 때의 결과를 예측한 뒤, 과제 목표를 자기 말로 정리했다(6절).
- GitHub API 실제 응답은 수행자 Mac의 브라우저에서 확인했다. 로딩·에러·빈 상태·403은 응답을 흉내 낸 테스트로도 확인했다.
- 폼은 실제로 전송하지 않는다(보너스 항목인 Formspree·EmailJS 미적용). 검증을 통과하면 안내 문구만 보여 준다.
- About에는 프로필 이미지를 넣지 않았다. 수행자의 선택이다.
