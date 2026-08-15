# 간식왕 (snacking) — 데이터 모델 초안

> **작성일**: 2026-08-13
> **버전**: **v0.2** (이벤트 케이터링 도메인 반영)
> **DB**: PostgreSQL 16 (114 관리자 신청 예정, `snacking_DB`)
> **ORM**: Prisma 6

---

## 1. 엔티티 개요

```text
User              운영자 계정 (owner/staff/bongjun)

MenuCategory      메뉴 카테고리 (팥빙수/주스/크로플/와플/...)
Menu              간식 메뉴 (70+개)
MenuImage         메뉴 사진

EquipmentCategory 장비 카테고리 (사계절/여름/겨울/공용)
Equipment         대여 장비 (20+개)
EquipmentImage    장비 사진

EventType         가능 행사 종류 (12종 카드)

Quote             견적 문의 (사이트 핵심)
QuoteMenu         문의-메뉴 관심 매핑
QuoteEquipment    문의-장비 관심 매핑
QuoteEvent        문의 상태 변경 히스토리
QuoteNote         운영자 내부 코멘트
QuoteAttachment   견적서/계약서 첨부

Album             갤러리 앨범 (행사 단위)
AlbumImage        앨범 사진

Review            후기
JournalPost       블로그 큐레이션 (Naver blog lanzi758)
Banner            메인 배너/프로모션

NotifyTemplate    알림 템플릿
NotifyLog         알림 발송 이력

Setting           시스템 설정 (키-값)
```

---

## 2. 관계 다이어그램 (텍스트)

```text
MenuCategory 1 ─── * Menu 1 ─── * MenuImage
                          * ─── * Equipment   (사용 기계 태그)

EquipmentCategory 1 ─── * Equipment 1 ─── * EquipmentImage

EventType (독립 · Quote.eventTypeId 참조)

Quote 1 ─── * QuoteMenu       * ─── 1 Menu
      1 ─── * QuoteEquipment  * ─── 1 Equipment
      1 ─── * QuoteEvent      (상태 히스토리)
      1 ─── * QuoteNote       (내부 코멘트)
      1 ─── * QuoteAttachment
      1 ─── * NotifyLog

Album 1 ─── * AlbumImage
      * ─── 1 EventType

User (관리자 로그·수정자 참조)
```

---

## 3. 스키마 초안 (Prisma 유사 형식)

```prisma
// ─────────────────────────── 사용자 (관리자만)
enum UserRole { OWNER STAFF BONGJUN }

model User {
  id           Int      @id @default(autoincrement())
  email        String   @unique
  passwordHash String
  name         String
  phone        String?
  role         UserRole @default(STAFF)
  isActive     Boolean  @default(true)
  createdAt    DateTime @default(now())
  updatedAt    DateTime @updatedAt
}

// ─────────────────────────── 메뉴
enum Season { ALL SUMMER WINTER SEASONAL }

model MenuCategory {
  id        Int      @id @default(autoincrement())
  slug      String   @unique
  name      String
  emoji     String?
  sortOrder Int      @default(0)
  isActive  Boolean  @default(true)
  menus     Menu[]
  createdAt DateTime @default(now())
}

model Menu {
  id          Int          @id @default(autoincrement())
  slug        String       @unique
  name        String
  categoryId  Int
  category    MenuCategory @relation(fields: [categoryId], references: [id])
  season      Season       @default(ALL)
  tags        String[]     // ["인기", "신상", "베스트", "매운맛" 등]
  shortDesc   String?
  longDesc    String?      // 마크다운
  isPopular   Boolean      @default(false)
  isActive    Boolean      @default(true)
  sortOrder   Int          @default(0)
  images      MenuImage[]
  equipment   MenuEquipment[]   // 이 메뉴를 만들려면 필요한 장비들
  quoteLinks  QuoteMenu[]
  createdAt   DateTime     @default(now())
  updatedAt   DateTime     @updatedAt

  @@index([categoryId, isActive])
  @@index([isPopular])
}

model MenuImage {
  id        Int     @id @default(autoincrement())
  menuId    Int
  menu      Menu    @relation(fields: [menuId], references: [id], onDelete: Cascade)
  url       String
  sortOrder Int     @default(0)
  isPrimary Boolean @default(false)
}

// ─────────────────────────── 장비
model EquipmentCategory {
  id        Int         @id @default(autoincrement())
  slug      String      @unique
  name      String      // "사계절", "여름 한정", "겨울 한정", "기타·공용"
  season    Season      @default(ALL)
  sortOrder Int         @default(0)
  isActive  Boolean     @default(true)
  items     Equipment[]
}

model Equipment {
  id           Int                @id @default(autoincrement())
  slug         String             @unique
  name         String             // "솜사탕기계", "붕어빵기계" ...
  categoryId   Int
  category     EquipmentCategory  @relation(fields: [categoryId], references: [id])
  specs        Json?              // { power: "220V", size: "70x60x100", capacity: "100인/시간" }
  shortDesc    String?
  longDesc     String?
  cautions     String?            // 설치 조건·전기·공간
  isActive     Boolean            @default(true)
  sortOrder    Int                @default(0)
  images       EquipmentImage[]
  menus        MenuEquipment[]    // 이 장비로 만들 수 있는 메뉴들
  quoteLinks   QuoteEquipment[]
  createdAt    DateTime           @default(now())

  @@index([categoryId, isActive])
}

model EquipmentImage {
  id          Int       @id @default(autoincrement())
  equipmentId Int
  equipment   Equipment @relation(fields: [equipmentId], references: [id], onDelete: Cascade)
  url         String
  sortOrder   Int       @default(0)
  isPrimary   Boolean   @default(false)
}

// 다대다: 메뉴 <-> 장비
model MenuEquipment {
  menuId      Int
  equipmentId Int
  menu        Menu       @relation(fields: [menuId], references: [id], onDelete: Cascade)
  equipment   Equipment  @relation(fields: [equipmentId], references: [id], onDelete: Cascade)
  @@id([menuId, equipmentId])
}

// ─────────────────────────── 행사 종류
model EventType {
  id          Int      @id @default(autoincrement())
  slug        String   @unique
  name        String   // "기업 복지 행사", "학교 체육대회" 등
  emoji       String?
  shortDesc   String?
  longDesc    String?
  sortOrder   Int      @default(0)
  isActive    Boolean  @default(true)
  albums      Album[]
  quotes      Quote[]
}

// ─────────────────────────── 견적 문의 (사이트 핵심)
enum QuoteStatus {
  NEW           // 신규 접수
  CONTACTED     // 상담중
  QUOTED        // 견적 발송
  CONFIRMED     // 확정 (계약)
  DONE          // 완료
  LOST          // 실패 (경쟁 이탈 등)
  CANCELLED     // 취소
}

enum GuestRange { UP_TO_50 R_50_200 R_200_500 OVER_500 }
enum BudgetRange { NEGOTIABLE UP_TO_100 R_100_300 R_300_500 OVER_500 }
enum PaymentStatus { NONE DEPOSIT_PAID FULLY_PAID REFUNDED }

model Quote {
  id             Int           @id @default(autoincrement())
  code           String        @unique   // "Q-20260813-0001"

  // 담당자 정보
  organizationName String        // 회사·학교·기관
  contactName      String
  phone            String
  email            String?
  needsTaxInvoice  Boolean       @default(false)

  // 행사 정보
  eventTypeId    Int?
  eventType      EventType?    @relation(fields: [eventTypeId], references: [id])
  eventDate      DateTime      @db.Date
  eventEndDate   DateTime?     @db.Date       // 종일 행사가 아닐 때
  province       String?       // 시/도
  city           String?       // 시/군/구
  addressDetail  String?
  guestRange     GuestRange
  budgetRange    BudgetRange   @default(NEGOTIABLE)

  // 관심 · 메모
  memo           String?
  menus          QuoteMenu[]
  equipment      QuoteEquipment[]

  // 관리
  status         QuoteStatus   @default(NEW)
  assigneeId     Int?          // User.id
  paymentStatus  PaymentStatus @default(NONE)
  finalAmount    Int?          // 확정 금액 (원)
  events         QuoteEvent[]
  notes          QuoteNote[]
  attachments    QuoteAttachment[]
  notifyLogs     NotifyLog[]

  createdAt      DateTime      @default(now())
  updatedAt      DateTime      @updatedAt

  @@index([status, createdAt])
  @@index([phone])
  @@index([eventDate])
}

model QuoteMenu {
  quoteId  Int
  menuId   Int
  quote    Quote @relation(fields: [quoteId], references: [id], onDelete: Cascade)
  menu     Menu  @relation(fields: [menuId], references: [id])
  @@id([quoteId, menuId])
}

model QuoteEquipment {
  quoteId     Int
  equipmentId Int
  quote       Quote     @relation(fields: [quoteId], references: [id], onDelete: Cascade)
  equipment   Equipment @relation(fields: [equipmentId], references: [id])
  @@id([quoteId, equipmentId])
}

model QuoteEvent {
  id         Int          @id @default(autoincrement())
  quoteId    Int
  quote      Quote        @relation(fields: [quoteId], references: [id], onDelete: Cascade)
  fromStatus QuoteStatus?
  toStatus   QuoteStatus
  memo       String?
  actorId    Int?
  createdAt  DateTime     @default(now())
}

model QuoteNote {
  id         Int      @id @default(autoincrement())
  quoteId    Int
  quote      Quote    @relation(fields: [quoteId], references: [id], onDelete: Cascade)
  authorId   Int?
  body       String
  createdAt  DateTime @default(now())
}

model QuoteAttachment {
  id         Int      @id @default(autoincrement())
  quoteId    Int
  quote      Quote    @relation(fields: [quoteId], references: [id], onDelete: Cascade)
  kind       String   // "quote_pdf" | "contract" | "invoice" | "misc"
  fileName   String
  url        String
  uploadedBy Int?
  uploadedAt DateTime @default(now())
}

// ─────────────────────────── 갤러리
model Album {
  id          Int          @id @default(autoincrement())
  slug        String       @unique
  title       String
  eventTypeId Int?
  eventType   EventType?   @relation(fields: [eventTypeId], references: [id])
  eventDate   DateTime?    @db.Date
  location    String?
  coverImage  String
  description String?
  isPublished Boolean      @default(false)
  publishedAt DateTime?
  images      AlbumImage[]
  createdAt   DateTime     @default(now())

  @@index([isPublished, publishedAt])
  @@index([eventTypeId])
}

model AlbumImage {
  id        Int     @id @default(autoincrement())
  albumId   Int
  album     Album   @relation(fields: [albumId], references: [id], onDelete: Cascade)
  url       String
  caption   String?
  sortOrder Int     @default(0)
}

// ─────────────────────────── 후기·저널·배너
model Review {
  id          Int      @id @default(autoincrement())
  authorLabel String   // "○○기업 총무팀" · "○○대 학생회장"
  content     String
  rating      Int?     // 1-5
  eventDate   DateTime? @db.Date
  eventTypeName String?
  imageUrls   String[]
  isPublished Boolean  @default(false)
  publishedAt DateTime?
  createdAt   DateTime @default(now())
}

model JournalPost {
  id          Int      @id @default(autoincrement())
  title       String
  excerpt     String?
  coverImage  String?
  blogUrl     String   // https://blog.naver.com/lanzi758/...
  publishedAt DateTime
  isFeatured  Boolean  @default(false)
  sortOrder   Int      @default(0)
}

model Banner {
  id         Int      @id @default(autoincrement())
  title      String?
  image      String
  link       String?
  sortOrder  Int      @default(0)
  activeFrom DateTime?
  activeTo   DateTime?
  isActive   Boolean  @default(true)
}

// ─────────────────────────── 알림
enum NotifyChannel { KAKAO_ALIMTALK KAKAO_FRIENDTALK SMS LMS TELEGRAM EMAIL }
enum NotifyStatus  { PENDING SENT FAILED }

model NotifyTemplate {
  id        Int           @id @default(autoincrement())
  eventKey  String        @unique  // "quote.created", "quote.contacted", ...
  channel   NotifyChannel
  subject   String?
  body      String
  variables String[]
  isActive  Boolean       @default(true)
  updatedAt DateTime      @updatedAt
}

model NotifyLog {
  id           Int             @id @default(autoincrement())
  templateId   Int?
  channel      NotifyChannel
  recipient    String
  payload      Json
  status       NotifyStatus    @default(PENDING)
  providerId   String?
  errorMessage String?
  sentAt       DateTime?
  createdAt    DateTime        @default(now())

  quoteId      Int?
  quote        Quote?          @relation(fields: [quoteId], references: [id])

  @@index([status, createdAt])
}

// ─────────────────────────── 설정
model Setting {
  key       String   @id
  valueJson Json
  updatedAt DateTime @updatedAt
}
```

---

## 4. 코드 발급 규칙

- 견적 문의번호: `Q-YYYYMMDD-XXXX` (일별 4자리 순번)
- 앨범 slug: `title-YYYYMM-nn` (관리자에서 편집 가능)

---

## 5. 인덱스·성능 메모

- `Quote(status, createdAt DESC)` — 관리자 리스트 · 대시보드
- `Quote(phone)` — 고객 조회
- `Quote(eventDate)` — 다가오는 행사 리마인더 크론
- `NotifyLog(status, createdAt)` — 재전송 배치
- `Album(isPublished, publishedAt DESC)` — 프론트 최신 갤러리

---

## 6. Seed 데이터 (초기)

### 6-1. MenuCategory (11개)

팥빙수 · 주스·음료 · 크로플·와플 · 커피콩빵·붕어빵 · 팝콘·솜사탕 · 츄러스·아이스크림 · 떡볶이·어묵·타코야끼 · 호떡·호빵·군고구마 · 닭꼬치·핫도그·순대 · 케이터링·특별 · 계절 한정

### 6-2. Menu (블로그에서 파악한 대표 70+)

봉준님이 블로그 카탈로그 게시글 정리 예정. 초기 30개 정도만 우선.

### 6-3. EquipmentCategory (4개)

사계절 · 여름 한정 · 겨울 한정 · 기타·공용

### 6-4. Equipment (블로그에서 20+)

솜사탕기계 · 팝콘기계 · 츄러스기계 · 원두커피기계 · 냉음료디스펜서기계 · 닭꼬치기계 · 떡볶이기계 · 초코퐁듀기계 · 커피콩빵기계 · (여름) 슬러시기계 · 소프트아이스크림기계 · 팥빙수기계 · 디스펜서 · 냉동고 · (겨울) 붕어빵기계 · 와플기계 · 오뎅기계 · 호빵기계 · 순대기계 · 4단찜기 · 호떡기계 · 군고구마기계 · (공용) 볶음철판 · 온장고 · 전자레인지 · 이벤트룰렛

### 6-5. EventType (12개)

기업 복지 · 직원 간식 이벤트 · 창립기념 · 학교 체육대회 · 대학교 축제 · 병원 이벤트 · 관공서 · 교회 및 사찰 · 지역축제 · 어린이 행사 · 아파트 행사 · 오픈 행사

### 6-6. NotifyTemplate (7개 기본)

`quote.created` · `quote.contacted` · `quote.quoted` · `quote.confirmed` · `event.reminder_d3` · `event.reminder_d1` · `event.done_review_request`

### 6-7. User

초기 `bongjun` 최고관리자 1명 + `owner`(사장님) placeholder

### 6-8. Setting

- `brand.name` = "간식왕"
- `brand.phoneOfficial` = "010-2051-8444"
- `brand.instagram` = "https://instagram.com/..." (봉준님 확인 필요)
- `brand.blog` = "https://blog.naver.com/lanzi758"
- `brand.region.home` = "경남"
- `brand.regions.available` = ["전국"]
- `quote.avgResponseHours` = 6
- `notify.solapi_key` = env
- `notify.telegram.bot_token` = env
- `notify.telegram.ops_chat_id` = env
