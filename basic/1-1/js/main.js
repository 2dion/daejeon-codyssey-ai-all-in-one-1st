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
// 목차
//   1. 다크 모드          click + localStorage
//   2. 햄버거 메뉴        click + classList.toggle
//   3. 부드러운 스크롤    click + preventDefault + scrollIntoView
//   4. 스크롤 반응        scroll (헤더 60px, 맨 위로 버튼 300px)
//   5. 스크롤 애니메이션  Intersection Observer (threshold 0.2)
//   6. 문의 폼            submit + input
// =========================================================


// ---------- 1. 다크 모드 ----------

// 1. 찾기
const root = document.documentElement;   // <html> 태그. 여기에 data-theme을 붙인다
const themeToggle = document.querySelector('.theme-toggle');
const THEME_KEY = 'theme';               // localStorage에 저장할 때 쓰는 이름(키)

// 3. 바꾸기: 테마 값('light' 또는 'dark')을 받아 화면에 반영한다.
// <html data-theme="dark">가 되면 CSS의 [data-theme="dark"] 변수가 켜져 전체 색이 바뀐다.
const applyTheme = (theme) => {
  root.dataset.theme = theme;            // dataset.theme = data-theme 속성
  themeToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
  themeToggle.setAttribute('aria-label', theme === 'dark' ? '라이트 모드로 전환' : '다크 모드로 전환');
};

// 페이지를 열 때: 저장해 둔 테마가 있으면 그것을, 없으면 'light'로 시작한다.
// localStorage는 브라우저에 남는 저장소라서 새로 고침하거나 창을 닫았다 열어도 값이 남아 있다.
applyTheme(localStorage.getItem(THEME_KEY) || 'light');

// 2. 연결: 버튼을 누르면 지금과 반대 테마로 바꾸고, 그 값을 저장한다
themeToggle.addEventListener('click', () => {
  const nextTheme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  applyTheme(nextTheme);
  localStorage.setItem(THEME_KEY, nextTheme);
});


// ---------- 2. 햄버거 메뉴 (모바일) ----------

const hamburger = document.querySelector('.hamburger');
const siteNav = document.querySelector('.site-nav');

// 메뉴를 열거나 닫는다. isOpen이 true면 열기, false면 닫기
const setMenuOpen = (isOpen) => {
  // classList.toggle(이름, 조건): 조건이 true면 붙이고 false면 뗀다
  siteNav.classList.toggle('active', isOpen);
  hamburger.classList.toggle('active', isOpen);
  hamburger.setAttribute('aria-expanded', String(isOpen));   // 스크린 리더에 열림 상태를 알린다
  hamburger.setAttribute('aria-label', isOpen ? '메뉴 닫기' : '메뉴 열기');
};

hamburger.addEventListener('click', () => {
  // classList.contains: 지금 active가 붙어 있는지(열려 있는지) 확인
  setMenuOpen(!siteNav.classList.contains('active'));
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
    setMenuOpen(false);   // 모바일에서 메뉴를 누르면 이동하면서 메뉴를 닫는다
  });
});


// ---------- 4. 스크롤 반응 ----------

const siteHeader = document.querySelector('.site-header');
const scrollTopButton = document.querySelector('.scroll-top');

// 미션 기준값. 바꾸면 README에 적어야 한다
const HEADER_CHANGE_Y = 60;     // 60px 넘게 내리면 헤더 배경 변경
const SCROLL_TOP_SHOW_Y = 300;  // 300px 넘게 내리면 맨 위로 버튼 표시

// scroll 이벤트: 스크롤할 때마다 아주 자주 실행된다
window.addEventListener('scroll', () => {
  const y = window.scrollY;   // 지금 페이지 맨 위에서 얼마나 내려왔는지(px)
  siteHeader.classList.toggle('scrolled', y > HEADER_CHANGE_Y);
  scrollTopButton.classList.toggle('show', y > SCROLL_TOP_SHOW_Y);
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


// ---------- 6. 문의 폼 ----------

// 1. 찾기
// querySelector: CSS 선택자에 맞는 "첫 번째" 요소 하나를 돌려준다
const contactForm = document.querySelector('.contact-form');
const formSuccess = document.querySelector('.form-success');
// querySelectorAll: 맞는 요소 "전부"를 목록(NodeList)으로 돌려준다
const formFields = contactForm.querySelectorAll('input, textarea');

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

// 3. 바꾸기: 입력칸 바로 아래 에러 자리(<p id="name-error"> 등)에 문구를 넣고,
// 입력칸에 invalid 클래스를 붙이거나 떼서 빨간 테두리를 켜고 끈다
const showFieldError = (field, message) => {
  const errorElement = document.querySelector(`#${field.id}-error`);
  errorElement.textContent = message;   // textContent: 글자만 넣는다(태그로 해석하지 않아 안전)

  if (message) {
    field.classList.add('invalid');
  } else {
    field.classList.remove('invalid');
  }
};

// 2. 연결 (input 이벤트): 글자를 한 자 칠 때마다 실행된다.
// 이미 에러가 난 칸만 다시 검사해서, 고치는 순간 에러가 사라지게 한다.
// (처음 입력하는 중에는 아직 다 안 쓴 것이므로 에러를 띄우지 않는다)
formFields.forEach((field) => {
  field.addEventListener('input', () => {
    formSuccess.textContent = '';
    if (field.classList.contains('invalid')) {
      showFieldError(field, validateField(field));
    }
  });
});

// 2. 연결 (submit 이벤트): Send 버튼을 누르거나 입력칸에서 Enter를 치면 실행된다
contactForm.addEventListener('submit', (event) => {
  // 폼의 기본 동작은 "페이지를 새로 고치며 서버로 전송"이다.
  // preventDefault로 그 기본 동작을 막아야 페이지가 그대로 있고 JS가 결과를 보여 줄 수 있다.
  event.preventDefault();

  let isFormValid = true;

  formFields.forEach((field) => {
    const message = validateField(field);
    showFieldError(field, message);
    if (message) {
      isFormValid = false;
    }
  });

  if (!isFormValid) {
    formSuccess.textContent = '';
    contactForm.querySelector('.invalid').focus();   // 첫 번째 잘못된 칸으로 커서를 옮긴다
    return;
  }

  // 실제 전송 서버는 없으므로(보너스 항목), 검사를 통과했다는 안내만 보여 준다
  formSuccess.textContent = '메시지가 확인되었습니다. 감사합니다! (데모라 실제로 전송되지는 않습니다)';
  contactForm.reset();   // 입력칸 비우기
});
