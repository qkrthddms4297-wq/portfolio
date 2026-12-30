# Portfolio (Layout · Motion Skeleton)

6년차 웹디자이너 포트폴리오용 정적 웹사이트입니다.
레이아웃 · 기능 · 모션만 구현되어 있고, **디자인(색 · 폰트 · 이미지 · 문구)은 Figma 작업 후 교체**하는 구조입니다.
빌드 도구 없이 HTML/CSS/JS만으로 동작하므로 GitHub Pages에 그대로 올리면 됩니다.

## 폴더 구조

```
index.html        홈 (Hero · Works · Services · About · Showcase · Process · Testimonials · Role · FAQ · CTA)
about.html        소개 (프로필 · 스토리 · 가치 · 경력 타임라인 · 협업 리스트)
projects.html     프로젝트 목록 (카테고리 필터 · 정렬)
project.html      프로젝트 상세 (project.html?slug=project-01 형태, data.js 기반 자동 생성)
article.html      아티클 (탭 필터 · Load More)
contact.html      문의 폼
css/style.css     전체 스타일 — 맨 위 :root 변수에서 색/폰트/간격 일괄 변경
js/data.js        콘텐츠 데이터 (프로젝트 · 아티클 · 연락처 · 로고 등)
js/main.js        인터랙션/모션 (수정 불필요)
assets/images/    이미지 (현재는 사이즈가 적힌 플레이스홀더)
```

## 구현된 모션 / 기능

| 영역 | 동작 |
|---|---|
| 페이지 로드 | 헤더 페이드인, 히어로 요소 순차 등장, 헤드라인 단어 단위 리빌 |
| 버튼 | 호버 시 텍스트 롤(위로 밀려 올라감) + 화살표 이동 |
| 내비게이션 | 호버 시 하단 점 등장, 현재 페이지 점 표시 / 모바일 전체화면 메뉴 |
| 로고 | 무한 마퀴 (호버 시 정지) |
| Hero → Works | 히어로가 고정된 채 흐려지고, Works 섹션(폴더 탭 모양)이 덮으며 올라옴 |
| Works | 스크롤 시 카드가 위에 고정되며 차곡차곡 쌓임 (진입 시 스케일, 덮일 때 축소) |
| Services | 왼쪽 타이틀 고정(sticky), 오른쪽 리스트 순차 등장 |
| About | 숫자 카운트업 |
| Showcase | 3D로 흩어진 카드들이 스크롤에 따라 3×2 그리드로 모임, 뒤 대형 텍스트 좌우 이동·페이드 |
| Process | 섹션 고정 후 스크롤에 따라 진행선이 채워지고 단계/이미지 활성화 |
| Role(다크) | 상하 폴더 탭 모양 섹션 경계, 스포트라이트 배경 |
| FAQ | 2열 아코디언 (높이 애니메이션) |
| CTA | 원/십자선 드로잉 애니메이션 |
| Footer | 콘텐츠 아래 고정되어 스크롤 끝에서 드러나는 리빌 + 대형 워드마크 슬라이드업 |
| 공통 | 스크롤 리빌(페이드 업), `prefers-reduced-motion` 대응, 태블릿/모바일 반응형 |

## 수정 방법

1. **텍스트**: 홈/소개 문구는 각 HTML에서 직접, 프로젝트·아티클·연락처·로고는 `js/data.js`에서 수정합니다.
2. **이미지**: `assets/images/` 안 파일을 **같은 파일명(.jpg)으로 덮어쓰기** 하면 됩니다. 플레이스홀더에 권장 사이즈가 적혀 있습니다.
   다른 이름/확장자를 쓰려면 HTML 또는 `data.js`의 경로만 바꿔 주세요.
3. **디자인 토큰**: `css/style.css` 상단 `:root`의 `--bg`, `--ink`, `--accent`, `--serif`, `--sans` 등을 Figma 값으로 바꿉니다.
   - **테마:** 기본은 다크(`[data-theme="dark"]` 블록, Obsidian 메인 + 쿨 블루그레이 포인트)입니다. 라이트 버전은 주소 뒤에 `?theme=light`를 붙여서 볼 수 있습니다. 다크 색은 `css/style.css`의 `Theme — Dark` 블록에서, 라이트 색은 `:root`에서 바꿉니다.
   - 다크를 빼고 라이트를 기본으로 되돌리려면, 각 HTML의 `<html ... data-theme="dark">`에서 `data-theme="dark"`를 지우세요.
   폰트를 바꾸면 각 HTML `<head>`의 폰트 `<link>`도 함께 바꿔 주세요.
4. **프로젝트 추가**: `data.js`의 `projects` 배열에 항목을 추가하면 목록/상세에 자동 반영됩니다. `featured: true`면 홈 Works 카드에 노출됩니다.
5. **문의 폼**: `contact.html`의 `<form action="">`에 Formspree 등 폼 서비스 주소를 넣으면 실제 전송됩니다. 비워두면 메일 앱(mailto)으로 열립니다.
6. **모션 세기 조절**: `js/main.js`의 `sceneShowcase` 안 `START` 배열(카드 시작 위치/회전), `.showcase`·`.steps`의 `height`(스크롤 길이)를 조절하세요.

## GitHub Pages 배포

1. GitHub에서 새 저장소를 만들고 이 폴더의 파일을 모두 올립니다.
2. 저장소 **Settings → Pages → Build and deployment**에서 Source를 `Deploy from a branch`, Branch를 `main` / `(root)`로 선택합니다.
3. 잠시 후 `https://<아이디>.github.io/<저장소명>/` 에서 확인할 수 있습니다.

로컬 확인: 폴더에서 `python3 -m http.server` 실행 후 http://localhost:8000 접속
