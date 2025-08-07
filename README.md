
# plugins turborepo

모노레포 기반 플러그인 테스트

## Turborepo 개념

Turborepo는 JavaScript/TypeScript 모노레포를 위한 고성능 빌드 시스템입니다.

### 주요 특징

1. **증분 빌드 (Incremental Builds)**
   - 변경된 패키지만 다시 빌드하여 시간 절약
   - 의존성 그래프를 분석하여 필요한 작업만 실행

2. **원격 캐싱 (Remote Caching)**
   - 팀원들과 빌드 결과를 공유
   - CI/CD에서 이전 빌드 결과 재사용 가능

3. **병렬 실행 (Parallel Execution)**
   - 독립적인 작업들을 동시에 실행
   - CPU 코어를 최대한 활용

4. **태스크 파이프라인 (Task Pipeline)**
   - 작업 간의 의존성을 정의
   - 올바른 순서로 작업 실행 보장

### 주요 명령어

- `turbo build`: 모든 패키지 빌드
- `turbo dev`: 개발 서버 실행
- `turbo test`: 테스트 실행
- `turbo lint`: 린트 검사
- `turbo login`: Turborepo 클라우드에 로그인 (원격 캐싱용)

## 프로젝트 구조 분석

이 프로젝트는 **Turborepo + pnpm workspace**를 활용한 모노레포 구조로 설계되었습니다.

### 디렉토리 구조

```text
polanotes-plugins-turborepo/
├── apps/                    # 폴라노트 플러그인 애플리케이션들
│   └── (여기에 실제 플러그인 프로젝트들 추가)
├── packages/               # 공유 패키지들
│   ├── ui/                 # UI 컴포넌트 라이브러리
│   ├── assets/             # 공통 리소스 (폰트, 아이콘, 이미지)
│   ├── tailwind-config/    # Tailwind CSS 설정 및 스타일
│   ├── eslint-config/      # ESLint 설정 공유
│   └── typescript-config/  # TypeScript 설정 공유
├── package.json            # 루트 패키지 설정
├── turbo.json             # Turborepo 태스크 설정
└── pnpm-workspace.yaml    # pnpm 워크스페이스 설정
```

### 핵심 구성 요소

#### 1. **apps (폴라노트 플러그인들)**

- 이 폴더에 실제 폴라노트 플러그인 프로젝트들을 추가하세요
- 각 플러그인은 독립적인 애플리케이션으로 구성
- 공통 UI 컴포넌트와 설정을 `packages/`에서 공유

#### 2. **packages (공유 라이브러리)**

- **@repo/ui**: 재사용 가능한 React 컴포넌트 라이브러리
- **@repo/assets**: 공통 리소스 (폰트, 아이콘, 이미지, 로고)
- **@repo/tailwind-config**: Tailwind CSS 설정 및 공통 스타일
- **@repo/eslint-config**: 프로젝트 전체에서 사용할 ESLint 규칙
- **@repo/prettier-config**: 코드 포맷팅을 위한 Prettier 설정
- **@repo/typescript-config**: TypeScript 설정 템플릿

## 코드 품질 도구

### ESLint 설정

이 프로젝트는 엄격한 코딩 스타일을 적용합니다:

- **화살표 함수 강제**: 모든 함수는 화살표 함수로만 작성
- **React 컴포넌트**: 반드시 화살표 함수로 정의
- **미사용 import 자동 제거**: `unused-imports` 플러그인 사용
- **TypeScript**: any 타입 허용, 엄격한 타입 검사

```bash
# ESLint 검사
pnpm lint

# ESLint 자동 수정
pnpm lint:fix
```

### Prettier 설정

통일된 코드 포맷팅을 위한 설정:

- 80자 줄 제한
- 2칸 들여쓰기
- 세미콜론 없음
- 싱글 쿼트 사용
- 후행 쉼표 ES5 호환

```bash
# 코드 포맷팅
pnpm format

# 포맷팅 확인
pnpm format:check
```

### 사용 방법

#### 개발 환경 시작

```bash
# 모든 플러그인을 동시에 개발 모드로 실행
pnpm dev

# 특정 플러그인만 실행
pnpm --filter <plugin-name> dev
```

#### 빌드 및 배포

```bash
# 모든 패키지와 플러그인 빌드
pnpm build

# 특정 플러그인만 빌드
pnpm --filter <plugin-name> build
```

#### 패키지 관리

```bash
# 루트에서 의존성 설치
pnpm install

# 특정 플러그인에 패키지 추가
pnpm --filter <plugin-name> add lodash
pnpm --filter @repo/ui add -D @types/react
```

#### 코드 품질 관리

```bash
# 전체 프로젝트 린트 검사
pnpm lint

# 타입 체크
pnpm check-types

# 코드 포맷팅
pnpm format
```

### 권장 개발 워크플로우

1. **새 폴라노트 플러그인 개발**
   - `apps/` 폴더에 새 플러그인 프로젝트 생성
   - `@repo/ui`의 공통 컴포넌트 활용

2. **공통 UI 컴포넌트 개발**
   - `packages/ui/src/`에 재사용 가능한 컴포넌트 작성
   - 모든 플러그인에서 `@repo/ui`로 import하여 사용

3. **설정 변경**
   - ESLint 규칙: `packages/eslint-config/`
   - TypeScript 설정: `packages/typescript-config/`

### 새 플러그인 추가 방법

1. `apps/` 폴더에 새 프로젝트 생성

2. `package.json`에서 공유 패키지 의존성 추가:

   ```json
   {
     "dependencies": {
       "@repo/ui": "workspace:*"
     },
     "devDependencies": {
       "@repo/tailwind-config": "workspace:*",
       "@repo/eslint-config": "workspace:*",
       "@repo/typescript-config": "workspace:*"
     }
   }
   ```

3. Tailwind CSS 설정:

   ```js
   // tailwind.config.js
   module.exports = {
     ...require("@repo/tailwind-config"),
     content: [
       "./src/**/*.{js,ts,jsx,tsx}",
       "../../packages/ui/src/**/*.{js,ts,jsx,tsx}",
     ],
   };
   ```

4. CSS 파일에 Tailwind 스타일 import:

   ```css
   /* globals.css */
   @import "@repo/tailwind-config/globals.css";
   ```

5. 루트에서 `pnpm install`로 의존성 설치

6. `pnpm --filter <plugin-name> dev`로 개발 시작

