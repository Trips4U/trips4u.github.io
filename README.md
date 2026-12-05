# Trips4U 🌸 차세대 디지털 일본 여행 플랫폼

> **종이 일정표를 넘어, 나만의 스마트한 일본 여행으로.**\
> 아날로그 방식의 일본 여행 패키지를 디지털로 다시 설계하는 플랫폼 소개 포트폴리오입니다.

🔗 **배포 주소:** https://trips4u.github.io/
<br><br>
![Portfolio](https://img.shields.io/badge/Type-Portfolio-1D3557?style=flat-square)
![Theme](https://img.shields.io/badge/Theme-Japan%20Travel-E63946?style=flat-square)
![Status](https://img.shields.io/badge/Status-In%20Progress-2A9D8F?style=flat-square)
[![Discord](https://img.shields.io/badge/Discord-Join%20Us-5865F2?style=flat-square&logo=discord&logoColor=white)](https://discord.gg/aFPejBFM)
---

## 1. 프로젝트 개요

| 항목 | 내용 |
|---|---|
| 프로젝트명 | Trips4U (Trip for you) |
| 개요 | 기존 패키지 여행의 한계점을 짚고, 이를 대체할 새로운 platform의 필요성과 핵심 target을 제안합니다.<br>AI 기술을 활용한 취향 분석, AI assistant의 24시간 가이드 제공.  |
| 목적 | UI/UX 프로토타입을 시각적으로 홍보하고 프로젝트 완성도를 증명 |
| 형태 | 프레임워크 없는 정적 웹사이트 (HTML5 / CSS3 / Vanilla JavaScript) |
| 배포 | GitHub Pages |
| 작성자 | 오일선 / 인공지능 학과 / [Trips4U](https://github.com/trips4u) |

## 2. 기획 배경

기존 일본 여행 패키지는 다음과 같은 한계를 가지고 있습니다.

| 구분 | 기존 아날로그 방식 | Trips4U의 해결책 |
|---|---|---|
| 일정 관리 | 인쇄 후 변경이 어려운 종이 일정표 | 날씨·영업시간·혼잡도를 반영하는 실시간 디지털 일정 |
| 여행 방식 | 모두에게 같은 단체 관광 코스 | 방문도시와 여행 스타일 기반의 맞춤 코스 |
| 비용 | 현지에서 드러나는 불투명한 옵션 비용 | 항목별로 분리된 투명한 예상 경비 |
| 현지 대응 | 가이드와 인쇄물에 의존 | 위치·소요 시간·예약 상태를 한 화면에서 확인 |

## 3. 주요 기능

- **Header & Navigation**: 로고, 섹션 앵커 메뉴, 모바일 햄버거 메뉴, 현재 섹션 표시
- **Hero**: 핵심 슬로건, 아날로그 → 디지털 전환 가치 제안, CTA 버튼
- **Problem & Solution**: 기존 방식의 한계와 디지털 해결책을 비교하는 카드 UI
- **Interactive Demo**
  - 도시(도쿄 / 오사카 / 교토 / 홋카이도) 선택
  - 여행 스타일(미식 / 문화·역사 / 자유·쇼핑) 선택
  - 여행 기간, 인원 선택
  - 조건 변경 시 일정 카드 필터링과 예상 경비(항공·숙박·식비·교통·액티비티)가 실시간으로 다시 계산
- **Tech & Workflow**: 기술 스택과 GitHub 협업(Issues, Pull Requests) 프로세스 소개
- **Footer**: 작성자 정보, 리포지토리 링크, 저작권 표시

> ⚠️ 데모의 장소, 가격, 항공권·숙박 금액은 시연을 위한 **예시 데이터**이며 실제 요금과 다를 수 있습니다.

## 4. 기술 스택

- **HTML5**: 시맨틱 태그, ARIA 속성
- **CSS3**: CSS 변수, Flexbox, Grid, 반응형 미디어 쿼리, 호버 애니메이션
- **JavaScript (ES6+)**: 필터링, 경비 계산, 동적 렌더링, IntersectionObserver
- **Git / GitHub / GitHub Pages**: 버전 관리, 협업, 배포

외부 프레임워크와 빌드 도구는 사용하지 않았습니다. (웹 폰트는 Google Fonts의 Noto Sans KR, Noto Serif JP를 사용)

## 5. 디자인 가이드 (Japanese Modern Minimalism)

| 용도 | 색상 |
|---|---|
| 배경 | `#FAFAFA` |
| 메인 텍스트 | `#1E1E1E` |
| 포인트 (전통 인디고) | `#1D3557` |
| 포인트 (도리이 레드) | `#E63946` |

여백을 충분히 두고, 모바일·태블릿·데스크톱 모두에서 자연스럽게 보이도록 반응형으로 구성했습니다.

## 6. 디렉토리 구조

```text
.
├── index.html        # 메인 페이지
├── css/
│   └── style.css     # 스타일시트 (CSS 변수, 반응형)
├── js/
│   └── script.js     # 네비게이션, 스크롤, 데모 로직
└── README.md         # 프로젝트 문서
```

## 7. 로컬에서 실행하기

별도 설치 없이 `index.html`을 브라우저에서 열면 됩니다.

```bash
git clone https://github.com/Trips4U/trips4u.github.io.git
cd trips4u.github.io
# index.html 을 브라우저로 열기
```

## 8. GitHub Pages 배포 안내

1. `index.html`, `css/`, `js/`가 저장소의 **최상위(root)** 에 있는지 확인합니다.
2. GitHub 저장소의 **Settings → Pages**로 이동합니다.
3. **Source**를 `Deploy from a branch`로 선택하고, Branch를 `main` / `/ (root)`로 지정한 뒤 **Save**를 누릅니다.
4. 1~3분 뒤 상단에 표시되는 주소로 접속합니다.
   - 배포 주소: https://trips4u.github.io/
5. 배포 상태는 **Actions** 탭의 `pages build and deployment`에서 확인할 수 있습니다.

## 9. Git 관리 전략

### 브랜치 전략

| 브랜치 | 용도 |
|---|---|
| `main` | 배포용 브랜치 (GitHub Pages가 이 브랜치를 배포) |
| `testing` | 병합 전 통합 확인용 브랜치 |
| `feature/기능명` | 기능 단위 작업 브랜치 (예: `feature/demo-filter`) |

### 커밋 메시지 컨벤션

| 접두사 | 의미 |
|---|---|
| `feat` | 새로운 기능 추가 |
| `fix` | 버그 수정 |
| `docs` | 문서 수정 (README 등) |
| `style` | 스타일·포맷 변경 (기능 변화 없음) |
| `refactor` | 코드 구조 개선 |

예) `feat: 도시/스타일 필터 기능 추가`

### 작업 흐름 (Issues → Pull Request)

1. **Issue 등록**: 기능·버그를 Issue로 기록하고 라벨(`feature`, `bug`, `docs`)을 지정
2. **브랜치 생성**: `git switch -c feature/기능명`
3. **커밋 & Push**: `git add .` → `git commit -m "feat: ..."` → `git push origin feature/기능명`
4. **Pull Request**: 관련 Issue를 연결(`Closes #번호`)하고 리뷰 반영
5. **병합 & 배포**: `main`에 병합하면 GitHub Pages가 최신 사이트를 배포

## 10. 라이선스 및 안내

본 저장소는 학습용 포트폴리오 프로젝트입니다. \
소개된 서비스는 실제로 운영되지 않는 가상의 플랫폼이며, 데모에 사용된 모든 가격과 일정은 예시입니다. 
<br><br>
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-222222?style=for-the-badge&logo=githubpages&logoColor=white)
<br>
© 2026 Trips4U. All rights reserved.
