# 간식왕 (snacking) — 로드맵 · 스택 · 인프라

> **작성일**: 2026-08-13
> **버전**: **v0.2** (이벤트 케이터링 업종 반영 — 결제 삭제, 견적 리드 중심)

---

## 1. 기술 스택 결정

| 레이어 | 선택 | 근거 |
|---|---|---|
| 프론트/서버 | Next.js 16 (App Router) + Tailwind + shadcn/ui | Wowpia D2C 표준 |
| ORM | Prisma 6 | 표준 |
| DB | PostgreSQL 16 (114 관리자 신청, `snacking_DB`) | 예약·상태·트랜잭션 안정성 |
| 인증 | Auth.js (관리자만) · Credentials | 회원가입 마찰 최소화, 고객은 비회원 조회 |
| 알림 | 솔라피(SOLAPI) (알림톡+SMS) + 텔레그램 봇 | 국내 정식 카톡 발송 · 사장님 즉시 알림 |
| 파일 스토리지 | 114 로컬 `/uploads/snacking/` → Cloudflare 서빙 | jlarovie 패턴 |
| 배포 | PM2 (`snacking-web`, `snacking-worker`) | Wowpia 표준 |
| 포트 | **7030** | INVENTORY 규칙 (7010 jlarovie / 7020 surveyfit 사용 중) |
| 외부노출 | Cloudflare Tunnel `wowpia-tunnel` → `snacking.wowpia.kr` | 표준 |
| 결제 | **없음** (B2B 견적→계약→계좌 정산). 관리자에 결제 상태 필드만 | 온라인 결제 불필요 |

---

## 2. 폴더 구조 (예정)

```text
c:\app\snacking\
├── docs\                    ← 기획·설계 문서
│   ├── PRD.md
│   ├── IA.md
│   ├── DATAMODEL.md
│   └── ROADMAP.md (본 파일)
├── prisma\
│   ├── schema.prisma
│   └── seed.ts
├── src\
│   ├── app\
│   │   ├── (site)\           ← 프론트
│   │   ├── admin\            ← 관리자
│   │   └── api\
│   ├── components\
│   ├── lib\
│   │   ├── db.ts
│   │   ├── auth.ts
│   │   ├── notify\           ← 솔라피·텔레그램
│   │   └── codes.ts          ← 견적 코드 발급
│   └── styles\
├── worker\                   ← 크론(리마인더 D-3/D-1·재전송)·리마인더
│   └── index.ts
├── public\
├── ecosystem.config.js       ← PM2
├── .env.example
├── package.json
└── CLAUDE.md                 ← 프로젝트 지침
```

---

## 3. 마일스톤 (개정)

| 단계 | 산출물 | 예상 |
|---|---|---|
| **M0 · 셋업** | 폴더/리포/PG DB 신청/PM2 등록/CF Tunnel 등록/INVENTORY | 1일 |
| **M1 · 프론트 뼈대·디자인 시스템** | Tailwind config·컬러(빨강 계열)·shadcn/ui 셋업·홈 뼈대·모바일 반응형 | 3–5일 |
| **M2 · 견적 문의 플로우** (사이트 심장) | 3-Step 폼·문의번호 발급·솔라피 알림톡·텔레그램 봇·`/quote/[code]` 조회 | 4–5일 |
| **M3 · 콘텐츠** (메뉴·장비·행사·갤러리) | 5개 카탈로그 페이지·관리자 CRUD·이미지 업로드·정렬 | 5–7일 |
| **M4 · 관리자 견적 관리** | 대시보드·리드 리스트·상세·상태·내부 코멘트·리포트·역할 | 4–5일 |
| **M5 · 신뢰 자산** | 후기·저널·브랜드·FAQ·SEO·OG·robots | 2일 |
| **M6 · 리마인더 & 다듬기** | D-3/D-1 크론·후기 요청 크론·에러페이지·백업·시연 | 2일 |
| **v2 (향후)** | 견적서 PDF 자동 생성·계약서 e-사인·요금 계산기·회원(재구매 담당자)·매출 리포트 확장 | — |

**MVP 총합 ≈ 21–27 작업일**

---

## 4. 인프라 셋업 체크리스트 (M0)

- [x] `c:\app\snacking\` 로컬 폴더 생성
- [x] `c:\app\snacking\docs\` 기획서 4종 저장 (PRD/IA/DATAMODEL/ROADMAP)
- [x] `c:\app\_meta\INVENTORY.md` 에 등록
- [ ] Git 로컬 저장소 초기화 + `.gitignore`
- [ ] GitHub private 리포 생성 (`snacking`) 및 push
- [ ] 114 관리자에게 **PostgreSQL DB 신청**
  - DB명: `snacking_DB`
  - 사용자: 관리자 지정 계정
  - 확장: 필요시 pg_trgm (검색용)
- [ ] Cloudflare Zero Trust → `wowpia-tunnel` → `snacking.wowpia.kr` → `http://localhost:7030` 추가
- [ ] 114 서버 `/home/pbj_app/snacking/` 배포 경로 생성
- [ ] PM2 ecosystem 등록 (`snacking-web` port 7030, `snacking-worker` cron)
- [ ] `.env` 채우기 (DATABASE_URL, NEXTAUTH_SECRET, SOLAPI_KEY, TELEGRAM_BOT_TOKEN, TELEGRAM_OPS_CHAT_ID)

---

## 5. 알림 이벤트 목록 (구현 순서)

| 순서 | eventKey | 트리거 | 채널 |
|---|---|---|---|
| 1 | `quote.created` | 견적 문의 등록 | 고객 알림톡 + 운영자 텔레그램 |
| 2 | `quote.contacted` | 관리자 상담 시작 클릭 | 고객 알림톡 |
| 3 | `quote.quoted` | 견적서 발송 (첨부 업로드 후) | 고객 알림톡 |
| 4 | `quote.confirmed` | 계약 확정 | 고객 알림톡 + 운영자 텔레그램 |
| 5 | `event.reminder_d3` | 행사 3일 전 크론 | 고객 알림톡 |
| 6 | `event.reminder_d1` | 행사 1일 전 크론 | 고객 알림톡 + SMS |
| 7 | `event.done_review_request` | 행사 3일 후 크론 | 고객 알림톡 |

---

## 6. Wowpia 표준 준수

- OS 계정: `pbj_app` 단일 사용
- 도메인: `snacking.wowpia.kr` (subdomain)
- SSH alias: `wowpia-114` (사이트별 alias 만들지 X)
- DB 위치: 114 관리자 신청 PG
- 외부 노출: Cloudflare Tunnel 전용 (직접 노출 X)
- 배포: PM2 호스트 직접 (Docker X)
- 포트: 7030 (7000번대 규칙)

---

## 7. 브랜드 · 톤 결정

| 항목 | 값 |
|---|---|
| Primary | `#E53935` (브랜드 레드) |
| Accent | `#FFC107` (브랜드 옐로우) |
| Background | `#FFFFFF` / `#FFF9E6` (웜 크림) |
| Text | `#1F1F1F` |
| Muted | `#F5F5F5` |
| Border | `#E5E5E5` |
| 폰트 (개발) | Inter · Pretendard 병행 (프로덕션 Pretendard) |
| 아이콘 | Lucide + 이모지 (경쾌한 톤) |

---

## 8. 결정 대기 (봉준님 확인)

1. **DB 신청 시점** — 지금 관리자 요청? M1 프론트 뼈대 후?
2. **GitHub 리포** — private 이름 `snacking` OK?
3. **솔라피 계정** — 사장님 사업자 정보 확보 뒤로 미룰지, dev-only stub 먼저?
4. **디자인 시안** — Figma MCP 한도 리셋 후 (내일) 새 이벤트 톤으로 재작업 or 유료 업그레이드?
5. **블로그 저작권** — 사장님 본인 소유 확인 후 사이트 사진 재게시 승인
6. **로고 원본** — 사장님으로부터 png/svg 요청
7. **연락처 검증** — 010-2051-8444 정식 사용 여부 · 인스타 URL

---

## 9. 이번 세션 진행 요약 (2026-08-13)

### 완료

- [x] 사이트 목적·요구사항 4-Q 인터뷰
- [x] 봉준님 답변 정리 (홈베이킹몰 가정)
- [x] docs/PRD·IA·DATAMODEL·ROADMAP v0.1 (홈베이킹몰 버전)
- [x] INVENTORY 등록 (port 7030, `snacking.wowpia.kr`)
- [x] Figma 파일 생성 + 브랜드 컬러/스페이싱/텍스트 스타일 셋업
- [x] Figma 홈 시안 v0.1 (홈베이킹 톤) — 스크린샷 검증 완료
- [x] Figma 카탈로그·상품 상세 시안 v0.1 시작 (부분)
- [x] **방향 재정립** — 봉준님 블로그 이미지 확인 후 "이동식 간식 이벤트 케이터링"으로 전환
- [x] docs/PRD·IA·DATAMODEL·ROADMAP **v0.2 재작성** (본 버전들)

### 미완료 (다음 세션)

- [ ] Figma 기존 홈베이킹 톤 시안 3개 삭제 (**MCP 한도 소진 - 내일 리셋 후**)
- [ ] Figma v0.2: 브랜드 컬러 빨강 계열 재정의
- [ ] Figma v0.2: 새 홈 시안 (Hero+로고 · 특징 · 인기메뉴 · 대여장비 · 행사 · 갤러리 · 후기 · 견적 CTA)
- [ ] Figma v0.2: 메뉴 카탈로그 · 견적 문의 폼 · 장비 대여 · 갤러리 시안
- [ ] 봉준님 준비물 수급 (로고·행사 사진·연락처 검증·FAQ)
