# snacking (간식왕)

이동식 간식 이벤트 케이터링 전문업체 [간식왕](https://blog.naver.com/lanzi758) 사이트.

## 🎯 프로젝트 상태

| | |
|---|---|
| **Mockup** | v0.3 배포 완료 → <https://info-gate.github.io/snacking-mockup/> |
| **Next.js 코드** | v0.1 셋업 (홈 완성, 나머지 stub) |
| **DB** | SQLite 로컬 (프로덕션 시 PostgreSQL) |
| **포트** | 7030 |
| **도메인 (예정)** | `snacking.wowpia.kr` |

## 📦 스택

- **Next.js 16** (App Router)
- **React 19**
- **Prisma 6**
- **Tailwind CSS 4** (@tailwindcss/postcss)
- **Radix UI** + shadcn 스타일
- **Lucide React** (아이콘)
- **Zod** (검증)
- **date-fns** (날짜)
- **bcryptjs**, **jose** (인증)

## 🚀 로컬 실행

```bash
# 1. 의존성 설치
npm install

# 2. 환경 변수 복사
cp .env.example .env

# 3. Prisma DB 초기화 (SQLite)
npm run db:migrate:dev -- --name init
npm run db:seed

# 4. 개발 서버 시작
npm run dev
# → http://localhost:7030
```

## 📄 페이지 구조

```
src/app/
├── layout.tsx              (root · html/body)
├── globals.css             (Tailwind + 디자인 토큰)
└── (site)/                 (프론트)
    ├── layout.tsx          (Header + Footer + MobileBottomBar)
    ├── page.tsx            (홈 · Hero · Marquee · WhySplit · CategoryTiles · CTA)
    ├── menu/
    ├── rental/
    ├── packages/
    ├── events/
    ├── calculator/
    ├── gallery/
    ├── reviews/
    ├── about/
    ├── quote/
    └── faq/
```

## 🎨 디자인 시스템

- **폰트**: Pretendard Variable + Fraunces (헤딩 세리프) + JetBrains Mono
- **컬러**: 브랜드 레드 `#E53935` · 옐로우 `#FFC107` · 웜 크림 `#FEFCF7`
- **스타일**: Bento Editorial (아시메트릭 그리드 + 매거진 세리프)
- **아이콘**: Lucide (이모지 사용 X)
- **자세히**: [docs/design-system/DESIGN.md](./docs/design-system/DESIGN.md)

## 📁 폴더 구조

```
c:\app\snacking\
├── docs/               (기획서 · design-system · mockup)
├── prisma/             (schema + seed)
├── public/images/      (로고 · 이미지)
├── src/
│   ├── app/            (Next.js App Router)
│   ├── components/     (Header/Footer/Hero/... 등)
│   └── lib/            (db, utils, brand)
├── package.json
├── tsconfig.json
├── next.config.ts
├── postcss.config.mjs
├── .env.example
├── .gitignore
└── README.md
```

## 📞 브랜드

- 전화: **010-2051-8444**
- 네이버 블로그: [lanzi758](https://blog.naver.com/lanzi758)
- 지역: 경남 기반 · 전국 출장

## 📝 문서

- [docs/PRD.md](./docs/PRD.md) — 제품 요구사항 (v0.2)
- [docs/IA.md](./docs/IA.md) — 정보 구조
- [docs/DATAMODEL.md](./docs/DATAMODEL.md) — 데이터 모델
- [docs/ROADMAP.md](./docs/ROADMAP.md) — 마일스톤 · 스택 결정
- [docs/design-system/DESIGN.md](./docs/design-system/DESIGN.md) — 디자인 시스템 v0.3
- [docs/mockup/](./docs/mockup/) — HTML mockup (11개 페이지)

---

_Powered by [Wowpia](https://wowpia.kr) · 관리 봉준_
