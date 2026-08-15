// 수익화 설정 — 실제 값으로 교체하면 바로 반영됩니다.
// 자세한 발급/신청 방법은 README.md의 "수익화 가이드" 섹션을 참고하세요.

export const adsense = {
  // 애드센스 승인 후 발급되는 게시자 ID (예: 'ca-pub-1234567890123456')
  publisherId: import.meta.env.VITE_ADSENSE_PUBLISHER_ID || '',
  // 승인 후 애드센스 관리자 화면에서 만든 광고 단위 슬롯 ID
  adSlot: import.meta.env.VITE_ADSENSE_AD_SLOT || '',
};

// 쿠팡 파트너스에서 발급받은 딥링크로 href를 교체하세요.
// (쿠팡 파트너스 > 링크 생성 > 상품 검색 후 생성된 URL을 그대로 붙여넣으면 됩니다.)
export const affiliateProducts = [
  {
    id: 'cat-tower',
    name: '캣타워',
    blurb: '춤추는 우리 고양이를 위한 튼튼한 캣타워',
    emoji: '🏠',
    href: 'https://link.coupang.com/a/REPLACE_ME_1',
  },
  {
    id: 'cat-toy',
    name: '깃털 낚싯대 장난감',
    blurb: '신나는 댄스 타임 후 놀아주기 좋은 장난감',
    emoji: '🎣',
    href: 'https://link.coupang.com/a/REPLACE_ME_2',
  },
  {
    id: 'cat-treat',
    name: '고양이 간식',
    blurb: '춤춘 보상으로 딱 좋은 츄르 & 간식',
    emoji: '🍖',
    href: 'https://link.coupang.com/a/REPLACE_ME_3',
  },
  {
    id: 'cat-bed',
    name: '포근한 방석 침대',
    blurb: '신나게 춘 다음엔 폭신한 휴식을',
    emoji: '🛏️',
    href: 'https://link.coupang.com/a/REPLACE_ME_4',
  },
];
