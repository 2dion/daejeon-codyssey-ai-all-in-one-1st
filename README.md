# Codyssey AI All-in-One 학습 기록

대전 코디세이 AI 올인원 1기 과정에서 수행한 미션의 코드, 실행 방법, 검증 로그, 학습 내용을 정리하는 저장소입니다.

## 학습 기록

| 과정 | 내용 | 미션 | 바로가기 |
| --- | --- | --- | --- |
| 입학 연수 · Pre-course | 개발 환경 구성, Python 첫 프로그램, AI 연산(MAC) 구현, 팀 AI 서비스 기획 | 4개 | [Pre-course 안내](pre-course/README.md) |
| AI/SW 도구학습 · Basic | 순수 HTML·CSS·JS 반응형 웹, DOM·이벤트, GitHub API 연동 | 1개 | [Basic 안내](basic/README.md) |

## 등록된 미션

| 미션 | 주요 학습 내용 | 결과물 |
| --- | --- | --- |
| E1-1 · 내 컴퓨터에 개발자용 '작업실' 꾸미기 | CLI, 파일 권한, Docker, 포트 매핑, 바인드 마운트, 볼륨, Git/GitHub, SSH | [미션 README](pre-course/E1-1/README.md) |
| E1-2 · 컴퓨터에게 명령 내리는 말(파이썬) 처음 배우기 | Python 클래스, JSON 저장·복구, 입력 예외 처리, unittest, Git 워크플로 | [미션 README](pre-course/E1-2/README.md) |
| E1-3 · AI가 계산하는 방식을 흉내 내는 작은 계산기 만들기 | MAC 연산, 패턴 판정, 부동소수점 비교, 시간 복잡도 O(N²) | [미션 README](pre-course/E1-3/README.md) |
| E2-1 · 입학 연수 Term Project: 7개 도메인 아이디어톤 (팀) | AI Mobility 문제 정의, AI 서비스 기획서·발표 자료: 공유 킥보드 불법주차·2인 탑승 판별 서비스 "킥가드" | [미션 README](pre-course/E2-1/README.md) |
| BASIC 1-1 · 나를 소개하는 웹페이지 처음부터 만들기 | 시맨틱 HTML, CSS 변수·Flexbox·Grid·반응형, DOM·이벤트, fetch·async/await, 이벤트 → 상태 → 렌더링 | [미션 README](basic/1-1/README.md) · [배포 사이트](https://2dion.github.io/daejeon-codyssey-ai-all-in-one-1st/basic/1-1/) |

## 저장소 구조

```text
.
├── README.md
├── .gitignore
├── .nojekyll          # GitHub Pages가 파일을 가공 없이 그대로 배포하도록
├── pre-course/
│   ├── README.md
│   ├── E1-1/          # Docker·Git 개발 환경
│   │   ├── README.md
│   │   ├── Dockerfile
│   │   ├── site/
│   │   ├── practice/
│   │   ├── evidence/
│   │   └── screenshots/
│   ├── E1-2/          # Python 콘솔 퀴즈 게임
│   │   ├── README.md
│   │   ├── main.py, quiz_game.py, quiz.py, state_io.py, ...
│   │   ├── state.json
│   │   ├── tests/
│   │   ├── tools/
│   │   └── docs/      # 요구사항 대응표, 실행 출력, 캡처
│   ├── E1-3/          # Mini NPU 시뮬레이터
│   │   ├── README.md
│   │   ├── main.py
│   │   ├── data.json
│   │   ├── samples/
│   │   └── evidence/
│   └── E2-1/          # 킥가드 AI 서비스 기획 (팀)
│       ├── README.md
│       └── *.pdf      # 주제 기획안 · 기획안 · 발표 자료
└── basic/
    ├── README.md
    └── 1-1/           # 반응형 포트폴리오 웹사이트 (GitHub Pages 배포)
        ├── README.md
        ├── index.html
        ├── css/, js/, images/
        └── screenshots/
```

## 확인 방법

1. [Pre-course 안내](pre-course/README.md)에서 미션을 고릅니다.
2. 미션 README의 실행 환경과 재현 절차를 확인합니다.
3. 연결된 소스코드, 실제 명령·출력 로그, 캡처로 수행 결과를 확인합니다.

| 미션 | 바로 볼 증거 |
| --- | --- |
| E1-1 | [Dockerfile](pre-course/E1-1/Dockerfile), [실행 로그](pre-course/E1-1/evidence/2026-11-02/LOGS.md), [증거 사진](pre-course/E1-1/screenshots/README.md) |
| E1-2 | [요구사항 대응표](pre-course/E1-2/docs/requirements.md), [테스트 출력](pre-course/E1-2/docs/evidence/tests.txt), [캡처](pre-course/E1-2/docs/screenshots) |
| E1-3 | [main.py](pre-course/E1-3/main.py), [실행 로그](pre-course/E1-3/evidence/RUN_LOG.md) |
| E2-1 | [요구사항 대응표](pre-course/E2-1/README.md#3-요구사항-대응표), [기획안·발표 자료](pre-course/E2-1) |
| BASIC 1-1 | [배포 사이트](https://2dion.github.io/daejeon-codyssey-ai-all-in-one-1st/basic/1-1/), [요구사항 대응표](basic/1-1/README.md#2-기능-요구-사항-대응표), [main.js](basic/1-1/js/main.js) |

## 기록 원칙

- 실행한 작업과 개념 설명, 미확인 항목을 구분합니다.
- 명령과 실제 출력으로 검증하며, 의도적으로 재현한 오류는 표시합니다.
- 토큰·비밀번호·개인키는 올리지 않고 필요한 개인정보는 가리거나 제출 대상에서 제외합니다.
- 팀 미션의 팀원 실명은 공개하지 않습니다.
- 자동화 도구가 보조한 실행·정리는 해당 미션 문서에 밝힙니다.
