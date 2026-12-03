# 시아의 성장 기록과 백일 초대장

시아의 성장 기록과 기념일 초대장을 담는 Next.js 사이트입니다. 저장소는 `im-sia/im-sia.github.io`이고, GitHub Pages 주소는 [im-sia.github.io](https://im-sia.github.io)입니다.

## 현재 라우팅

| 경로 | 내용 |
| --- | --- |
| `/` | 백일 초대장 `/100days/`로 이동 |
| `/100days/` | 백일 초대장 |
| `/1st/` | 첫돌 초대장 |

## 로컬 개발과 정적 빌드

배포 환경과 같은 Node.js 24 및 npm 사용을 권장합니다. 의존성은 `package-lock.json`을 기준으로 설치합니다.

```sh
npm ci
npm run dev
```

[localhost:3000](http://localhost:3000/)에서 루트 이동을 확인할 수 있습니다. 정적 배포 결과를 검증할 때는 다음 명령을 사용합니다.

```sh
npx --no-install next typegen
npx --no-install tsc --noEmit
npm run lint
npm run build
node scripts/prepare-pages.mjs
python3 -m http.server 8000 --bind 127.0.0.1 --directory out
```

[localhost:8000](http://localhost:8000/)에서 루트 이동, [백일 초대장](http://localhost:8000/100days/), [첫돌 초대장](http://localhost:8000/1st/)을 확인합니다. 기존 Next.js 설정의 `output: "export"`는 `out/`을 생성하고, `trailingSlash: true`는 하위 페이지를 디렉터리별 `index.html`로 내보냅니다. 이미지는 `images.unoptimized: true`로 정적 파일을 제공합니다.

## GitHub Pages 최초 배포와 재배포

1. 저장소 **Settings → Pages → Build and deployment → Source**에서 **GitHub Actions**를 선택합니다.
2. 카카오톡 SDK 공유를 사용할 경우 아래의 저장소 변수를 먼저 등록합니다.
3. 배포 설정을 검토하고 `main`에 푸시합니다. **Deploy to GitHub Pages** 워크플로가 검사, 정적 빌드, 산출물 정리와 검증, Pages 배포를 순서대로 실행합니다.
4. **Actions → Deploy to GitHub Pages**에서 실행 내역과 각 단계의 로그를 확인합니다. 배포 작업과 `github-pages` 환경에 배포 주소가 표시됩니다.
5. 수동 재배포는 같은 워크플로에서 **Run workflow**를 눌러 `main`을 선택합니다.

빌드가 실패하면 처음 실패한 단계의 로그에서 Node 버전과 lockfile, 타입·린트 오류, `out/` 파일을 확인합니다. 배포 단계에서 실패하면 Pages의 Source, 조직의 Actions 허용 정책, `github-pages` 환경의 브랜치 제한과 승인 설정을 확인합니다. 워크플로는 저장소의 기본 토큰을 사용합니다. [GitHub Pages 게시 소스 설정](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

### 카카오톡 공유

- 로컬에서는 프로젝트 루트의 `.env.local`에 `NEXT_PUBLIC_KAKAO_JAVASCRIPT_KEY`를 설정하고 개발 서버를 재시작합니다. 이 파일은 Git에서 제외됩니다.
- 배포에서는 **Settings → Secrets and variables → Actions → Variables**에 같은 이름으로 **JavaScript 키**를 등록하고 다시 빌드합니다. `NEXT_PUBLIC_` 값은 배포된 브라우저 코드에 포함됩니다. REST API 키, Admin 키 등 비밀값은 여기에 넣지 않습니다.
- 카카오 앱 관리의 **앱 → 플랫폼 키 → JavaScript 키 → JavaScript SDK 도메인**과 **앱 → 제품 링크 관리 → 웹 도메인**에 `https://im-sia.github.io`를 등록합니다. 로컬에서 SDK를 테스트하려면 실제 로컬 오리진도 SDK 도메인에 등록합니다. 키가 없으면 기존 시스템 공유와 링크 복사가 동작합니다. [카카오 JavaScript SDK 도메인 설정](https://developers.kakao.com/docs/ko/tutorial/js-share)
- 배포 후 카카오톡에서 초대장 주소와 공유 버튼을 확인합니다. 이전 사진이 보이면 카카오디벨로퍼스 **도구 → 카카오톡 URL 메타정보 관리**에서 초대장 주소의 메타 정보를 조회하고 **캐시 초기화** 후 다시 공유합니다. 주소 끝에 슬래시가 있는 링크를 이미 공유했다면 해당 주소도 조회합니다. [카카오 OG 메타정보 관리](https://developers.kakao.com/docs/ko/tool/common)

### 공개 산출물 범위

`scripts/prepare-pages.mjs`는 배포할 `out/`에서 이전 `code/`와 현재 `100days/code/` 시안 경로, 미사용 원본 PNG 6개와 미사용 스티커 SVG 4개를 제외하고 잔존 여부를 확인합니다. 인사말·아기 소개 SVG에 포함된 JPEG에서 EXIF, XMP, IPTC 및 코멘트 구간을 제거하면서 이미지 픽셀과 색상 프로필을 보존합니다. 작업 대상은 빌드 결과이며 `public/` 원본은 보존됩니다. 저장소 루트의 `share-thumbnail-source.jpg`도 Pages 산출물에는 포함되지 않습니다. 저장소 자체가 공개라면 Git에 남은 파일과 이력은 별도로 열람될 수 있습니다.

초대장에 표시되는 시아 사진과 안내 문구는 공개 산출물에 포함됩니다. 성장 기록의 원래 메인 화면은 소스로 보존하고 별도 공개 경로는 만들지 않았습니다. 첫돌 경로는 기존 상태로 유지됩니다.

## 성장 기록을 메인으로 복구하기

`src/app/(site)/page.tsx`에서 리다이렉트 코드를 아래의 기존 성장 기록 렌더링으로 교체한 뒤 재빌드하고 배포합니다. 성장 기록의 컴포넌트와 데이터는 `src/features/growth/`에 그대로 있습니다.

```tsx
import { GrowthArchive } from "@/features/growth/growth-archive";

export default function HomePage() {
  return <GrowthArchive />;
}
```

현재 루트는 정적 HTML의 즉시 meta refresh로 이동하며, JavaScript가 실행되는 브라우저는 `location.replace()`도 사용합니다. 두 방식이 놓치기 쉬운 환경을 위해 수동으로 열 수 있는 링크를 함께 제공합니다.
