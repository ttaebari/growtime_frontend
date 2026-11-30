# GrowTime Frontend

산업기능요원 복무 관리와 회고 작성을 위한 GrowTime 프론트엔드입니다. React, TypeScript, Vite 기반으로 동작하며 Vercel에 배포합니다.

## 주요 기능

- GitHub OAuth 로그인
- 복무 시작일/전역일 등록과 D-Day 확인
- 회고 작성, 조회, 수정, 삭제
- GitHub 활동 캘린더와 빠른 링크 관리
- 다크 모드와 포모도로 타이머

## 기술 스택

- React 19
- TypeScript
- Vite
- Tailwind CSS
- Axios
- Zustand
- React Router

## 로컬 실행

```bash
npm install
npm run dev
```

기본 개발 서버는 `http://localhost:3000`입니다.

## 환경 변수

`.env.local`에 API 서버 주소를 설정합니다.

```bash
VITE_API_BASE_URL=http://localhost:8196
```

배포 환경에서는 Render 백엔드 주소를 사용합니다.

```bash
VITE_API_BASE_URL=https://growtime-backend.onrender.com
```

## 빌드

```bash
npm run build
```

Vercel Output Directory는 `build`입니다.

## 배포

- Production URL: https://growtime-frontend-nine.vercel.app/
- `master`에서 GitHub Actions가 `npm ci`로 잠금 파일의 Vercel CLI를 설치하고, `vercel build --prod` 결과를 `vercel deploy --prebuilt --prod`로 배포합니다.
- GitHub OAuth App에 등록한 운영 콜백은 `https://growtime-frontend-nine.vercel.app/callback`입니다. 운영 빌드는 이 공개 주소를 사용하고, 배포 워크플로는 빌드된 JS에 콜백 주소가 포함되고 Vercel의 마스킹 문자열이 없는지 확인합니다. 프리뷰 주소에서 로그인하면 운영 사이트로 이동합니다.
- 로컬에서는 개발용 OAuth App의 클라이언트 ID와 콜백을 `.env.local`의 `VITE_GITHUB_CLIENT_ID`, `VITE_GITHUB_REDIRECT_URI`에 설정합니다. 백엔드에도 같은 개발용 앱을 설정합니다.

로그인 시 탭에 10분 동안 유효한 일회용 `state`를 저장합니다. 콜백은 저장한 값을 대조하고 소비한 뒤 인가 코드를 백엔드로 전달합니다. 회고 목록은 사용자가 선택한 검색어와 개발 분야를 API로 전달하고 조건에 맞는 결과를 10건씩 표시합니다.

## 2026-11-30 Vercel 자동 배포 복구

1. `master` 푸시 후 Actions가 Vercel 운영 환경을 가져오는 단계에서 중단됐다. 계정에 만료 기한이 없는 토큰이 표시됐지만, 저장소의 `VERCEL_TOKEN`으로 계정과 프로젝트를 조회하자 두 API 모두 HTTP 403과 `invalidToken: true`를 반환했다. [실패한 실행](https://github.com/ttaebari/growtime_frontend/actions/runs/46334852742/attempts/1)
2. Vercel 대시보드에서 운영 브랜치와 커밋 `763b1d3`을 확인한 뒤 수동 배포했다. 운영 도메인에서 새 스타일과 이미지가 제공되는 것을 확인했다. [수동 배포](https://vercel.com/ttaebaris-projects/growtime-frontend/CKaEXp6BoBdZudUSo223Jywu28fd)
3. GitHub Actions의 `VERCEL_TOKEN`을 갱신하고 같은 커밋의 실패 작업을 재실행했다. 인증·빌드·배포가 통과했고, 운영 도메인이 새 배포에 연결돼 HTTP 200을 반환했다. [성공한 재실행](https://github.com/ttaebari/growtime_frontend/actions/runs/46334852742/attempts/2) · [Vercel 배포](https://vercel.com/ttaebaris-projects/growtime-frontend/7NggwPHhf6jrvH6fjyr4sBYRw9wr)
