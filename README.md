# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## 수익화 가이드 (Google 애드센스 + 쿠팡 파트너스)

이 사이트에는 광고 슬롯(`src/components/AdSlot.jsx`)과 제휴 상품 섹션(`src/components/AffiliateProducts.jsx`)이 이미 구현되어 있습니다. 아래 절차를 따르면 실제 수익화를 시작할 수 있습니다. **코드만으로는 계좌 입금까지 자동으로 이어지지 않으며, 아래 외부 절차(승인·가입)와 어느 정도의 방문자 트래픽이 반드시 필요합니다.**

### 1. 배포부터 하기
- 이미 `gh-pages`가 설치되어 있습니다. `package.json`에 `"deploy": "vite build && gh-pages -d dist"` 스크립트를 추가하고 `npm run deploy`로 GitHub Pages에 올리거나, Vercel/Netlify에 리포지토리를 연결하면 몇 분 안에 실제 도메인이 생깁니다.
- 애드센스 승인 심사에는 **실제 방문 가능한 URL**이 필요합니다.

### 2. Google 애드센스 신청
1. https://www.google.com/adsense 에서 계정을 만들고 배포한 사이트 URL로 신청합니다.
2. 승인까지 보통 며칠~몇 주가 걸리며, 콘텐츠(개인정보처리방침 포함, 이미 `public/privacy.html`에 있음)와 최소한의 트래픽이 있어야 승인 확률이 높아집니다.
3. 승인 후 발급된 `ca-pub-XXXXXXXXXXXXXXXX` 값을 `.env` 파일에 `VITE_ADSENSE_PUBLISHER_ID`로 설정하고, 광고 단위를 만들어 `VITE_ADSENSE_AD_SLOT`에 슬롯 ID를 넣으세요 (`.env.example` 참고).
4. `public/ads.txt`의 `pub-0000000000000000` 부분을 실제 게시자 ID로 교체하세요. (애드센스 수익 인증에 필수)

### 3. 쿠팡 파트너스 신청
1. https://partners.coupang.com 에서 가입하고 승인을 받습니다.
2. "링크 생성"에서 고양이 용품(캣타워, 장난감, 간식 등)을 검색해 파트너스 링크를 발급받습니다.
3. `src/config/monetization.js`의 `affiliateProducts` 배열에서 `href` 값을 실제 발급받은 링크로 교체하세요.
4. 수수료 고지 문구(쿠팡 파트너스 활동 표기)는 이미 화면과 개인정보처리방침에 포함되어 있습니다 — 필수 고지이므로 삭제하지 마세요.

### 4. 트래픽 확보 (수익의 핵심 변수)
광고/제휴 수익은 방문자 수에 비례합니다. 월 100만원 수준을 목표로 한다면:
- 쇼츠/릴스/틱톡에 춤추는 고양이 GIF·영상을 짧게 편집해 공유하고 사이트 링크를 프로필에 노출
- 커뮤니티(고양이 관련 카페, 디시인사이드, 인스타그램 해시태그 등)에 자연스럽게 공유
- 검색 유입을 위해 `index.html`의 메타 설명/타이틀을 꾸준히 다듬고 콘텐츠(예: "고양이 춤 종류", "고양이가 춤추는 이유" 같은 글)를 추가해 SEO 강화
- 대략적인 감(광고 단가·트래픽에 따라 매우 유동적): 애드센스는 방문자당 몇 원~수십 원 수준의 수익이 나므로, 월 100만원을 채우려면 지속적으로 수만~수십만 방문이 필요할 수 있습니다. 제휴 링크는 클릭당이 아닌 실제 구매 전환 시에만 수수료가 발생합니다.

### 5. 계좌로 실제 입금되기까지
- 애드센스는 수익이 일정 기준(보통 $100)을 넘으면 등록한 은행 계좌로 매달 자동 지급됩니다. 지급 설정에서 본인 계좌를 등록하세요.
- 쿠팡 파트너스는 정산 주기(익월 말 등)에 맞춰 등록 계좌로 입금됩니다.
- 두 서비스 모두 본인 명의 인증(세금 정보 등)이 필요할 수 있습니다.
