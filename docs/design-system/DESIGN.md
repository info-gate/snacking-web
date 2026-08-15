# 간식왕 (snacking) — 디자인 시스템 v0.2 · Bento Editorial

> 작성일 2026-08-13 · Pattern: Lead Magnet + Form · Style: Bento Editorial (Bento Grid + Editorial 하이브리드)
> 근거: `ui-ux-pro-max` 스킬 리서치 결과 + Wowpia 표준

---

## 1. 방향 요약

**Bento Editorial** — 신뢰 70% + 활기 30% 의 절충.
사이트 주 타겟이 B2B 담당자(기업 총무·학교 학생회·관공서·병원)이므로 프로페셔널함이 우선.
동시에 브랜드 성격이 이벤트·간식이므로 아시메트릭 카드·큰 사진·따뜻한 오프-화이트로 활기 유지.

- **벤치마크**: Apple(bento), Airbnb(editorial hero), Toss Business(신뢰), 라이너·리니어(정제된 여백)

---

## 2. 컬러 팔레트

### 2-1. 브랜드
| 토큰 | Hex | 용도 |
|---|---|---|
| `--color-brand-red` | `#E53935` | 로고·CTA 프라이머리 (기존 유지) |
| `--color-brand-red-dark` | `#B71C1C` | 호버·눌림 |
| `--color-brand-red-soft` | `#FFF5F4` | 프라이머리 배경 소프트 |
| `--color-brand-yellow` | `#FFC107` | 로고 옐로우·강조점(스팟 사용) |
| `--color-brand-yellow-soft` | `#FFFBE6` | 옐로우 배경 소프트 |

### 2-2. 뉴트럴 (웜 톤)
| 토큰 | Hex | 용도 |
|---|---|---|
| `--color-ink` | `#171310` | 프라이머리 텍스트 (deep warm black) |
| `--color-ink-2` | `#6B5F52` | 세컨더리 텍스트 (warm gray) |
| `--color-ink-3` | `#A69B8C` | 뮤티드 텍스트 |
| `--color-line` | `#E8E1D3` | 얇은 보더 (subtle) |
| `--color-line-strong` | `#D6CCB8` | 강한 보더 |
| `--color-bg` | `#FEFCF7` | 메인 배경 (오프-화이트, 웜 크림) |
| `--color-surface` | `#FFFFFF` | 카드·서피스 |
| `--color-surface-2` | `#F5F0E6` | 섹션 구분 배경 |
| `--color-surface-inverse` | `#171310` | 다크 섹션 |

### 2-3. 시맨틱
| 토큰 | Hex | 용도 |
|---|---|---|
| `--color-success` | `#10B981` | 성공·확정 |
| `--color-warning` | `#F59E0B` | 경고·상담중 |
| `--color-info` | `#2563EB` | 정보·견적완료 |
| `--color-danger` | `#DC2626` | 위험·삭제 |

---

## 3. 타이포그래피

### 3-1. 폰트 스택
- **Pretendard Variable** — 본문·헤딩 기본 (한글·영문 모두 안정)
- **Fredoka** — 대형 디스플레이 헤드라인 액센트만 (Hero H1 등)
- **JetBrains Mono** — Eyebrow·태그·수치 강조

```css
@import url('https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable.css');
@import url('https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&family=JetBrains+Mono:wght@500;700&display=swap');
```

### 3-2. Type scale (16px base · 1.25 ratio 근접)
| 이름 | Size | Line | Weight | 용도 |
|---|---|---|---|---|
| `display-xl` | 72px | 0.95 | 700 (Fredoka) | Hero 헤드라인 |
| `display-lg` | 56px | 1.0 | 700 (Fredoka) | 큰 페이지 헤드 |
| `h1` | 40px | 1.1 | 700 | 페이지 타이틀 |
| `h2` | 32px | 1.15 | 700 | 섹션 헤드 |
| `h3` | 24px | 1.25 | 600 | 서브 섹션 |
| `h4` | 20px | 1.3 | 600 | 카드 타이틀 |
| `body-lg` | 18px | 1.6 | 400 | Hero sub · 강조 본문 |
| `body` | 16px | 1.65 | 400 | 기본 본문 |
| `body-sm` | 14px | 1.55 | 400 | 보조 본문 |
| `caption` | 13px | 1.4 | 500 | 캡션 |
| `label` | 12px | 1.4 | 600 · uppercase · tracking 0.08em | 라벨 |
| `eyebrow` | 11px | 1.2 | 700 · uppercase · tracking 0.14em (Mono) | 섹션 상단 킥커 |

모바일: display/h1/h2 는 각각 -12/-8/-6 만큼 축소.

---

## 4. Spacing (4-scale)

`4 · 8 · 12 · 16 · 20 · 24 · 32 · 40 · 48 · 64 · 80 · 96 · 120 · 160`

- 컴포넌트 내부: 12–24
- 카드 간 gap: 20–32
- 섹션 사이 패딩: 96–128 (모바일 64–80)
- 컨테이너 max-w: 1280px (편집자 그리드)

---

## 5. Radius · Shadow

### Radius
| 이름 | 값 |
|---|---|
| `rounded-sm` | 8px |
| `rounded-md` | 12px |
| `rounded-lg` | 16px |
| `rounded-xl` | 24px |
| `rounded-2xl` | 32px |
| `rounded-full` | 999px |

기본 카드/미디어: `rounded-xl` (24). 버튼: `rounded-full`.

### Shadow (매우 얕게, 웜 톤)
- `shadow-xs`: `0 1px 2px 0 rgb(23 19 16 / 0.04)`
- `shadow-sm`: `0 2px 4px -1px rgb(23 19 16 / 0.05)`
- `shadow-md`: `0 4px 12px -2px rgb(23 19 16 / 0.06)`
- `shadow-lg`: `0 12px 32px -8px rgb(23 19 16 / 0.08)`
- `shadow-xl`: `0 24px 48px -12px rgb(23 19 16 / 0.10)`
- `shadow-cta`: `0 10px 24px -6px rgb(229 57 53 / 0.35)`

카드 기본 shadow-sm · 호버 shadow-md + translateY(-2px).

---

## 6. 컴포넌트 규격

### 6-1. Button
| Variant | 배경 | 텍스트 | 보더 | Shadow |
|---|---|---|---|---|
| primary | `brand-red` | white | – | `shadow-cta` |
| primary-dark | `ink` | white | – | `shadow-md` |
| secondary | white | `ink` | 1px `line-strong` | – |
| ghost | transparent | `ink` | – | – |

Size: sm (h36 px16 text-sm) · md (h44 px20 text-base) · lg (h56 px28 text-lg)
Rounded-full · 호버 시 translateY(-1) + shadow-lg
Focus ring: 3px `brand-red-soft` + `brand-red` outer

### 6-2. Card (Bento)
- 배경 `surface` · 라운드 `xl` (24) · 보더 `1px line` · Shadow `sm`
- Padding 24–32
- 호버: translateY(-2) + shadow-md + boder color darken

### 6-3. Badge
- 배경 semantic soft · 텍스트 semantic 진한 · 라운드 `md`
- Padding 4/10 · 텍스트 `caption` (13) 볼드

### 6-4. Section Header
```
[EYEBROW (mono uppercase)]
[H2 큰 헤드]
[body-lg subheading]
```
좌 정렬 · 우측에 "전체 보기 →" 링크 (label 스타일)

### 6-5. Icon
- **이모지 사용 금지** (Rule §4 no-emoji-icons)
- **Lucide** 인라인 SVG 사용 (`<script src="https://unpkg.com/lucide@latest">` + `lucide.createIcons()`)
- 크기: sm 16 · md 20 · lg 24 · xl 32
- Stroke width 1.75 (통일)

---

## 7. 애니메이션

- 모든 상태 전환: `duration-200` · `ease-out`
- 호버: 카드 `translateY(-2px) + shadow` · 버튼 `translateY(-1px) + shadow` · 링크 언더라인
- 로딩: 200-300ms 이내 스켈레톤
- Scroll reveal: fade + translateY(16px) · IntersectionObserver 200ms stagger
- `prefers-reduced-motion: reduce` 존중

---

## 8. Bento Grid 원칙

- 12 컬럼 그리드 (`grid-cols-12`) · 모바일 1 컬럼 → 태블릿 2 → 데스크톱 3–4
- 카드 spans:
  - 1×1 (기본) · 2×1 (와이드) · 1×2 (톨) · 2×2 (히어로)
- 아시메트릭 배치: 홈 Hero 우측 3–4카드 다양한 크기, 인기 메뉴 12개 그리드에서 몇 개는 span-2
- Gap 20 (모바일) · 24–32 (데스크톱)
- 카드 내 콘텐츠 정렬 유연 (탑/보텀)

---

## 9. 이미지 처리

- aspect-ratio 유지: 1/1 (정사각) · 4/3 (와이드) · 3/4 (톨) · 21/9 (배너)
- object-fit: cover
- 라운드 xl (24)
- 프리로드: hero 이미지만
- 지연 로딩: `loading="lazy"` 히어로 외 전부
- 실제 사진 없을 시 → 웜 톤 그라디언트 placeholder (fake-photo 클래스, 하지만 이모지 X)

---

## 10. Anti-Patterns (Ban 목록)

기존 v0.1에서 발견된 AI 느낌·아마추어 흔적:
- ❌ 이모지를 아이콘으로 사용 (👑 🍧 🥐 → Lucide SVG로)
- ❌ 원색 그라디언트 (fake-photo-*) → 웜 뉴트럴 그라디언트 or 실사
- ❌ 모든 카드 동일 크기 · 균일 그리드 → 아시메트릭 Bento
- ❌ "★★★★★" 텍스트 별점 → 실제 SVG star
- ❌ 과도한 이모지 (섹션 헤더에 🎯 🍿 🎪) → Lucide + Eyebrow 라벨
- ❌ 원형 아바타 색깔로만 구분 → 이니셜 or 아이콘
- ❌ 5색 이상 팔레트 · 다중 액센트 → 3색 이하 · 뮤티드
- ❌ 그림자 진하게 → 얇게 (shadow-sm 기본)
- ❌ text-neutral 남발 → 시맨틱 토큰 (`ink-2`, `ink-3`)

---

## 11. Reduced-motion, A11y

- 모든 텍스트 contrast >= 4.5:1 (WCAG AA)
- Focus ring 명확 (3px 소프트 링)
- Touch target >= 44×44
- ARIA labels: 아이콘만 버튼에 `aria-label`
- 폼: label 명시 · 에러 필드 근처 · aria-live
- `prefers-reduced-motion: reduce` 시 애니메이션 비활성

---

## 12. Tailwind Config (참고)

```js
tailwind.config = {
  theme: {
    extend: {
      colors: {
        brand: { red:'#E53935', 'red-dark':'#B71C1C', 'red-soft':'#FFF5F4',
                 yellow:'#FFC107', 'yellow-soft':'#FFFBE6' },
        ink:    { DEFAULT:'#171310', 2:'#6B5F52', 3:'#A69B8C' },
        line:   { DEFAULT:'#E8E1D3', strong:'#D6CCB8' },
        surface:{ DEFAULT:'#FFFFFF', 2:'#F5F0E6', inverse:'#171310' },
        bg:     '#FEFCF7',
      },
      fontFamily: {
        sans: ['Pretendard Variable', 'Pretendard', 'system-ui', 'sans-serif'],
        display: ['Fredoka', 'Pretendard Variable', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        xs:'0 1px 2px 0 rgb(23 19 16 / 0.04)',
        sm:'0 2px 4px -1px rgb(23 19 16 / 0.05)',
        md:'0 4px 12px -2px rgb(23 19 16 / 0.06)',
        lg:'0 12px 32px -8px rgb(23 19 16 / 0.08)',
        xl:'0 24px 48px -12px rgb(23 19 16 / 0.10)',
        cta:'0 10px 24px -6px rgb(229 57 53 / 0.35)',
      },
    },
  },
};
```

---

## 13. Deliverable

이 시스템으로 재작성할 파일:
- `index.html` (홈) — 이 세션에서 재작성
- 이후: `quote.html`, `menu.html`, `rental.html`, `gallery.html`, `faq.html` — 확정 후 순차
