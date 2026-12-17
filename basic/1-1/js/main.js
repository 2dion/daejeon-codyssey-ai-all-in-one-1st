// =========================================================
// main.js: 포트폴리오의 모든 동작
//
// 모든 기능은 같은 세 걸음으로 만든다.
//   1. 찾기:   querySelector로 HTML 요소를 변수에 담는다
//   2. 연결:   addEventListener로 "이 일이 생기면 이 함수를 실행해" 라고 등록한다
//   3. 바꾸기: 함수 안에서 textContent, classList로 화면을 바꾼다
//
// defer로 연결했으므로 이 파일이 실행될 때는 HTML이 이미 다 읽혀 있다.
//
// 이벤트 → 상태 → 렌더링
//   화면을 바꾸는 기능은 모두 같은 모양으로 짰다.
//   이벤트가 생기면 상태 변수만 바꾸고, render 함수가 그 상태를 보고 화면을 그린다.
//   (상태 = "지금 화면이 어떤 모습이어야 하는지"를 담은 값. 다음 미션의 React가 이 방식이다)
//
//   이벤트                         → 상태              → 렌더링
//   🌙 버튼 click                  → theme             → renderTheme
//   ☰ 버튼 click, 메뉴 링크 click → isMenuOpen        → renderMenu
//   페이지 열림, 다시 시도 click   → repoStatus        → renderRepoStatus
//   기술 버튼 click                → selectedSkill     → renderSkill
//   언어 필터 버튼 click           → currentLanguage   → renderProjects
//   폼 submit, input               → formErrors, sendStatus → renderFormErrors
//   시간(0.06초마다)               → typedLength       → renderTyping
//
// 목차
//   1. 다크 모드          click + localStorage
//   2. 햄버거 메뉴        click + classList.toggle
//   3. 부드러운 스크롤    click + preventDefault + scrollIntoView
//   4. 스크롤 반응        scroll (헤더 60px, 맨 위로 버튼 300px)
//   5. 스크롤 애니메이션  Intersection Observer (threshold 0.2)
//   6. 기술 설명          click + 객체에서 정의 꺼내기
//   7. 프로젝트 카드      배열 + map / filter, 템플릿 리터럴, 구조분해, 언어 필터(보너스)
//                         + fetch·async/await로 GitHub API 불러오기(로딩·성공·에러·빈 상태)
//   8. 문의 폼            submit + input, filter로 잘못된 칸 세기, FormSubmit으로 실제 전송(보너스)
//   9. 타이핑 효과        setInterval로 한 글자씩 (보너스)
//   (보너스) 시스템 다크 모드 감지는 1절에 있다
// =========================================================


// ---------- 1. 다크 모드 ----------

// 찾기
const root = document.documentElement;   // <html> 태그. 여기에 data-theme을 붙인다
const themeToggle = document.querySelector('.theme-toggle');
const THEME_KEY = 'theme';               // localStorage에 저장할 때 쓰는 이름(키)

// 시스템(OS·브라우저) 다크 모드 설정 (보너스)
// matchMedia: CSS 미디어 쿼리를 JS에서 묻는다. .matches가 true면 시스템이 다크 모드다.
const systemDark = window.matchMedia('(prefers-color-scheme: dark)');

// 상태: 'light' 또는 'dark'.
// 우선순위: 내가 버튼으로 고른 값(localStorage) > 시스템 설정 > 라이트
// localStorage는 상태를 페이지 밖에 적어 두는 메모장이라 새로 고침해도 남아 있다.
let theme = localStorage.getItem(THEME_KEY) || (systemDark.matches ? 'dark' : 'light');

// 렌더링: theme을 보고 화면을 그린다.
// <html data-theme="dark">가 되면 CSS의 [data-theme="dark"] 변수가 켜져 전체 색이 바뀐다.
const renderTheme = () => {
  root.dataset.theme = theme;            // dataset.theme = data-theme 속성
  themeToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
  themeToggle.setAttribute('aria-label', theme === 'dark' ? '라이트 모드로 전환' : '다크 모드로 전환');
};

// 이벤트: 버튼 click → 상태를 반대로 바꾸고, 기록해 두고, 다시 그린다
themeToggle.addEventListener('click', () => {
  theme = theme === 'dark' ? 'light' : 'dark';
  localStorage.setItem(THEME_KEY, theme);
  renderTheme();
});

// 이벤트 (change): 페이지를 연 채로 시스템 설정이 바뀌면 따라간다.
// 단, 버튼으로 직접 고른 기록이 있으면 그 선택을 지킨다.
systemDark.addEventListener('change', (event) => {
  if (localStorage.getItem(THEME_KEY)) return;
  theme = event.matches ? 'dark' : 'light';
  renderTheme();
});

renderTheme();   // 처음 한 번 그리기


// ---------- 2. 햄버거 메뉴 (모바일) ----------

const hamburger = document.querySelector('.hamburger');
const siteNav = document.querySelector('.site-nav');

// 상태: 메뉴가 열려 있으면 true
let isMenuOpen = false;

// 렌더링: isMenuOpen을 보고 active 클래스를 붙이거나 뗀다
const renderMenu = () => {
  // classList.toggle(이름, 조건): 조건이 true면 붙이고 false면 뗀다
  siteNav.classList.toggle('active', isMenuOpen);
  hamburger.classList.toggle('active', isMenuOpen);
  hamburger.setAttribute('aria-expanded', String(isMenuOpen));   // 스크린 리더에 열림 상태를 알린다
  hamburger.setAttribute('aria-label', isMenuOpen ? '메뉴 닫기' : '메뉴 열기');
};

// 이벤트: ☰ click → 상태 뒤집기 → 다시 그리기
hamburger.addEventListener('click', () => {
  isMenuOpen = !isMenuOpen;
  renderMenu();
});


// ---------- 3. 부드러운 스크롤 ----------

// href가 "#"으로 시작하는 링크 전부: 메뉴 4개, 로고, Hero 버튼 2개
const anchorLinks = document.querySelectorAll('a[href^="#"]');

anchorLinks.forEach((link) => {
  link.addEventListener('click', (event) => {
    const target = document.querySelector(link.getAttribute('href'));   // 예: '#about' → About 섹션
    if (!target) {
      return;
    }
    // 링크의 기본 동작은 "그 위치로 순간이동"이다. 막고, 대신 부드럽게 이동시킨다
    event.preventDefault();
    target.scrollIntoView({ behavior: 'smooth' });
    isMenuOpen = false;   // 모바일에서 메뉴를 누르면 이동하면서 메뉴를 닫는다
    renderMenu();
  });
});


// ---------- 4. 스크롤 반응 ----------

const siteHeader = document.querySelector('.site-header');
const scrollTopButton = document.querySelector('.scroll-top');

// 미션 기준값. 바꾸면 README에 적어야 한다
const HEADER_CHANGE_Y = 60;     // 60px 넘게 내리면 헤더 배경 변경
const SCROLL_TOP_SHOW_Y = 300;  // 300px 넘게 내리면 맨 위로 버튼 표시

const siteFooter = document.querySelector('.site-footer');
let isTypingInForm = false;   // 폼에 입력 중이면 버튼을 숨겨 입력칸을 가리지 않는다

// 맨 위로 버튼 위치·표시를 지금 상태에 맞춰 다시 그린다
const renderScrollUi = () => {
  const y = window.scrollY;   // 지금 페이지 맨 위에서 얼마나 내려왔는지(px)
  siteHeader.classList.toggle('scrolled', y > HEADER_CHANGE_Y);
  scrollTopButton.classList.toggle('show', y > SCROLL_TOP_SHOW_Y && !isTypingInForm);

  // 푸터가 화면 아래에 보이는 만큼 버튼을 위로 올려서 푸터 링크를 가리지 않게 한다
  const footerVisible = Math.max(0, window.innerHeight - siteFooter.getBoundingClientRect().top);
  scrollTopButton.style.setProperty('--footer-lift', `${footerVisible}px`);
};

// scroll 이벤트: 스크롤할 때마다 아주 자주 실행된다
window.addEventListener('scroll', renderScrollUi);
window.addEventListener('resize', renderScrollUi);

// 폼 입력칸에 들어가고 나올 때(focusin/focusout) 입력 중 상태를 바꾼다
document.addEventListener('focusin', (event) => {
  isTypingInForm = Boolean(event.target.closest('.contact-form'));
  renderScrollUi();
});
document.addEventListener('focusout', () => {
  isTypingInForm = false;
  renderScrollUi();
});

scrollTopButton.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});


// ---------- 5. 스크롤 애니메이션 ----------

// Hero를 뺀 섹션들이 화면에 들어올 때 아래에서 떠오르며 나타나게 한다.
// reveal 클래스(처음엔 투명)를 JS가 붙이므로, JS가 꺼져 있어도 내용은 그대로 보인다.
const revealTargets = document.querySelectorAll('main > section:not(.hero)');

// IntersectionObserver: "이 요소가 화면에 얼마나 보이는지"를 지켜보다가 알려 주는 감시자.
// scroll 이벤트로 매번 위치를 계산하는 것보다 브라우저 부담이 적다.
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
      observer.unobserve(entry.target);   // 한 번 나타나면 더 지켜볼 필요가 없다
    }
  });
}, { threshold: 0.2 });   // 요소의 20%가 보이면 "들어왔다"고 판단 (미션 권장: 0.2 이상)

revealTargets.forEach((section) => {
  section.classList.add('reveal');
  revealObserver.observe(section);
});


// ---------- 6. 기술 설명 (Skills) ----------

// 찾기
const skillButtons = document.querySelectorAll('.skill-btn');
const skillDetail = document.querySelector('.skill-detail');

// 기술마다 정의와 출처. 키는 버튼의 data-skill 값과 같다
const SKILLS = {
  html: {
    name: 'HTML',
    definition: 'HyperText Markup Language. 웹 페이지의 구조와 의미를 태그로 표시하는 마크업 언어다. 제목, 문단, 링크 같은 내용이 "무엇인지"를 브라우저에 알려 준다.',
    source: 'MDN HTML',
    url: 'https://developer.mozilla.org/en-US/docs/Web/HTML',
  },
  css: {
    name: 'CSS',
    definition: 'Cascading Style Sheets. HTML 요소를 화면에 어떻게 보여 줄지(색, 글꼴, 크기, 배치)를 정하는 스타일 언어다. 규칙이 겹치면 우선순위에 따라 하나가 적용된다(cascade).',
    source: 'MDN CSS',
    url: 'https://developer.mozilla.org/en-US/docs/Web/CSS',
  },
  javascript: {
    name: 'JavaScript',
    definition: '웹 페이지에 동작을 더하는 프로그래밍 언어다. 이벤트에 반응하고, DOM을 바꾸고, 서버에서 데이터를 받아 온다. 이 설명 칸을 여닫는 것도 JavaScript다.',
    source: 'MDN JavaScript',
    url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript',
  },
  python: {
    name: 'Python',
    definition: '읽기 쉬운 문법을 가진 범용 프로그래밍 언어다. 들여쓰기로 코드 블록을 나누며, 자동화 스크립트부터 데이터 분석과 AI까지 폭넓게 쓰인다.',
    source: 'Python 공식 문서',
    url: 'https://docs.python.org/3/faq/general.html#what-is-python',
  },
  git: {
    name: 'Git · GitHub',
    definition: 'Git은 파일의 변경 기록을 저장하고 되돌릴 수 있게 해 주는 분산 버전 관리 시스템이다. GitHub는 Git 저장소를 인터넷에 올려 공유하고 함께 작업하게 해 주는 서비스다.',
    source: 'GitHub Docs',
    url: 'https://docs.github.com/en/get-started/start-your-journey/about-github-and-git',
  },
  docker: {
    name: 'Docker',
    definition: '애플리케이션과 실행에 필요한 것(라이브러리, 설정)을 컨테이너라는 상자에 담아, 어느 컴퓨터에서나 똑같이 실행되게 해 주는 플랫폼이다.',
    source: 'Docker Docs',
    url: 'https://docs.docker.com/get-started/docker-overview/',
  },
};

// 상태: 지금 펼쳐진 기술의 키. 아무것도 안 펼쳤으면 null
let selectedSkill = null;

// 바꾸기: 상태를 보고 버튼 모양과 설명 칸을 그린다
const renderSkill = () => {
  skillButtons.forEach((button) => {
    const isSelected = button.dataset.skill === selectedSkill;
    button.classList.toggle('active', isSelected);
    button.setAttribute('aria-expanded', String(isSelected));
  });

  if (selectedSkill === null) {
    skillDetail.hidden = true;
    return;
  }

  // 구조분해: SKILLS['html'] 객체에서 필요한 값만 꺼낸다
  const { name, definition, source, url } = SKILLS[selectedSkill];
  skillDetail.innerHTML = `
    <h3>${name}</h3>
    <p>${definition}</p>
    <a href="${url}" target="_blank" rel="noopener">출처: ${source}</a>
  `;
  skillDetail.hidden = false;
};

// 연결: 기술 버튼을 누르면 그 기술을 펼친다. 이미 펼친 것을 다시 누르면 접는다
// forEach: 목록의 항목마다 같은 일을 한다. 값을 돌려주지 않는다(새 배열을 만드는 map과의 차이)
skillButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const skill = button.dataset.skill;
    selectedSkill = selectedSkill === skill ? null : skill;   // 이벤트 → 상태 변경
    renderSkill();                                            // → 화면 업데이트
  });
});


// ---------- 7. 프로젝트 카드 ----------

const projectGrid = document.querySelector('.project-grid');

const projectStatus = document.querySelector('.projects-status');
const projectFilters = document.querySelector('.project-filters');

// GitHub API 주소: 2dion의 공개 저장소 목록. 최근에 수정한 순서로, 한 번에 최대 100개
const GITHUB_USER = '2dion';
const REPOS_URL = `https://api.github.com/users/${GITHUB_USER}/repos?sort=updated&per_page=100`;

// 저장소 설명처럼 바깥에서 온 글자를 HTML에 넣을 때, < > 같은 기호가 태그로 해석되지 않게 바꿔 준다
const escapeHtml = (text) => String(text).replace(/[&<>"']/g, (char) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[char]);

// 저장소 객체 하나 → 카드 HTML 문자열 하나
// 매개변수 자리의 { ... }가 구조분해 할당: repo.name, repo.description ... 을 한 번에 꺼내 변수로 만든다.
// stargazers_count: stars 는 "stargazers_count 값을 꺼내서 stars라는 짧은 이름으로 쓰겠다"는 뜻
const createProjectCard = ({ name, description, language, stargazers_count: stars, html_url: url }) => `
  <article class="project-card">
    <h3>${escapeHtml(name)}</h3>
    <p class="project-desc" title="${escapeHtml(description || '')}">${escapeHtml(description || '설명이 없습니다.')}</p>
    <p class="project-meta">${escapeHtml(language || '기타')} · ★ ${stars}</p>
    <a href="${escapeHtml(url)}" target="_blank" rel="noopener">저장소 보기</a>
  </article>
`;
// title: 말줄임표로 잘린 설명은 마우스를 올리면 전체 글이 보인다
// ↑ 백틱(`)으로 감싼 문자열이 템플릿 리터럴: 여러 줄을 그대로 쓰고, ${ } 안에 변수를 끼워 넣는다

// 언어가 비어 있는(null) 저장소는 '기타'로 묶는다
const getLanguage = ({ language }) => language || '기타';

let allRepos = [];              // 받아 온 저장소 전체
let currentLanguage = '전체';   // 상태: 지금 고른 언어 필터 (보너스)

// 카드 목록 그리기
const renderProjects = () => {
  // filter: 조건이 true인 항목만 남긴 "새 배열"을 만든다. 원본 allRepos는 그대로 둔다
  const visibleRepos = currentLanguage === '전체'
    ? allRepos
    : allRepos.filter((repo) => getLanguage(repo) === currentLanguage);

  // map: 배열의 항목 하나하나를 다른 값으로 바꾼 "새 배열"을 만든다 (저장소 → 카드 HTML)
  // join(''): 카드 HTML 배열을 문자열 하나로 이어 붙인다
  projectGrid.innerHTML = visibleRepos.map(createProjectCard).join('');

  // 선택된 필터 버튼에만 active를 붙인다
  projectFilters.querySelectorAll('.filter-btn').forEach((button) => {
    const isActive = button.dataset.language === currentLanguage;
    button.classList.toggle('active', isActive);
    button.setAttribute('aria-pressed', String(isActive));
  });
};

// 언어 필터 버튼 만들기: 받아 온 저장소의 언어 목록으로 버튼을 만든다
const renderFilters = () => {
  const languages = allRepos.map(getLanguage);           // ['JavaScript', 'Python', 'Python', ...]
  const filterNames = ['전체', ...new Set(languages)];   // Set으로 중복 제거, ...로 배열에 펼쳐 넣기

  projectFilters.innerHTML = filterNames.map((language) => `
    <button type="button" class="filter-btn" data-language="${escapeHtml(language)}">${escapeHtml(language)}</button>
  `).join('');

  // 이벤트: 필터 버튼 click → 상태(currentLanguage) 변경 → 카드 다시 그리기
  projectFilters.querySelectorAll('.filter-btn').forEach((button) => {
    button.addEventListener('click', () => {
      currentLanguage = button.dataset.language;
      renderProjects();
    });
  });
};

// ----- API 불러오기와 상태별 화면 -----

// 상태 하나로 지금 화면이 어떤 모습이어야 하는지 정한다
// 'loading' | 'success' | 'error' | 'empty'
let repoStatus = 'loading';
let errorDetail = '';   // 에러일 때 덧붙일 설명 (예: 요청 한도 초과)

// 상태(repoStatus)를 보고 안내 영역과 카드 목록을 그린다
const renderRepoStatus = () => {
  if (repoStatus === 'loading') {
    projectStatus.innerHTML = `
      <span class="spinner" aria-hidden="true"></span>
      <p>로딩 중...</p>
    `;
  } else if (repoStatus === 'error') {
    projectStatus.innerHTML = `
      <p>프로젝트를 불러올 수 없습니다.</p>
      ${errorDetail ? `<p class="status-detail">${escapeHtml(errorDetail)}</p>` : ''}
      <button type="button" class="btn btn-outline retry-btn">다시 시도</button>
    `;
    // 방금 만든 "다시 시도" 버튼을 찾아 클릭 이벤트를 연결한다
    projectStatus.querySelector('.retry-btn').addEventListener('click', loadRepos);
  } else if (repoStatus === 'empty') {
    projectStatus.innerHTML = '<p>표시할 프로젝트가 없습니다.</p>';
  } else {
    projectStatus.innerHTML = '';   // success: 안내 문구 없이 카드만 보인다
  }

  // 성공했을 때만 필터 버튼과 카드를 그리고, 그 밖에는 비운다
  projectFilters.hidden = repoStatus !== 'success';
  if (repoStatus === 'success') {
    renderFilters();
    renderProjects();
  } else {
    projectGrid.innerHTML = '';
  }
};

// async가 붙은 함수 안에서만 await를 쓸 수 있다.
// await = "이 일(서버 응답)이 끝날 때까지 이 함수 안에서만 기다린다". 그동안 페이지의 다른 동작은 멈추지 않는다
const loadRepos = async () => {
  repoStatus = 'loading';
  errorDetail = '';
  renderRepoStatus();

  // try 안에서 문제가 생기면(인터넷 끊김, 서버 오류 등) 바로 catch로 넘어간다
  try {
    const response = await fetch(REPOS_URL);   // 서버에 요청을 보내고 응답이 올 때까지 기다린다

    // fetch는 서버가 "실패"라고 답해도(403, 404 등) 에러를 내지 않는다.
    // 그래서 response.ok(200번대 성공인지)를 직접 확인하고, 아니면 에러를 던진다
    if (!response.ok) {
      if (response.status === 403) {
        errorDetail = 'GitHub 요청 한도(인증 없이 시간당 60회)를 넘었습니다. 잠시 후 다시 시도해 주세요.';
      }
      throw new Error(`GitHub API 응답 오류: ${response.status}`);
    }

    const repos = await response.json();   // 응답 본문(JSON 글자)을 JS 배열로 바꾼다
    allRepos = repos;
    currentLanguage = '전체';   // 새로 불러오면 필터를 처음으로 되돌린다
    repoStatus = repos.length === 0 ? 'empty' : 'success';
  } catch (error) {
    console.error(error);   // 개발자 도구 Console에 원인을 남긴다
    repoStatus = 'error';
  }

  renderRepoStatus();
};

// 페이지가 열리면 바로 불러온다
loadRepos();


// ---------- 8. 문의 폼 ----------

// 찾기
// querySelector: CSS 선택자에 맞는 "첫 번째" 요소 하나를 돌려준다
const contactForm = document.querySelector('.contact-form');
const formSuccess = document.querySelector('.form-success');
const submitButton = contactForm.querySelector('button[type="submit"]');
// querySelectorAll: 맞는 요소 "전부"를 목록(NodeList)으로 돌려준다
const formFields = contactForm.querySelectorAll('input, textarea');

// 실제 전송 (보너스): FormSubmit(formsubmit.co)은 가입 없이 받을 이메일 주소만으로 메일을 보내 준다.
// 처음 한 번 보내면 그 주소로 확인 메일이 오고, 확인 버튼을 눌러야 그다음부터 메일이 도착한다.
// 비워 두면 실제로 보내지 않고 검사만 한다(데모).
const FORM_EMAIL = '2dion.off@gmail.com';
const FORM_ENDPOINT = `https://formsubmit.co/ajax/${FORM_EMAIL}`;

// 이메일 형식 규칙: "글자@글자.글자" 모양이고 공백이 없어야 한다
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// 입력칸 하나를 검사해서 에러 문구를 돌려준다. 문제가 없으면 빈 문자열('')
const validateField = (field) => {
  const value = field.value.trim();   // trim: 앞뒤 공백 제거. 공백만 친 것도 "비어 있음"으로 본다

  if (value === '') {
    return '필수 입력 항목입니다.';
  }
  if (field.id === 'email' && !EMAIL_PATTERN.test(value)) {
    return '이메일 형식이 올바르지 않습니다. 예: name@example.com';
  }
  return '';
};

// 상태: 칸마다 에러 문구. 빈 문자열('')이면 문제 없음
const formErrors = { name: '', email: '', message: '' };
// 상태: 전송 단계. 'idle'(아직) | 'sending'(보내는 중) | 'sent'(성공) | 'failed'(실패) | 'demo'(주소 없음, 검사만 통과)
let sendStatus = 'idle';

const SEND_MESSAGES = {
  idle: '',
  sending: '보내는 중...',
  sent: '메시지를 보냈습니다. 감사합니다!',
  failed: '보내지 못했습니다. 잠시 후 다시 시도해 주세요.',
  demo: '메시지가 확인되었습니다. 감사합니다! (데모라 실제로 전송되지는 않습니다)',
};

// 렌더링: formErrors와 sendStatus를 보고 에러 문구·빨간 테두리·전송 안내를 그린다
const renderFormErrors = () => {
  formFields.forEach((field) => {
    const message = formErrors[field.id];
    const errorElement = document.querySelector(`#${field.id}-error`);
    errorElement.textContent = message;   // textContent: 글자만 넣는다(태그로 해석하지 않아 안전)

    if (message) {
      field.classList.add('invalid');
    } else {
      field.classList.remove('invalid');
    }
  });

  formSuccess.textContent = SEND_MESSAGES[sendStatus];
  formSuccess.classList.toggle('failed', sendStatus === 'failed');
  submitButton.disabled = sendStatus === 'sending';   // 보내는 동안 두 번 누르지 못하게
};

// 이벤트 (input): 글자를 한 자 칠 때마다 실행된다.
// 이미 에러가 난 칸만 다시 검사해서, 고치는 순간 에러가 사라지게 한다.
// (처음 입력하는 중에는 아직 다 안 쓴 것이므로 에러를 띄우지 않는다)
formFields.forEach((field) => {
  field.addEventListener('input', () => {
    if (sendStatus !== 'sending') sendStatus = 'idle';
    if (formErrors[field.id]) {
      formErrors[field.id] = validateField(field);
    }
    renderFormErrors();
  });
});

// FormSubmit에 폼 내용을 JSON으로 보낸다. 성공 여부만 돌려준다
const sendForm = async () => {
  const response = await fetch(FORM_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    // Object.fromEntries(new FormData(form)): 입력칸 name → 값 객체 { name, email, message }
    body: JSON.stringify({
      ...Object.fromEntries(new FormData(contactForm)),
      _subject: '포트폴리오 문의',   // 받는 메일 제목
      _template: 'table',
    }),
  });
  if (!response.ok) {
    throw new Error(`FormSubmit 응답 오류: ${response.status}`);
  }
  const result = await response.json();
  // FormSubmit은 성공하면 { success: "true" } 를 돌려준다
  if (String(result.success) !== 'true') {
    throw new Error(result.message || 'FormSubmit 전송 실패');
  }
};

// 이벤트 (submit): Send 버튼을 누르거나 입력칸에서 Enter를 치면 실행된다
contactForm.addEventListener('submit', async (event) => {
  // 폼의 기본 동작은 "입력값을 들고 새 페이지로 이동"이다.
  // preventDefault로 그 기본 동작을 막아야 페이지가 그대로 있고 JS가 결과를 보여 줄 수 있다.
  event.preventDefault();

  // 모든 칸을 검사해 상태를 채운다
  formFields.forEach((field) => {
    formErrors[field.id] = validateField(field);
  });

  // Object.values: 객체의 값만 모은 배열 → ['', '필수 입력 항목입니다.', '']
  // filter: 조건이 true인 항목만 남긴 "새 배열". 여기서는 에러 문구가 있는 칸만 남긴다
  const invalidMessages = Object.values(formErrors).filter((message) => message !== '');
  const isFormValid = invalidMessages.length === 0;   // 잘못된 칸이 0개면 통과

  if (!isFormValid) {
    sendStatus = 'idle';
    renderFormErrors();
    contactForm.querySelector('.invalid').focus();   // 첫 번째 잘못된 칸으로 커서를 옮긴다
    return;
  }

  // 받을 주소가 없으면 검사만 하고 끝낸다
  if (!FORM_EMAIL) {
    sendStatus = 'demo';
    renderFormErrors();
    contactForm.reset();
    return;
  }

  sendStatus = 'sending';
  renderFormErrors();
  try {
    await sendForm();
    sendStatus = 'sent';
    contactForm.reset();   // 보낸 뒤에만 입력칸을 비운다(실패하면 쓴 글을 지키도록 남겨 둔다)
  } catch (error) {
    console.error(error);
    sendStatus = 'failed';
  }
  renderFormErrors();
});


// ---------- 9. 타이핑 효과 (보너스) ----------

// Hero 제목 "Hello! I am 2dion."을 타자기처럼 한 글자씩 보여 준다.
// 제목 안에는 색이 다른 <span class="hero-name">이 있으므로, 글자 조각(텍스트 노드)마다 나눠서 친다.
// 글자 전체를 미리 깔아 두고 아직 안 친 부분만 투명하게 해서, 글자가 늘어나도 레이아웃이 흔들리지 않는다.
const typingTarget = document.querySelector('.hero h1');
const TYPING_SPEED = 90;   // 한 글자당 90ms
const TYPING_DELAY = 400;  // 페이지가 보이고 0.4초 뒤 시작

// 텍스트 노드 찾기: "Hello! I am ", "2dion", "." 세 조각
const textNodes = [];
const walker = document.createTreeWalker(typingTarget, NodeFilter.SHOW_TEXT);
while (walker.nextNode()) {
  textNodes.push(walker.currentNode);
}

// 조각마다 [친 부분 span, 안 친 부분 span] 두 개로 바꿔 끼운다
const typingPieces = textNodes.map((node) => {
  const typed = document.createElement('span');
  const rest = document.createElement('span');
  rest.className = 'typing-rest';
  return { node, text: node.textContent, typed, rest };
});
const totalLength = typingPieces.reduce((sum, { text }) => sum + text.length, 0);

// 상태: 지금까지 친 글자 수
let typedLength = 0;

// 렌더링: typedLength만큼 앞 조각부터 채우고, 지금 치고 있는 조각 끝에 커서를 붙인다
const renderTyping = () => {
  let left = typedLength;
  typingPieces.forEach(({ text, typed, rest }) => {
    const count = Math.min(left, text.length);
    typed.textContent = text.slice(0, count);
    rest.textContent = text.slice(count);
    left -= count;
  });
  // 커서: 아직 덜 쳤으면 "다음 글자"가 들어 있는 조각의 친 부분 끝에 둔다
  const isTyping = typedLength < totalLength;
  let position = typedLength;
  typingPieces.forEach(({ text, typed }) => {
    const hasCaret = isTyping && position >= 0 && position < text.length;
    typed.classList.toggle('caret', hasCaret);
    position -= text.length;
  });
};

// 움직임 줄이기 설정을 켠 사람에게는 효과 없이 제목을 그대로 보여 준다
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!reduceMotion) {
  typingTarget.setAttribute('aria-label', typingTarget.textContent);   // 스크린 리더는 전체 제목을 한 번에 읽는다
  typingPieces.forEach(({ node, typed, rest }) => node.replaceWith(typed, rest));
  renderTyping();

  // 이벤트 대신 시간: setInterval이 90ms마다 상태를 1씩 늘리고 다시 그린다
  setTimeout(() => {
    const typingTimer = setInterval(() => {
      typedLength += 1;
      renderTyping();
      if (typedLength >= totalLength) {
        clearInterval(typingTimer);   // 다 치면 멈춘다
      }
    }, TYPING_SPEED);
  }, TYPING_DELAY);
}
