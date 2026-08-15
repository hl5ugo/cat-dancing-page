import { useEffect, useRef } from 'react';
import { adsense } from '../config/monetization';

let scriptLoaded = false;

function loadAdsenseScript(publisherId) {
  if (scriptLoaded || document.querySelector('script[data-adsbygoogle]')) return;
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${publisherId}`;
  script.crossOrigin = 'anonymous';
  script.dataset.adsbygoogle = 'true';
  document.head.appendChild(script);
  scriptLoaded = true;
}

export default function AdSlot() {
  const insRef = useRef(null);

  useEffect(() => {
    if (!adsense.publisherId || !adsense.adSlot) return;
    loadAdsenseScript(adsense.publisherId);
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // 스크립트가 아직 로드되지 않은 경우 조용히 무시 (다음 렌더에서 재시도됨)
    }
  }, []);

  if (!adsense.publisherId || !adsense.adSlot) {
    // 아직 애드센스 승인/설정 전이라면 자리만 표시합니다.
    return (
      <div className="ad-slot ad-slot--placeholder" aria-hidden="true">
        광고 영역 (VITE_ADSENSE_PUBLISHER_ID / VITE_ADSENSE_AD_SLOT 설정 필요)
      </div>
    );
  }

  return (
    <ins
      ref={insRef}
      className="adsbygoogle ad-slot"
      style={{ display: 'block' }}
      data-ad-client={adsense.publisherId}
      data-ad-slot={adsense.adSlot}
      data-ad-format="auto"
      data-full-width-responsive="true"
    />
  );
}
