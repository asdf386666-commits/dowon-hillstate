# 힐스테이트 도원 센트럴 — 분양 홍보 · 방문예약 사이트

대구 중구 도원동 3-11번지 일원, **힐스테이트 도원 센트럴**(아파트 894세대 · 오피스텔 256실, 총 1,150세대)의
분양 홍보와 방문예약 접수를 위한 원페이지 사이트입니다. 참고 사이트(`힐스테이트도원센트럴.com`)의 메뉴 구조를
따르되, 현대 힐스테이트 브랜드 톤(딥 버건디 · 딥 네이비 · 샴페인 골드)으로 새로 디자인했습니다.

- 대표 분양문의 / 방문예약: **1800-1995** (헤더 · 모바일 하단 고정 바 · 푸터에서 `tel:` 즉시 연결)
- 방문예약 접수 메일: **21binibini@naver.com**
- 모델하우스 주소: 전화 예약 시 문자로 안내 (사이트·메타·JSON-LD에 상세 주소 미표기)

## 기술 스택

| 항목 | 내용 |
| --- | --- |
| 프레임워크 | Next.js 15 (App Router) + TypeScript |
| 스타일 | 자체 디자인 시스템 (`app/globals.css`), Pretendard 가변폰트 셀프호스팅 |
| 빌드 | `next build` → **정적 export**(`out/`) · 어느 정적 호스팅에도 배포 가능 |
| 폼 | FormSubmit AJAX 연동 + 실패 시 메일/전화 폴백 |

## 실행

```bash
npm install
npm run dev        # 개발 서버 (http://localhost:3000)
npx tsc --noEmit   # 타입 검사
npm run build      # 정적 빌드 → out/
python3 -m http.server 8080 --directory out   # 빌드 결과 미리보기
```

## 구성

```
app/
  layout.tsx          메타데이터 · 폰트 preload
  page.tsx            전체 섹션(히어로·핵심포인트·사업개요·입지환경·조감밴드·배치도·평면·특화·분양조건·방문예약·푸터)
  globals.css         디자인 토큰 · 섹션별 스타일 · 반응형
  icon.svg            파비콘
components/
  Header.tsx          스크롤 반응 헤더 · 데스크톱 내비 · 모바일 드로어 · 섹션 스크롤스파이
  ScrollReveal.tsx    IntersectionObserver 등장 애니메이션(reduced-motion 대응)
  TypeTabs.tsx        아파트 / 오피스텔 타입 표 탭
  PlanViewer.tsx      오피스텔 6타입 평면도 뷰어 (아파트 타입 제외)
  ReservationForm.tsx 방문예약 폼 · 검증 · FormSubmit 전송 · 완료/수동 폴백 모달
  icons.tsx           인라인 SVG 아이콘
lib/site.ts           단지 정보·타입·평면·특화 데이터 (상담북 기준)
public/images/        상담북에서 추출한 이미지 (아래 표)
docs/                 미리보기 스크린샷 · 캡처/폼 테스트 스크립트
```

## 이미지 출처 (상담북 PDF → 사이트)

모든 이미지는 첨부된 「힐스테이트 도원 센트럴 상담북」 PDF(71p)에서 **원본 화질 그대로 추출**했습니다.
가짜 건물 사진은 사용하지 않았습니다.

| 사이트 파일 | 상담북 페이지 | 사용 위치 |
| --- | --- | --- |
| `hero-cover.webp` | 1p 표지 투시도 | 히어로 배경 |
| `overview-render.webp` | 7p 사업개요 투시도 | 사업개요 |
| `location-map.webp` | 6p 입지환경 지도(도보권) | 입지환경 |
| `aerial-wide.webp` | 4p 광역조감도 | 조감 밴드 |
| `site-plan.webp` | 8p 단지배치도 | 단지배치도 |
| `plan-84a/84b/84c/99/107a/107b.webp` | 16~21p | (미사용 · 아파트 타입 제외) |
| `plan-ot-84a1/a2/a3/b1/b2/b3.webp` | 22~27p | 평면정보(오피스텔) |

단지 정보(규모·면적·세대수·주차)와 타입별 면적은 7p 사업개요 표, 평면 특징은 16~27p 도면 표기를 그대로 옮겼습니다.

## 방문예약 폼

- 입력: 성함 · 연락처 · 희망 방문일 · 희망 시간대 · 문의사항(선택) · **개인정보 수집·이용 동의(필수)**
- 전송: 1차 `POST https://formsubmit.co/ajax/21binibini@naver.com` (JSON, `_subject`/`_template`/`_captcha` 포함)
  → AJAX가 막히면(Cloudflare·CORS·미활성 등) 숨은 iframe을 대상으로 일반 `POST https://formsubmit.co/21binibini@naver.com` 을 자동 재전송
- 완료 시(AJAX 확인): 접수 요약 + 모델하우스 주소 문자 안내 문구 + 대표번호 1800-1995 안내 모달
- AJAX 미확인 시: "접수처로 전송했습니다 / 전달하지 못했습니다" 모달 + "메일로 보내기(mailto, 내용 미리 채움) / 내용 복사 / 전화 예약" 폴백

### FormSubmit 최초 1회 인증 (중요)

FormSubmit은 첫 접수 때 **21binibini@naver.com으로 인증 메일**을 보내고, 그 메일의 확인 링크를 한 번 눌러야
이후 접수가 정상 전달됩니다. 사이트 제작 단계에서는 대신 눌러줄 수 없으므로 **최초 1회는 직접 확인**이 필요합니다.

또한 제작 환경(데이터센터 IP)에서 `formsubmit.co`가 Cloudflare 관리 챌린지로 **HTTP 403**을 반환해,
자동 전송 성공 여부는 이 환경에서 검증하지 못했습니다(브라우저 fetch는 네트워크 오류로 실패 → 폴백 모달 정상 동작).
실사용 브라우저에서는 통상 정상 동작하지만, 배포 후 **실제 예약 1건으로 반드시 확인**하시고,
다른 폼 서비스를 쓰려면 `.env`에 엔드포인트만 바꾸면 됩니다.

```bash
# .env
NEXT_PUBLIC_FORM_ENDPOINT=https://api.web3forms.com/submit   # 예: Web3Forms/Formspree 등
NEXT_PUBLIC_SITE_URL=https://도메인
```

## 검증 결과

- `npx tsc --noEmit` 통과
- `npm run build` 통과 (정적 export, First Load JS 119kB)
- 데스크톱(1440×900) · 모바일(390×844) 렌더링 스크린샷: `docs/preview-desktop.png`, `docs/preview-mobile.png`
- 가로 스크롤 없음(양쪽 뷰포트 `scrollWidth == clientWidth`)
- 폼: 빈 제출 시 5개 필드 오류 표시, 정상 제출 시 접수 모달·전송 payload 확인 (`docs/test_form_success.py`)
- 폼 실패 경로: 자동 전송 불가 시 폴백 모달 표시 (`docs/test_form.py`)

## 배포 메모

- `npm run build` → `out/` 를 Vercel · Netlify · GitHub Pages · 일반 웹호스팅에 그대로 올리면 됩니다.
- `NEXT_PUBLIC_SITE_URL` 을 실제 도메인으로 지정하면 OG 이미지 경로가 절대 URL로 생성됩니다.
- GitHub 저장소: `https://github.com/asdf386666-commits/dowon-hillstate` (main 브랜치 → Vercel 자동 배포)
