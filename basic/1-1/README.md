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

미션을 시작하기 전에 적어 둔 질문과, 되도록 공식 문서를 근거로 정리한 답이다. 질문을 누르면 펼쳐진다. 비유 그림은 자동으로 반복 재생된다(OS의 "동작 줄이기" 설정이 켜져 있으면 멈춘 채로 보인다). 각 답 끝의 **이 사이트에서는**이 실제 코드와 이어지는 부분이다.

<details>
<summary><b>Q1. 웹 동작 흐름: 이벤트, DOM, 렌더링</b></summary>

> **질문**
>
> - 웹 동작 이라는 것이 사용자 이벤트 → dom 조작 → 화면 변화가 전부인가?
>   - 사용자 이벤트, dom이 구체적으로 무언인가?
>     - 사용자 이벤트는 사람들이 클릭하고, 입력하는 것들을 의미하는 건가?
>     - dom은 html 문서 구조 정도로 알고 있는데, 트리 구조

"사용자 이벤트 → DOM 조작 → 화면 변화"는 웹 동작 전체가 아니라 **상호작용 부분만** 떼어 말한 것이다. 브라우저는 그 앞뒤로 문서 불러오기, 그리기, 네트워크 요청 등을 함께 처리한다.

| 단계 | 흐름 |
| --- | --- |
| 불러오기 | HTML 받기 → 파싱 → DOM 생성 / CSS 파싱 → CSSOM 생성 |
| 그리기 | 스타일 계산 → 레이아웃(위치·크기) → 페인트 → 화면 합성 |
| 상호작용 | 이벤트 → JS 실행(상태 변경) → DOM 수정 → 브라우저가 다시 그리기 |
| 그 밖 | 네트워크 요청(fetch), 타이머, 저장소, 워커 등 |

DOM을 고친 순간 화면이 바뀌는 것은 아니다. JS가 DOM을 바꿔두면 브라우저가 다음 프레임에서 레이아웃과 페인트를 다시 해 화면에 반영한다.

#### 이벤트

MDN 정의: _"이벤트는 프로그래밍하는 시스템에서 일어나는 일로, 시스템이 그 사실을 알려주어 코드가 반응할 수 있게 하는 것."_ 사용자 이벤트는 이벤트의 일부다.

| 이벤트 종류 | 예 |
| --- | --- |
| 사용자 입력 | `click`, `input`, `submit`, `keydown`, `scroll` |
| 문서 생명주기 | `DOMContentLoaded`, `load` |
| 환경 변화 | `resize`, `online`/`offline`, 다크 모드 설정 변경(`change`) |
| 미디어·기타 | 영상 `ended`, 다른 탭의 localStorage 변경(`storage`) |

#### DOM

DOM은 <b>Document Object Model(문서 객체 모델)</b>의 약자로, 브라우저가 웹 문서를 JS 객체의 트리로 본뜬 것이다.

- **문서**: 불러온 웹 페이지 전체. JS에서 그 뿌리는 `document`다.
- **객체**: 요소·텍스트·속성 하나하나가 JS 객체라서 `el.textContent`로 읽고 `el.appendChild()`로 바꿀 수 있다.
- **모델**: 원본 파일이 아니라, 부모·자식으로 이어진 노드 트리로 본뜬 표현이다.

MDN은 DOM을 "프로그램이 문서의 구조, 스타일, 내용을 바꿀 수 있게 하는 인터페이스"로, WHATWG 명세는 이벤트·작업 중단까지 묶어 "노드 트리를 위한 플랫폼 중립적 모델"로 정의한다. 보는 범위만 다를 뿐 핵심은 노드 트리다.

"HTML 문서의 트리 구조"라는 이해에 두 가지를 더하면 정확하다.

- **HTML 파일 자체가 아니라, 브라우저가 HTML을 읽어 메모리에 만든 객체 트리**다. 그래서 "페이지 소스 보기"(원본 HTML)와 개발자 도구 Elements 패널(현재 DOM)이 다를 수 있다. 브라우저가 잘못된 태그를 고치고, JS가 내용을 바꾸기 때문이다.
- **JS가 그 트리를 읽고 바꿀 수 있게 해주는 API**이기도 하다. 이름에 Model과 Interface 성격이 함께 있는 이유다.

```
document
└── html
    ├── head ── title ── "포트폴리오"
    └── body
        ├── header ── nav ── a, a, a
        └── main
            ├── section#about
            └── section#projects ── article.card ...
```

**이 사이트에서는** Projects 카드가 원본 HTML에는 없다. `fetch`로 받은 데이터를 JS가 DOM에 붙이기 때문에, 소스 보기에는 빈 `div.project-grid`만 보이고 Elements 패널에는 카드가 보인다.

출처: MDN [Introduction to the DOM](https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model/Introduction) · MDN [Introduction to events](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Events) · [WHATWG DOM Standard](https://dom.spec.whatwg.org/)

</details>

<details>
<summary><b>Q2. API</b></summary>

> **질문**
>
> - 깃허브는 알겠는데 깃허브 api로는 무슨 기능을 제공하는가?
>   - 내가 api에 대해서 정확히 정의할 수 있지는 않는 것 같다. 웹에서 쓰는 api가 있고 일반적으로 프로그램에서 쓰는 api 가 있다는 것을 알고 있다.

API는 **프로그램끼리 쓰는 약속된 창구**다. <br>MDN 용어집 정의: _"API는 소프트웨어 안에 있는 기능과 규칙의 모음으로, 사람이 쓰는 UI가 아니라 다른 소프트웨어가 그 프로그램과 상호작용할 수 있게 해준다."_

브라우저 API와 서버 API의 차이는 **창구가 어디에 있고 어떻게 부르느냐**다.

|  | 프로그램 안의 API (라이브러리·OS·브라우저 API) | 네트워크 너머의 API (웹 서버 API) |
| --- | --- | --- |
| 위치 | 같은 프로그램 안 (이 미션에서는 내 브라우저) | 네트워크 너머의 서버 |
| 부르는 법 | 함수·객체 호출: `document.querySelector()`, `localStorage.setItem()` | HTTP 요청: `GET https://api.github.com/...` (방식: REST, GraphQL, gRPC 등) |
| 결과 | 바로 반환 | 응답이 JSON 등으로 돌아옴 (시간이 걸리고 실패할 수 있음) |
| 이 미션에서 | DOM, Fetch, Web Storage, Intersection Observer | GitHub REST API |

`fetch`는 브라우저 API이고, 그걸로 GitHub의 서버 API를 부른다. 이 미션에서 두 종류가 한 줄에서 만난다.

**이 사이트에서는** 두 종류가 한 줄에서 만난다. `fetch`는 브라우저 API이고, 그것으로 GitHub의 서버 API(`/users/2dion/repos`)를 부른다(`main.js` 7절).

</details>

<details>
<summary><b>Q3. 반응형과 적응형</b></summary>

> **질문**
>
> - 왜이렇게 반응형과 적응형이 헷갈릴까. 영어인데 억지로 한국어로 변환해서 그런가?

둘이 헷갈리는 건 번역 탓도 있지만, **업계에서도 섞어 쓰기** 때문이다. 흔히 쓰는 뜻은 "하나의 유동적인 레이아웃"(반응형)과 "몇 개의 고정 레이아웃 중 선택"(적응형)이다.

|  | Responsive (반응형) | Adaptive (적응형) |
| --- | --- | --- |
| 출처 | Ethan Marcotte, 2010, A List Apart 「Responsive Web Design」 | Aaron Gustafson, 『Adaptive Web Design』(2011). 원래는 점진적 향상(progressive enhancement)이라는 더 넓은 뜻 |
| 지금 흔히 쓰는 뜻 | 하나의 유동적인 레이아웃이 화면 폭에 따라 연속적으로 늘고 줄어듦 | 몇 개의 고정 레이아웃을 준비해 두고 기기나 폭에 맞는 것을 골라 보여줌 |
| 비유 | 물: 그릇 모양대로 채워짐 | 옷 사이즈: S, M, L 중 하나 |
| 기술 | `%`, `fr`, `minmax()`, `clamp()`, 미디어 쿼리 | 브레이크포인트별 고정 폭, 또는 서버가 기기를 판별해 다른 페이지 제공 |


<p align="center"><img src="images/qa/responsive.svg" alt="반응형은 물처럼 폭만큼 차고, 적응형은 S·M·L 중 맞는 사이즈를 고른다" width="760"></p>

실무에서는 둘을 섞는다. 이 미션도 Grid의 `auto-fit`·`minmax`(유동적)와 768px·1024px 브레이크포인트(구간 전환)를 함께 쓴다. 명세서의 "반응형"은 MDN의 Responsive design을 가리킨다.

**이 사이트에서는** 둘을 섞는다. 카드 grid의 `auto-fit`·`minmax`는 유동적(반응형)이고, 768px·1024px 브레이크포인트에서 레이아웃이 바뀌는 것은 구간 전환이다.

출처: [A List Apart: Responsive Web Design](https://alistapart.com/article/responsive-web-design/) · MDN [Responsive design](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Responsive_Design)

</details>

<details>
<summary><b>Q4. 다크 모드: 동작 원리와 개발 부담</b></summary>

> **질문**
>
> - 다크 모드 구현하라고 명령만 내렸지, 어떤식으로 처리되는 걸까? css에서 토글 스위치처럼 구현되는 걸까? 그런데 다크모드를 구현하게 되면 프론트엔드 개발 소요가 커질 것 같은데, 이건 어떻게 해결할까?

다크 모드는 **`<html>`의 속성 하나를 바꾸면 CSS 변수 값이 통째로 바뀌는 구조**다. 토글 스위치는 그 속성을 바꾸는 버튼(UI)일 뿐이다.


<p align="center"><img src="images/qa/darkflow.svg" alt="다크 모드 전환 흐름: 버튼 클릭 → html 속성 변경 → CSS 규칙 적용 → 변수 교체 → 다시 그리기" width="760"></p>

```css
:root {                       /* 기본(라이트) */
  --color-bg: #ffffff;
  --color-text: #1a1a1a;
  color-scheme: light;
}

/* [data-theme="dark"]는 선택자: <html>에 이 속성이 붙어 있을 때만 아래 규칙이 적용됨 */
[data-theme="dark"] {         /* 다크일 때 값만 교체 */
  /* ① 내 변수: 내가 CSS로 칠한 배경·글자 색이 바뀜 */
  --color-bg: #121212;
  --color-text: #e8e8e8;
  /* ② color-scheme: 브라우저가 직접 그리는 스크롤바·폼 컨트롤이 바뀜 (변수와 무관) */
  color-scheme: dark;     /* 빠지면 변수 색만 바뀌고 스크롤바·입력칸은 밝은 채로 남음 */
}

body { 
  background: var(--color-bg);
  color: var(--color-text); 
  }
```

#### 시스템 설정(prefers-color-scheme)

**OS 설정 → 브라우저 → `prefers-color-scheme` 미디어 쿼리**로 전달된다. 저장소는 쓰지 않는다. 브라우저가 매번 OS에 물어보는 값이다.

```css
@media (prefers-color-scheme: dark) { ... }       /* CSS에서 */
```

```js
const mq = window.matchMedia('(prefers-color-scheme: dark)');   // JS에서
mq.matches;                                       // true / false
mq.addEventListener('change', (e) => ...);        // OS 설정이 바뀌는 순간 알림
```

일반적인 설계: 사용자가 직접 고른 값만 localStorage에 저장하고, 없으면 시스템 설정을 따른다. 우선순위는 **사용자 선택 > 시스템 설정 > 기본값**이다.

#### 개발 부담 줄이기

부담의 정체는 "색을 쓰는 곳마다 다크 버전을 따로 지정하는 것"이다. <br>해결책은 **색을 직접 쓰지 않고 의미 있는 이름(디자인 토큰)으로만 쓰는 것**이다.

- 나쁜 예: `.card { background: #fff; }` → 카드마다 다크용 규칙을 하나씩 더 만들어야 한다.
- 좋은 예: `.card { background: var(--color-surface); }` → `:root`의 변수 정의 한 곳만 바꾸면 끝난다.

```css
/* 나쁜 예: 규칙마다 색을 직접 쓰면, 다크용 규칙도 그만큼 늘어난다 */
.card   { background: #fff; }   /* ─▶ */  [data-theme="dark"] .card   { background: #121212; }
.header { background: #fff; }   /* ─▶ */  [data-theme="dark"] .header { background: #121212; }
.modal  { background: #fff; }   /* ─▶ */  [data-theme="dark"] .modal  { background: #121212; }
/* → 색을 쓰는 곳 N개 = 다크용 규칙 N개 */

/* 좋은 예: 색은 변수 한 곳에서만 정하고, 규칙은 이름만 가리킨다 */
:root               { --color-surface: #fff; }
[data-theme="dark"] { --color-surface: #121212; }   /* ← 바꾸는 곳은 여기 하나 */
/*      │
        ├──▶ */ .card   { background: var(--color-surface); }
/*      ├──▶ */ .header { background: var(--color-surface); }
/*      └──▶ */ .modal  { background: var(--color-surface); }
/* → 색을 쓰는 곳이 몇 개든 다크용 규칙은 변수 세트 하나 */
```


<p align="center"><img src="images/qa/tokens.svg" alt="색을 직접 쓰면 다크용 규칙을 N군데 고치고, 변수로 모으면 한 곳만 고친다" width="760"></p>

처음부터 변수로만 색을 쓰면 다크 모드 추가 비용은 "변수 세트 하나"로 줄어든다. 명세서가 "CSS 변수(:root)로 색상 정의"를 요구하는 이유다. 최신 CSS의 `light-dark(#fff, #121212)`는 한 줄로 두 값을 지정한다. 이미지는 `<picture>`에 `media="(prefers-color-scheme: dark)"`로 바꾼다.

**이 사이트에서는** 색이 모두 `style.css` 1절의 `:root` 변수로만 쓰이고, `[data-theme="dark"]`에서 값만 바꾼다. `main.js` 1절의 `renderTheme`가 `<html>`에 `data-theme`를 붙였다 뗐다 한다.

출처: MDN [Using CSS custom properties](https://developer.mozilla.org/en-US/docs/Web/CSS/Using_CSS_custom_properties) · MDN [color-scheme](https://developer.mozilla.org/en-US/docs/Web/CSS/color-scheme) · MDN [light-dark()](https://developer.mozilla.org/en-US/docs/Web/CSS/color_value/light-dark)

</details>

<details>
<summary><b>Q5. 스크롤 애니메이션의 종류</b></summary>

> **질문**
>
> - 스크롤 애니메이션도 종류가 많지 않나? 이건 ui ux의 영역인가?

스크롤 애니메이션은 여러 종류가 있고, **무엇을 언제 움직일지는 UI/UX 결정, 구현은 프론트엔드의 몫**이다. 이 미션이 요구하는 것은 "스크롤 트리거" 방식이다.

| 종류 | 설명 | 구현 |
| --- | --- | --- |
| 스크롤 트리거 | 요소가 화면에 들어오면 한 번 재생 (페이드인 등) | Intersection Observer + CSS transition ← 이 미션 |
| 스크롤 연동 | 스크롤 위치에 비례해 진행 (진행 막대, 패럴랙스) | CSS Scroll-driven animations (`animation-timeline: scroll()`/`view()`) |
| 부드러운 스크롤 | 앵커 이동을 애니메이션으로 | CSS `scroll-behavior: smooth` |
| 고정·스냅 | 헤더 고정, 섹션 단위로 멈춤 | `position: sticky`, `scroll-snap-type` |


<p align="center"><img src="images/qa/scroll.svg" alt="스크롤 트리거·스크롤 연동·부드러운 스크롤·고정과 스냅이 자동 스크롤에 각각 반응하는 모습" width="760"></p>

명세서의 "threshold 0.2"는 Intersection Observer 옵션으로, **요소가 20% 보이면 콜백을 실행**하라는 뜻이다.

UX에서 챙길 점은 멀미를 느끼는 사용자다. OS의 "동작 줄이기" 설정은 `prefers-reduced-motion`으로 감지해 애니메이션을 끄는 것이 권장된다(WCAG 2.3.3).

**이 사이트에서는** 트리거(섹션 페이드인), 부드러운 스크롤(메뉴 클릭), 고정(sticky 헤더) 세 가지를 쓴다. 움직임은 위치 이동 없이 투명도만 바꾸는 페이드로 줄였다.

출처: MDN [Intersection Observer API](https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API) · MDN [CSS scroll-driven animations](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_scroll-driven_animations) · W3C [Understanding SC 2.3.3](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html)

</details>

<details>
<summary><b>Q6. 폼 유효성 검사: 프론트와 백엔드</b></summary>

> **질문**
>
> - 폼 유효성 검사할 때 프론트와 백엔드에서 모두 구현해야 하는 걸로 알고 있는데 유의해야할 점이 있을까? 서로 어긋날 때는 어떻게 처리 될까?
> - (진행 중 추가) 폼은 왜 제출하면 새로고침이 되나? 필요해서 있는 동작인가?

**프론트 검증은 사용자 편의, 백엔드 검증은 보안과 데이터 정합성**을 위한 것이다. MDN: _"클라이언트 측 검증은 서버 측 검증을 대체할 수 없다. 우회하기 쉽기 때문이다."_ 개발자 도구나 `curl`로 직접 요청을 보내면 프론트 검증은 건너뛸 수 있다.

#### 유의할 점

- **최종 판단은 항상 서버**다. 프론트를 통과해도 서버가 거부할 수 있다고 전제한다.
- **규칙은 한 곳에서 관리**한다. 정규식을 양쪽에 복사하면 반드시 어긋난다. 스키마(JSON Schema, Zod 등)를 공유하거나 서버가 규칙을 내려준다.
- **같은 "이메일"도 기준이 다르다.** HTML 명세의 `type="email"` 규칙은 RFC 5322를 일부러 따르지 않는다(willful violation)고 명시돼 있어, 서버 라이브러리와 판정이 다를 수 있다.
- **앞뒤 공백, 대소문자, 유니코드 정규화**를 어디서 할지 정한다.

#### 어긋날 때

서버가 **400 또는 422 응답에 필드별 에러**를 담아 보내고, 프론트가 그 메시지를 해당 입력칸 옆에 표시한다.

```json
{ "errors": { "email": "이미 사용 중인 이메일입니다" } }
```

"이미 가입된 이메일"처럼 서버만 알 수 있는 검증도 있어서, 어긋나는 상황은 정상적으로 생기는 일이다. 이 미션은 백엔드가 없어 프론트 검증만 한다. 보너스의 Formspree를 쓰면 Formspree 서버가 백엔드 역할을 한다.

**새로고침되는 이유**: `<form>`의 기본 동작은 입력값을 `action` 주소로 보내고 서버가 돌려준 새 페이지를 여는 것이다. JS가 없던 시절부터 있던, 필요한 동작이다. `action`이 없으면 지금 주소로 다시 보내므로 새로고침처럼 보인다. JS로 직접 처리할 때는 `event.preventDefault()`로 이 기본 동작을 막는다.

**이 사이트에서는** 백엔드가 없어 프론트 검증만 한다. `main.js` 8절에서 `submit` 이벤트의 기본 동작을 막고 필수값·이메일 형식을 확인한 뒤 안내 문구만 보여 준다.

출처: MDN [Client-side form validation](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Form_validation) · OWASP [Input Validation Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html) · HTML Standard [valid email address](https://html.spec.whatwg.org/multipage/input.html#valid-e-mail-address) · [MDN Event.preventDefault()](https://developer.mozilla.org/en-US/docs/Web/API/Event/preventDefault)

</details>

<details>
<summary><b>Q7. fork, 그리고 다른 계정의 저장소</b></summary>

> **질문**
>
> - 혹시 내가 예전에 다른 깃허브 계정으로 한 저장소도 불러올 수 있을까? 혹시 몰라서 방금 fork 했는데 이것도 띄울 수 있나?
>   - fork의 뜻은?

예전 계정의 저장소와 fork한 저장소 모두 화면에 띄울 수 있다. 단, **공개 저장소만** 나온다.

#### fork

GitHub Docs 정의: _"fork는 원본(upstream) 저장소와 코드 및 공개 설정을 공유하는 새 저장소다."_ 원본을 내 계정 아래로 통째로 복제하고, 원본과의 연결 관계를 기억하는 것이다. 원래는 남의 프로젝트를 고쳐 PR을 보내려고 쓰는 기능이다.

#### 띄우는 방법

- **fork한 저장소**: 지금 계정의 `/users/{현재아이디}/repos`에 `"fork": true`로 함께 나온다. 스타 수는 0부터 시작하고, 원본의 스타나 이슈는 따라오지 않는다.
- **예전 계정의 저장소 그대로**: `/users/{예전아이디}/repos`를 한 번 더 호출해 두 배열을 합친다. 호출이 2배가 되니 레이트 리밋(시간당 60회)에 더 빨리 걸린다.
- **transfer(이전)**: 예전 계정 저장소를 지금 계정으로 소유권 이전하면 스타, 이슈, 커밋 기록이 그대로 옮겨지고 예전 URL은 자동 리다이렉트된다. "내 저장소"로 보여주는 게 목적이면 fork보다 이쪽이 깔끔하다.

```js
const [a, b] = await Promise.all([fetchRepos('현재아이디'), fetchRepos('예전아이디')]);
const repos = [...a, ...b];
```

**이 사이트에서는** `2dion` 계정만 부르고, fork도 구분하지 않고 함께 보여 준다(수행자의 선택).

출처: GitHub Docs [About forks](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/working-with-forks/about-forks) · GitHub Docs [Transferring a repository](https://docs.github.com/en/repositories/creating-and-managing-repositories/transferring-a-repository)

</details>

<details>
<summary><b>Q8. 다크 모드 저장: localStorage</b></summary>

> **질문**
>
> - 다크 모드는 로컬 스토리지에 저장해야 하는 이유는? 세션 스토리지도 있는데?
>   - 실제로 브라우저의 어디에 저장될까?
>   - 다크모드는 시스템 설정을 불러오는 경우도 있는데 이는 어디서 어떻게 불러오고 처리하는 걸까? 이 때도 (로컬)스토리지를 사용하는 걸까?
>   - 스토리지니까 얘도 저장공간 제한이 있나? 너무 많이 쓰거나 자주 쓰면. 어떤 제한이 발생할까? 읽기 쓰기 속도는?

다크 모드는 "내일 다시 와도 기억해야 하는 설정"이라 **localStorage**에 저장한다. sessionStorage에 저장하면 새 탭을 열 때마다 초기화된다.

|  | localStorage | sessionStorage |
| --- | --- | --- |
| 유지 기간 | 직접 지울 때까지 남음 | 탭을 닫으면 사라짐 |
| 공유 범위 | 같은 출처(origin)의 모든 탭 | 그 탭 하나만 |

#### 저장 위치

- 개발자 도구: **Application(Chrome) 또는 Storage(Firefox) 탭 → Local Storage → 사이트 주소**에서 보고 수정할 수 있다.
- 디스크: 브라우저 프로필 폴더 안에 저장된다. 예를 들어 Chrome은 `Local Storage/leveldb` 폴더에 LevelDB 형식으로 저장한다. 브라우저마다 형식이 다르고 공개 API도 아니다.
- 저장 단위는 <b>출처(프로토콜 + 도메인 + 포트)</b>다. GitHub Pages는 `https://아이디.github.io` 전체가 하나의 출처라, 같은 계정의 다른 Pages 프로젝트와 공간을 공유한다. 키 이름을 `portfolio-theme`처럼 구체적으로 짓는다.
  - **프로토콜**: 주소 맨 앞의 통신 방식. `http`와 `https`는 다른 출처다.
  - **도메인(호스트)**: 서버 이름. `example.com`과 `www.example.com`은 다른 출처다.
  - **포트**: 서버 안의 문 번호. 생략하면 https는 443, http는 80이다. `localhost:3000`과 `localhost:8080`은 다른 출처다.
  - 경로(`/a`, `/b`)는 따지지 않는다. 셋이 모두 같으면 같은 출처다.

#### 용량과 속도

- MDN 기준 **출처당 localStorage 5MiB, sessionStorage 5MiB**다. 넘으면 `setItem`이 `QuotaExceededError`를 던진다.
- 쓰기 횟수 제한은 없다.
- **동기(synchronous) API**라 읽고 쓰는 동안 메인 스레드가 멈춘다. 테마 값 같은 몇 바이트는 체감되지 않지만, 큰 JSON을 스크롤 이벤트마다 쓰면 화면이 버벅인다. 큰 데이터는 비동기인 IndexedDB를 쓴다.
- **문자열만** 저장된다. 객체는 `JSON.stringify`로 바꿔 넣는다.
- Safari는 오래 방문하지 않은 사이트의 스크립트 저장 데이터를 지울 수 있다. 값이 "없을 수도 있다"를 전제로 코드를 짠다.

**이 사이트에서는** 미션 명세대로 키 `theme`에 `'light'`/`'dark'`를 저장하고, 기록이 없으면 `'light'`로 시작한다. 시스템 설정은 따르지 않는다. 같은 출처의 다른 프로젝트와 겹치지 않게 하려면 키를 `portfolio-theme`처럼 구체적으로 지으면 된다.

출처: MDN [Web Storage API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API) · MDN [Storage quotas and eviction criteria](https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria) · MDN [prefers-color-scheme](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-color-scheme) · MDN [Window.matchMedia()](https://developer.mozilla.org/en-US/docs/Web/API/Window/matchMedia)

</details>

<details>
<summary><b>Q9. 시맨틱 태그</b></summary>

> **질문**
>
> - 시맨틱 태그가 일종의 맥락을 제공하는 걸로 하는데, 정확한 정의가 뭐지?
>   - 접근성, seo 에도 도움을 주는 걸로 알고 있는데

시맨틱 태그는 **"어떻게 보이는지"가 아니라 "이것이 무엇인지"를 말하는 태그**다. HTML 명세: _"HTML의 요소, 속성, 속성값은 이 명세에 의해 특정한 의미(semantics)를 갖도록 정의된다."_ MDN 용어집은 시맨틱을 *"코드 조각이 가진 의미"*로 정의한다. `<div>`는 의미 없는 상자이고, `<nav>`는 "이건 내비게이션"이라는 선언이다.

#### 접근성

시맨틱 태그는 **암묵적 ARIA 역할**을 가진다. 스크린리더 사용자는 이것으로 페이지 안을 이동한다.

**ARIA**(Accessible Rich Internet Applications)는 W3C가 만든 접근성 명세로, 스크린리더 같은 보조 기술에 요소가 무엇이고 어떤 상태인지 알려준다. 예를 들면 `role="navigation"`, `aria-label`, `aria-expanded`가 있다. 시맨틱 태그는 이 역할을 기본으로 가지고 있어서, `<nav>`에는 `role`을 따로 쓰지 않아도 된다.

| 태그 | 역할 (landmark) |
| --- | --- |
| `<header>` (최상위) | banner |
| `<nav>` | navigation |
| `<main>` | main |
| `<footer>` (최상위) | contentinfo |
| `<section>` (접근 가능한 이름이 있을 때) | region |

`<button>`은 키보드 포커스, Enter·Space 동작, "버튼" 안내가 기본으로 따라온다. `<div onclick>`으로 만들면 이것을 전부 직접 구현해야 한다.

#### SEO

검색엔진이 본문과 내비게이션을 구분하는 등 **구조를 이해하는 데** 도움이 된다. 다만 구글이 "시맨틱 태그를 쓰면 순위가 오른다"고 공식적으로 밝힌 적은 없다. 직접적인 순위 요소라기보다 이해를 돕는 신호로 보는 것이 정확하다.

#### 왜 써야 하는가

정리하면 시맨틱 태그는 **사람, 보조 기술, 검색엔진이 모두 같은 구조를 읽게 해주는 장치**다.

| 누구에게 | 무엇이 좋아지나 |
| --- | --- |
| 스크린리더 사용자 | 암묵적 ARIA 역할(landmark)로 머리글·내비게이션·본문 사이를 바로 이동한다. `role`을 따로 쓰지 않아도 된다. |
| 키보드 사용자 | `<button>` 같은 요소는 포커스, Enter·Space 동작이 기본으로 따라온다. `<div>`로 만들면 전부 직접 구현해야 한다. |
| 검색엔진 | 본문과 내비게이션을 구분하는 등 페이지 구조를 이해하기 쉬워진다. 순위를 직접 올린다는 공식 근거는 없다. |
| 코드를 읽는 개발자 | 태그 이름만 보고 "이것이 무엇인지" 알 수 있어, 의미 없는 `<div>`가 겹겹이 쌓인 코드보다 읽고 고치기 쉽다. |

즉, 보이는 모양은 CSS로 얼마든지 바꿀 수 있지만 **의미는 태그로만 전달된다**. 같은 화면이라면 의미가 맞는 태그를 고르는 것이 기본값이다.

**이 사이트에서는** 버튼처럼 동작하는 것(🌙, ☰, 기술 이름, 맨 위로)은 모두 `<button>`이고, 프로젝트 카드는 떼어 내도 뜻이 통하므로 `<article>`이다.

출처: MDN [Glossary: Semantics](https://developer.mozilla.org/en-US/docs/Glossary/Semantics) · HTML Standard [Semantics](https://html.spec.whatwg.org/multipage/dom.html#semantics-2) · W3C [ARIA in HTML](https://www.w3.org/TR/html-aria/)

</details>

<details>
<summary><b>Q10. Flexbox와 Grid</b></summary>

> **질문**
>
> - flex? flexbox? 같은건가?
>   - flex는 가로로 잇기, grid는 격자 무늬. 개인적으로는 grid를 좋아하긴 한데, flex를 필요할 때도 있긴하더라고
>     - grid가 최신 표준인데 아예 옛날 브라우저가 아닌 이상 flex를 써야 할 경우는 뭘까?

**flex와 flexbox는 같은 기술**이고, **grid와 flex는 둘 다 현재 표준**이다. grid가 flex를 대체하는 관계가 아니다.

- **Flexbox**: 요소를 한 방향(행 또는 열)으로 줄지어 놓고, 남는 공간은 늘려 채우고 모자라면 줄여 맞추는 1차원 레이아웃 방식. 명세 정식 이름은 CSS Flexible Box Layout Module.
- **Grid**: 행과 열로 칸을 나눠 배치하는 레이아웃 방식. 명세 정식 이름은 CSS Grid Layout Module.

|  | Flexbox | Grid |
| --- | --- | --- |
| 차원 | 1차원 (한 줄 방향) | 2차원 (행과 열을 동시에) |
| 크기 결정 | 콘텐츠가 먼저: 내용물 크기에 따라 배치 | 레이아웃이 먼저: 칸을 정하고 내용물을 넣음 |
| 줄바꿈 시 | 각 줄이 따로 정렬됨 | 모든 행과 열이 정렬이 맞음 |

#### flex가 더 맞는 경우

- **내비게이션**(로고 왼쪽, 메뉴 오른쪽): `justify-content: space-between` 한 줄. 명세서도 flex를 지정했다.
- **개수나 길이가 제각각인 것들**: 태그·칩 목록, 버튼 그룹. 각자 내용물 크기대로 줄지어 놓고 넘치면 줄바꿈한다.
- **한 요소만 밀어내기**: `margin-left: auto`
- **남는 공간 나눠 갖기**: 입력창은 `flex: 1`, 버튼은 고정 폭.

카드 목록처럼 행과 열을 맞춰야 하는 곳은 grid가 맞다. 명세서의 Projects 카드가 grid인 이유다. 실무에서는 "페이지 골격과 카드는 grid, 그 안의 한 줄짜리 정렬은 flex"로 섞어 쓴다.

**이 사이트에서는** 헤더·메뉴·기술 버튼 목록은 flex, 프로젝트 카드는 grid(`repeat(auto-fit, minmax(260px, 1fr))`)다.

출처: MDN [Basic concepts of flexbox](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_flexible_box_layout/Basic_concepts_of_flexbox) · MDN [Relationship of grid layout to other layout methods](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout/Relationship_of_grid_layout_with_other_layout_methods)

</details>

<details>
<summary><b>Q11. querySelector와 addEventListener</b></summary>

> **질문**
>
> - querySelector, addEventListener?
>   - 여기서 query란 뭘까?
>   - 이벤트를 듣는다?

<b>query는 "질의(물어보기)", listener는 "미리 등록해두고 기다리는 함수"</b>다.

#### query

SQL(Structured _Query_ Language)의 그 query다. CSS 선택자를 조건으로 문서에 "이 조건에 맞는 요소 있어?"라고 묻는다.

```js
document.querySelector('#projects .card');   // 조건에 맞는 첫 요소 (없으면 null)
document.querySelectorAll('nav a');          // 조건에 맞는 모든 요소 (NodeList)
```

#### 이벤트를 "듣는다"

DOM 명세의 용어가 **event listener**다. "이 요소에서 click이 일어나면 이 함수를 불러줘"라고 미리 등록해두고 기다린다. 라디오를 켜두고 방송을 기다리는 것과 비슷하다.

```js
button.addEventListener('click', handleClick);
//      ↑ 이 요소에서  ↑ 이 이벤트가 나면  ↑ 이 함수를 호출
```

내가 함수를 직접 부르는 게 아니라 **브라우저가 나중에 불러준다**(콜백). `onclick` 속성은 핸들러(이벤트가 나면 불릴 함수)를 하나만 달 수 있고, `addEventListener`는 여러 개를 달 수 있으며 `once`, `passive` 같은 옵션도 준다. 명세서가 이것을 요구하는 이유다.

**이 사이트에서는** `main.js` 맨 위에서 `querySelector`로 요소를 찾아 두고, 각 절에서 `addEventListener`로 함수를 등록만 해 둔다.

출처: MDN [Document.querySelector()](https://developer.mozilla.org/en-US/docs/Web/API/Document/querySelector) · MDN [EventTarget.addEventListener()](https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener) · DOM Standard [event listener](https://dom.spec.whatwg.org/#concept-event-listener)

</details>

<details>
<summary><b>Q12. JS 문법 요약</b></summary>

> **질문**
>
> - 화살표 함수? 구조 분해 할당?, map/filter?, fetch, async/await
>   - 자바스크립트 문법이네... 각각 예시와 시각화 자료로 표시해야겠다.

이 미션의 JS 문법은 **데이터를 가져와(fetch, async/await) 고르고(filter) 바꿔서(map) 화면에 붙이는** 한 흐름으로 이어진다.

| 문법 | 한 줄 요약 | 예 |
| --- | --- | --- |
| 화살표 함수 | 함수를 짧게 쓰는 문법. 자기만의 `this`가 없음 | `const double = (n) => n * 2;` |
| 구조 분해 할당 | 객체나 배열에서 필요한 값만 꺼내 변수로 만듦 | `const { name, stargazers_count: stars } = repo;` |
| `map` | 각 요소를 변환해 새 배열을 만듦 (개수 유지) | `repos.map((r) => r.name)` |
| `filter` | 조건에 맞는 요소만 골라 새 배열을 만듦 (개수 줄어듦) | `repos.filter((r) => !r.fork)` |
| `fetch` | 네트워크 요청을 보내고 Promise를 돌려줌 | `fetch(url)` |
| `async`/`await` | Promise가 끝날 때까지 기다리는 코드를 위에서 아래로 읽히게 씀 | 아래 참고 |

```
repos ──filter(!fork)──▶ [원본 저장소만] ──map(toCard)──▶ [카드 DOM들] ──▶ 화면
 30개                      22개                            22개
```

```js
const loadRepos = async () => {
  const res = await fetch(url);            // 응답이 올 때까지 기다림
  if (!res.ok) throw new Error(res.status); // 403/404에서도 fetch는 예외를 안 던짐!
  return await res.json();                  // 본문을 JSON으로 해석할 때까지 기다림
};
```

#### Promise

Promise는 **"지금은 없지만 나중에 생길 값"을 담는 객체**다. MDN 정의: _"Promise는 비동기 작업이 최종적으로 완료 또는 실패했는지와 그 결과 값을 나타내는 객체."_ 카페의 진동벨과 비슷하다. 주문하면 커피 대신 벨을 먼저 받고, 벨이 울리면 커피(결과)를 받거나 품절(실패) 안내를 듣는다.


<p align="center"><img src="images/qa/promise.svg" alt="Promise는 카페 진동벨: 주문(fetch) → 벨(pending) → 커피(fulfilled) 또는 품절(rejected)" width="760"></p>

| 상태 | 뜻 |
| --- | --- |
| pending (대기) | 아직 결과가 없음. `fetch(url)`를 부른 직후 |
| fulfilled (이행) | 성공해서 값이 생김. 응답이 도착함 |
| rejected (거부) | 실패해서 에러가 생김. 네트워크가 끊김 |

한 번 fulfilled나 rejected가 되면(settled) 상태는 다시 바뀌지 않는다. 결과를 꺼내는 방법은 두 가지이고, 하는 일은 같다.

```javascript
// 1) then/catch: 결과가 나오면 부를 함수를 등록
fetch(url)
  .then((res) => res.json())          // res.json()도 Promise를 돌려줌
  .then((repos) => console.log(repos.length))
  .catch((err) => console.error(err)); // 중간 어디서든 실패하면 여기로

// 2) async/await: 같은 일을 위에서 아래로 읽히게 (async 함수 안에서)
try {
  const res = await fetch(url);
  const repos = await res.json();
  console.log(repos.length);
} catch (err) {
  console.error(err);
}
```

- `await`는 Promise가 settled될 때까지 그 함수만 멈추고, 브라우저는 그동안 다른 일(스크롤, 클릭 처리)을 계속한다.
- `fetch`는 **네트워크 오류일 때만 rejected**가 된다. 403·404도 응답은 온 것이라 fulfilled이므로 `res.ok`를 직접 확인한다.
- 여러 Promise를 동시에 기다릴 때는 `Promise.all([...])`을 쓴다. Q7의 두 계정 저장소 합치기가 그 예다. 하나라도 실패하면 전체가 rejected된다.

**이 사이트에서는** `main.js` 7절이 이 흐름 그대로다. `loadRepos`가 `await fetch` → `response.ok` 확인 → `await response.json()`으로 데이터를 받고, `renderProjects`가 `map`(저장소 → 카드 HTML)으로 바꿔 화면에 붙인다. `filter`는 문의 폼(8절)에서 에러 문구가 있는 칸만 골라 세는 데 쓴다. 카드를 만드는 `createProjectCard`는 구조 분해로 `({ name, description, language, ... })`를 받는 화살표 함수다.

출처: MDN [Arrow functions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Arrow_functions) · [Destructuring](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Destructuring) · [Array.prototype.map](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map) · [Array.prototype.filter](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/filter) · [Using the Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch) · [async function](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function) · [Promise](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise)

</details>

<details>
<summary><b>Q13. 상태: React와 바닐라 JS</b></summary>

> **질문**
>
> - 리액트에서의 상태의 의미와 여기서 상태(어느 곳에서의 상태라고 말해야하지?)가 같은 의미인가?

상태는 **시간이 지나면서 바뀌고, 지금 화면을 어떻게 보여줄지 정하는 값**이다. 코드는 그대로여도 상태 값이 달라지면 화면이 달라진다. `theme`이 `'dark'`면 어두운 화면이, 저장소 목록이 `'loading'`이면 로딩 표시가 나온다. 반대로 바뀌지 않는 값(API 주소 등)이나 화면과 무관한 값은 상태가 아니다.

```javascript
let state = {
  theme: 'dark',       // 'light' | 'dark'
  repos: 'loading',    // 'loading' | 'success' | 'error'
  emailValid: false,   // 이메일 입력이 유효한가
};
```

React의 상태와 이 미션의 상태는 **개념은 같고, 화면에 반영하는 방식이 다르다.** React 문서는 상태를 "State: A Component's Memory"(컴포넌트: 버튼, 카드, 폼처럼 화면을 이루는 독립적이고 재사용 가능한 UI 조각. React에서는 화면에 보일 마크업을 돌려주는 JS 함수다), 즉 시간에 따라 바뀌고 화면에 무엇을 보여줄지 결정하는 데이터로 설명한다. 이 미션의 상태도 "테마가 다크인가", "API가 로딩·성공·실패 중 어느 것인가", "이메일 입력이 유효한가" 같은 값이다.

**마크업**: 태그로 글에 구조와 의미를 붙이는 방식(`<h1>`, `<button>` 등). React에서는 화면에 그릴 HTML 모양의 코드(JSX)를 가리킨다. 마크다운도 마크업 언어의 하나로, 태그 대신 `#` 같은 간단한 기호로 쓴다.

부를 때는 <b>"애플리케이션 상태" 또는 "UI 상태"</b>라고 한다. 바닐라 JS에서는 "JS 변수(객체)로 관리하는 상태"라고 설명한다.

|  | 이 미션 (바닐라 JS) | React |
| --- | --- | --- |
| 상태 보관 | 내가 만든 변수: `let state = { theme: 'light' }` | `useState` |
| 상태가 바뀌면 | 내가 직접 DOM을 찾아 고침 (명령형) | React가 알아서 다시 그림 (선언형) |
| 실수 가능성 | 상태는 바꾨는데 DOM 갱신을 깜빡하면 둘이 어긋남 | 상태만 바꾸면 화면은 항상 상태와 일치 |

React 문서의 [Reacting to Input with State](https://react.dev/learn/reacting-to-input-with-state)가 바로 이 비교를 예제로 보여준다. 바닐라 JS로 폼 상태를 직접 관리하는 코드와 React 방식을 나란히 놓는다.

이 미션에서는 **상태를 한 객체에 모으고, `render(state)` 같은 함수 하나만 DOM을 고치게** 하면 React의 사고방식을 그대로 연습할 수 있다.

#### 상태와 변수

변수는 값을 담는 **문법상의 그릇**이고, 상태는 값이 맡은 **역할**이다. 상태는 이벤트와 이벤트 사이에도 기억되면서 바뀌고, 그 뒤의 동작을 바꾸는 값이다. 상태는 보통 변수에 담기지만, 모든 변수가 상태인 것은 아니다.

- **상태가 아닌 변수**: 반복문의 `i`나 계산 중의 임시값은 계산이 끝나면 사라지고, API 주소는 바뀌지 않는다.
- **변수 밖의 상태**: DOM, localStorage, 서버 DB도 상태를 담는다.
- **React에서**: 일반 변수를 바꿔도 화면이 다시 그려지지 않고, `useState`로 만든 값을 바꿔야 다시 그려진다.

#### 상태는 꼭 화면에 종속되나

그렇지 않다. 넓게 보면 상태는 프로그램이 기억하고 있다가 시간이 지나며 바뀌는 값 전부다. 서버의 세션이나 캐시처럼 화면이 없는 곳에도 상태가 있다. Q13에서 다루는 것은 그중 화면을 정하는 **UI 상태**다. React도 화면에 영향을 주지 않는 값은 state가 아니라 `useRef`에 두라고 안내한다.

#### 비유: 엘리베이터


<p align="center"><img src="images/qa/elevator.svg" alt="엘리베이터: 버튼(이벤트) → 층 기억(상태) → 표시판(렌더링)" width="760"></p>

| 값 | 상태인가 |
| --- | --- |
| 지금 몇 층인가 | 상태. 버튼을 누를 때마다 기억되고 바뀌며, 다음 동작을 정한다. |
| 문이 열려 있는가 | 상태 |
| 층 표시판 | 상태를 보여주는 화면 |
| 건물 주소 | 상태 아님. 바뀌지 않는다. |
| 이동 중 잠깐 계산하는 거리 | 상태 아님. 쓰고 나면 사라진다. |

**이 사이트에서는** 상태 5개(`theme`, `isMenuOpen`, `selectedSkill`, `repoStatus`, `formErrors`)를 두고, 이벤트 함수는 상태만 바꾸고 render 함수만 DOM을 고치게 해서 React의 사고방식을 바닐라 JS로 연습했다.

출처: react.dev [State: A Component's Memory](https://react.dev/learn/state-a-components-memory) · react.dev [Reacting to Input with State](https://react.dev/learn/reacting-to-input-with-state)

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
