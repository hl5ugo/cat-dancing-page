// 수익화 설정 — 실제 값으로 교체하면 바로 반영됩니다.
// 자세한 발급/신청 방법은 README.md의 "수익화 가이드" 섹션을 참고하세요.

export const adsense = {
  // 애드센스 승인 후 발급되는 게시자 ID (예: 'ca-pub-1234567890123456')
  publisherId: import.meta.env.VITE_ADSENSE_PUBLISHER_ID || '',
  // 승인 후 애드센스 관리자 화면에서 만든 광고 단위 슬롯 ID
  adSlot: import.meta.env.VITE_ADSENSE_AD_SLOT || '',
};

// 화이트리 잠실새내점 홍보 카드 설정 — 매장 정보가 바뀌면 여기만 수정하세요.
export const bakeryPromo = {
  name: '화이트리 잠실새내점',
  tagline: '갓 구운 식빵과 수제 잼',
  reservationUrl: 'https://naver.me/5nhEIB6c',
  items: [
    { id: 'bread', name: '식빵', blurb: '매일 아침 갓 구운 폭신한 식빵', emoji: '🍞' },
    { id: 'jam', name: '수제 잼', blurb: '식빵과 찰떡궁합인 수제 잼', emoji: '🍓' },
  ],
};
