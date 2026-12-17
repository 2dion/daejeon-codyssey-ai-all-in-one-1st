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
├── images/             # 파비콘, qa/ 사전 질문 그림(움직이는 SVG)
├── QNA.html            # 미션 소개 · 용어와 질문 (사전 질문과 답변)
└── screenshots/        # README용 화면 캡처
```

## 2. 사전 질문과 답변

미션을 시작하기 전에 궁금한 점을 질문으로 적고, 공식 문서를 근거로 답을 정리했다. 웹 동작 흐름, API, 반응형, 다크 모드, 스크롤 애니메이션, 폼 검증, fork, localStorage, 시맨틱 태그, Flexbox와 Grid, querySelector, JS 문법과 Promise, 상태까지 13개 주제다.

**[미션 1-1 사전 질문과 답변 보기 (QNA.html)](https://2dion.github.io/daejeon-codyssey-ai-all-in-one-1st/basic/1-1/QNA.html)**  
미션 원문(간추림) 아래에 용어와 질문·답변을 붙인 문서다. 파란 글자가 내가 덧붙인 부분이다. ([파일 보기](QNA.html))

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
| 섹션 스냅 (추가) | `scroll-snap-type: y mandatory` + 섹션마다 `scroll-snap-align: start`. 스크롤을 멈추면 가까운 섹션 시작(헤더 아래)에 맞춰 섬. 화면보다 긴 섹션 안에서는 자유 스크롤 | `style.css` 2절 |
| 맨 위로 버튼 가림 방지 (추가) | 푸터가 보이는 만큼 버튼을 위로 올리고(`--footer-lift`), 폼에 입력 중(focusin)에는 버튼을 숨김 | `main.js` 4절 |
| 보너스: Hero 타이핑 효과 | 제목 "Hello! I am 2dion."을 90ms마다 한 글자씩 보여 줌(`setInterval` → `typedLength` 상태 → `renderTyping`). 색이 다른 이름 부분도 이어서 침. 안 친 글자는 투명하게 자리만 잡아 레이아웃이 흔들리지 않음. 움직임 줄이기 설정이면 바로 전체 표시 | `main.js` 9절 |
| 보너스: 언어별 프로젝트 필터 | 받아 온 저장소의 언어로 버튼을 만들고(`map` + `Set`), 누르면 `currentLanguage` 상태를 바꿔 `filter`로 고른 카드만 다시 그림. 언어가 없으면 '기타' | `main.js` 7절 |
| 보너스: 폼 실제 전송 | 가입이 필요 없는 FormSubmit(formsubmit.co)에 `fetch` POST. `sendStatus`(보내는 중·성공·실패)를 문구와 버튼 잠금으로 표시하고, 실패하면 쓴 글을 지움 없이 남김 | `main.js` 8절 |
| 보너스: 시스템 다크 모드 감지 | `matchMedia('(prefers-color-scheme: dark)')`로 시스템 설정을 읽음. 우선순위는 직접 고른 값(localStorage) > 시스템 설정 > 라이트. 페이지를 연 채 시스템 설정이 바뀌면(`change`) 직접 고른 값이 없을 때만 따라감 | `main.js` 1절 |

## 4. 이벤트 → 상태 → 렌더링

**화면을 바꾸는 기능은 모두 같은 모양이다.** 이벤트가 생기면 상태 변수만 바꾸고, render 함수가 그 상태를 보고 화면을 그린다. 미션은 3개 이상을 요구하며 여기서는 5개다. 상태의 뜻과 React와의 차이는 [사전 질문과 답변](https://2dion.github.io/daejeon-codyssey-ai-all-in-one-1st/basic/1-1/QNA.html)에 정리했다.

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
- 보너스 4개(타이핑 효과, 시스템 다크 모드 감지, 언어별 필터, 폼 실제 전송)를 모두 했다(3절 표). 폼 전송은 Formspree·EmailJS 대신 가입이 필요 없는 FormSubmit을 썼다.
- About에는 프로필 이미지를 넣지 않았다. 수행자의 선택이다.
