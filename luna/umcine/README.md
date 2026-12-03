# 11TH-WEB-B

UMC 11기 스터디 및 미션 제출을 위한 Repository입니다.

기본적인 GitHub 사용 방법 및 제출 방식은 **스터디 가이드의 규칙을
원칙으로 합니다.**\
GitHub가 익숙하지 않은 경우, 반드시 스터디 가이드를 확인한 후
작업해주세요.

> 🚨 **통커밋 금지 / 브랜치 룰 준수 / Issue·PR 생성 필수**\
> 협업을 위해 아래 규칙을 반드시 지켜주세요.

------------------------------------------------------------------------

### 1. Branch Rule

개인 메인 브랜치는 **본인의 닉네임**으로 생성합니다.

``` text
jay
```

주차별 미션은 개인 브랜치에서 새로운 작업 브랜치를 생성하여 진행합니다.

``` text
닉네임/week번호
```

예시

``` text
jay/week01
jay/week02
```

작업 흐름은 다음과 같습니다.

``` text
main
 ↓
jay
 ↓
jay/week01
```

> 🚨 **main 브랜치에 직접 Push하지 않습니다.**\
> 반드시 본인의 브랜치 및 주차별 작업 브랜치를 사용해주세요.

------------------------------------------------------------------------

## 2. Commit Rule

### 🚨 통커밋 금지

주차 미션을 모두 완료한 뒤 한 번에 Commit하는 방식은 지양합니다.

**기능 개발 및 작업 단위로 Commit을 나누어 진행해주세요.**

``` text
❌ feat: 1주차 미션 완료

✅ feat: 회원가입 기능 구현
✅ feat: 로그인 기능 구현
✅ fix: 로그인 예외 처리 수정
```

하나의 Commit에는 **하나의 작업 목적**만 포함하는 것을 권장합니다.

### Commit Convention

| Convention | 설명 |
| :---: | --- |
| `feat` | 새로운 기능 추가 |
| `fix` | 버그 및 오류 수정 |
| `refactor` | 코드 리팩토링 |
| `docs` | README 등 문서 수정 |
| `test` | 테스트 코드 추가 및 수정 |
| `chore` | 설정 및 내부 파일 수정 |

------------------------------------------------------------------------

## 3. Issue / Pull Request

주차별 미션 진행 시 **Issue와 Pull Request는 필수로 생성합니다.**

-   작업 시작 전 **Issue 생성**
-   미션 완료 후 **Pull Request 생성**
-   Issue / PR 작성 방식은 제공된 템플릿을 사용해주세요.
-   코드 리뷰 및 수정 사항을 반영한 후 Merge합니다.

PR 진행 방향

``` text
주차별 작업 브랜치 → 개인 브랜치
```

예시

``` text
jay/week01 → jay
```

------------------------------------------------------------------------

## 🔄 작업 진행 방식

1.  개인 브랜치에서 최신 내용을 Pull합니다.
2.  해당 주차 작업 브랜치를 생성합니다.
3.  미션을 진행하며 **기능 단위로 Commit**합니다.
4.  작업 내용을 본인의 작업 브랜치에 Push합니다.
5.  Issue / PR 규칙에 맞게 PR을 생성합니다.
6.  리뷰 및 수정 후 개인 브랜치에 Merge합니다.
7.  다음 주차에는 최신 개인 브랜치에서 새로운 작업 브랜치를 생성합니다.

------------------------------------------------------------------------

## 🚨 반드시 확인해주세요

-   `main` 브랜치 직접 Push ❌
-   브랜치 네이밍 규칙 준수 ✅
-   **통커밋 금지 ❌**
-   **기능별 분할 Commit ✅**
-   **Issue 생성 필수 ✅**
-   **Pull Request 생성 필수 ✅**
-   코드 리뷰 적극 참여 ✅

------------------------------------------------------------------------

## UMCine · 9주차 Next.js 마이그레이션

UMCine은 TMDB의 인기 영화를 탐색하고 검색하는 영화 서비스입니다. 영화 상세에서 포스터, 배경 이미지, 줄거리와 상영 정보를 확인할 수 있습니다. 비로그인 사용자는 브라우저에 북마크를 저장할 수 있고, 로그인한 회원은 즐겨찾기와 평점을 관리하고 마이페이지에서 닉네임을 수정할 수 있습니다.

### 기술 스택

| 구분 | 검증에 사용한 버전 |
| --- | --- |
| 실행 환경 | Node.js 24.15.0, pnpm 12.4.1 |
| 프레임워크 | Next.js 16.4.6, React·React DOM 18.2.0 |
| 데이터와 상태 | TanStack Query 5.107.1, Zustand 5.0.15, ky 2.2.0 |
| 스타일 | Tailwind CSS·@tailwindcss/postcss 4.3.3, PostCSS 8.5.28, clsx 2.1.1, tailwind-merge 3.7.0 |
| 검사 | TypeScript 5.1.6, ESLint 9.39.5, eslint-config-next 16.4.6 |

### 프로젝트 구조

```text
luna/umcine/
├── app/             App Router 페이지, 레이아웃, API Route Handler
│   ├── _account/    인증·프로필 화면 연결
│   ├── _layout/     공통 헤더, 인증 가드, Query Provider
│   ├── _movies/     영화 목록·검색·상세의 상호작용과 이미지
│   └── api/         TMDB 및 회원 API
├── src/
│   ├── api/         API 호출과 응답 타입
│   ├── components/  공용 UI
│   ├── features/    로그인·회원가입·프로필 화면
│   ├── hooks/       쿼리와 뮤테이션
│   └── stores/      인증과 비로그인 북마크
├── public/          기존 아이콘과 이미지
└── docs/            주차별 학습 기록
```

### 로컬 실행

`luna/umcine`에서 실행합니다. 회원 기능을 사용하려면 로컬 회원 백엔드와 해당 데이터베이스가 실행 중이어야 합니다.

```powershell
pnpm.cmd install --frozen-lockfile
pnpm.cmd dev
```

개발 서버는 [http://127.0.0.1:3001](http://127.0.0.1:3001)에서 실행됩니다. `pnpm.cmd`는 Windows PowerShell 기준입니다.

UMCine 루트에 Git에서 제외되는 `.env.local`을 만들고 다음 항목을 설정합니다. 아래 값은 예시입니다.

```dotenv
TMDB_ACCESS_TOKEN=<your-tmdb-read-access-token>
TMDB_API_BASE_URL=https://api.themoviedb.org/3
MEMBER_API_BASE_URL=http://127.0.0.1:3003
```

| 변수 | 용도 |
| --- | --- |
| `TMDB_ACCESS_TOKEN` | 실제 TMDB API Read Access Token. 서버에서만 읽습니다. |
| `TMDB_API_BASE_URL` | TMDB API 기준 주소. 예시와 같은 공식 기본 주소를 사용하면 생략할 수 있습니다. |
| `MEMBER_API_BASE_URL` | 회원 백엔드 주소. 백엔드가 실행되는 포트에 맞춥니다. 생략 시 기본값은 `http://localhost:3000`입니다. |

### 주요 페이지

| 경로 | 기능 |
| --- | --- |
| [`/`](http://127.0.0.1:3001/) | 인기 영화 목록, 페이지네이션, 영화 상세 이동 |
| [`/search?query=Matrix`](http://127.0.0.1:3001/search?query=Matrix) | 검색어 URL 동기화, 결과·빈 결과·오류 표시 |
| [`/movies/278`](http://127.0.0.1:3001/movies/278) | 영화 정보·포스터·배경, 비로그인 북마크, 회원 즐겨찾기와 평점 조회·등록·수정·삭제 |
| [`/login`](http://127.0.0.1:3001/login) · [`/signup`](http://127.0.0.1:3001/signup) | 로그인 및 회원가입, 이메일·닉네임 중복 확인 |
| [`/mypage`](http://127.0.0.1:3001/mypage) · [`/mypage/edit`](http://127.0.0.1:3001/mypage/edit) | 회원 정보와 즐겨찾기 조회, 닉네임 수정 |

### 9주차 구현

- Vite 진입점과 TanStack Router를 제거하고 App Router 파일 기반 라우팅으로 전환했습니다. 링크는 `next/link`, 검색 이동과 리다이렉트는 `next/navigation`을 사용합니다.
- 페이지와 공통 레이아웃은 Server Component로 구성했습니다. 폼, 쿼리, 이벤트와 브라우저 상태는 Client Component에 배치했습니다. 검색어와 동적 영화 ID는 Promise로 받아 `Suspense` 경계 안에서 읽습니다.
- `/api/movies/[operation]`은 인기 목록·검색·상세 호출만 허용하고, 서버에서 TMDB Bearer 토큰을 사용합니다. `/api/member/[...path]`는 허용된 회원 경로와 메서드를 동일 출처에서 기존 백엔드로 전달하며 회원 응답은 `private, no-store`로 처리합니다.
- TanStack Query는 클라이언트 Provider에서 생성한 QueryClient로 조회·뮤테이션과 캐시 갱신을 관리합니다. Zustand `persist`는 브라우저에서 인증 토큰과 비로그인 북마크를 복원합니다. 마이페이지는 회원 조회가 성공해야 표시되며 로그아웃·401로 토큰이 바뀌면 사용자별 쿼리를 제거합니다.
- 영화 포스터와 배경은 `next/image`에 크기와 `sizes`를 지정하고 TMDB 이미지 호스트를 `remotePatterns`에 등록했습니다. 아이콘과 기존 정적 이미지는 `public/`에서 기존 URL로 제공합니다.

### 검사와 프로덕션 실행

```powershell
pnpm.cmd typecheck
pnpm.cmd lint
pnpm.cmd build
pnpm.cmd start
```

개발 서버를 유지한 채 프로덕션 빌드를 실행할 때는 별도 포트를 지정합니다. 예를 들어 `pnpm.cmd start --port 3002`를 사용할 수 있습니다. 개발 서버가 실행 중이면 `node scripts/verify-tmdb.mjs`로 인기 목록·검색·상세와 오류 응답을 검증할 수 있습니다.

[5주차 실습 기록](docs/week05-mission.md)은 당시 Vite 구성과 검증 결과를 설명합니다.

# Week 2 - React 컴포넌트 및 상태 기반 UI 구성

## 핵심 키워드

### React 컴포넌트와 JSX

- JSX는 JavaScript 안에서 HTML-like 문법을 쓰게 해주는 문법입니다. JSX는 실제로는 함수 호출과 객체로 변환되어 컴포넌트의 UI를 선언적으로 표현합니다.
- 컴포넌트는 UI를 작은 단위로 나눠 재사용성과 가독성을 높입니다. 역할 단위로(헤더, 리스트, 카드 등) 분리하면 유지보수가 쉬워집니다.
- 조건부 렌더링은 `&&`, `?:` 연산자나 별도의 렌더 함수로 처리합니다. 리스트 렌더링은 `map()`을 사용하고, 각 항목에 고유한 `key`를 주어 리액트가 효율적으로 업데이트하도록 합니다.

### props와 단방향 데이터 흐름

- `props`는 부모가 자식에게 전달하는 읽기 전용 데이터입니다.
- 데이터는 부모 → 자식 방향으로 흐르며, 이 단방향 흐름 덕분에 컴포넌트 상태를 예측하기 쉬워집니다.
- TypeScript로 `props` 타입을 정의하면 컴파일 타임에서 실수를 잡을 수 있어 안전합니다.

### 상태와 리렌더링

- 일반 변수는 변경되어도 리액트가 UI를 갱신하지 않지만, `state`로 관리하면 변경 시 자동으로 리렌더링이 발생합니다.
- `useState`는 컴포넌트의 상태를 관리하며, 상태를 직접 수정하지 않고 항상 새 객체/배열을 만들어서 업데이트해야 합니다.
- 배열/객체를 업데이트할 때는 `map`, `filter`, 전개 연산자(...) 등을 사용합니다.
- 이전 상태를 기반으로 업데이트할 때는 `setState(prev => newState)` 형태의 업데이터 함수를 사용하면 안전합니다.

### 상태 공유와 Context

- 여러 컴포넌트에서 같은 상태가 필요하면 상태를 공통 부모로 끌어올려서 단일 출처(Single Source of Truth)를 구현합니다.
- 간단한 경우는 `props` 전달로 충분하지만, 여러 단계에 걸쳐 전달해야 하면 `Context`를 고려합니다.
- 모든 것을 Context로 관리하면 추적이 어려워지고 성능 문제가 생길 수 있으니 꼭 필요한 경우에만 사용합니다.

## 미션 기록

- 영화 타입과 더미 데이터를 파일로 분리 (`src/types/movie.ts`, `src/data/movies.ts`)
- Header, MovieGrid, MovieCard, Pagination 컴포넌트 분리 (`src/components`)
- `map`과 `props`를 이용해 영화 10편 렌더링
- `useState`로 영화 목록 상태 관리 및 id 기준 북마크 토글 구현
- 기존 배열을 직접 수정하지 않고 `map`과 전개 문법 사용

## 트러블슈팅

### 문제
프로젝트 초기 구성 후 asset 경로가 데이터와 일치하지 않아 이미지가 보이지 않았습니다.

### 원인
미션에 예시로 제공된 `posterPath`가 `/images/movies/...` 형태였으나, 실제 제공된 에셋은 `/public/images/` 루트에 바로 위치해 있었습니다.

### 해결
`src/data/movies.ts`의 `posterPath`와 `backdropPath`를 실제 존재하는 파일 경로(`/images/<file>.jpg`)로 수정했습니다.

### 배운 점
프로젝트를 세팅할 때는 실제 파일 위치를 먼저 확인하고 경로를 맞추는 것이 중요합니다.

