// =========================================================
// main.js: 포트폴리오의 모든 동작
//
// 모든 기능은 같은 세 걸음으로 만든다.
//   1. 찾기:   querySelector로 HTML 요소를 변수에 담는다
//   2. 연결:   addEventListener로 "이 일이 생기면 이 함수를 실행해" 라고 등록한다
//   3. 바꾸기: 함수 안에서 textContent, classList로 화면을 바꾼다
//
// defer로 연결했으므로 이 파일이 실행될 때는 HTML이 이미 다 읽혀 있다.
// =========================================================


// ---------- 문의 폼 ----------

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
