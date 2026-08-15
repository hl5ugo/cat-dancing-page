import { affiliateProducts } from '../config/monetization';

export default function AffiliateProducts() {
  return (
    <section className="affiliate-section" aria-label="고양이 용품 추천">
      <h2 className="affiliate-title">🐾 집사님을 위한 추천템</h2>
      <ul className="affiliate-grid">
        {affiliateProducts.map((product) => (
          <li key={product.id} className="affiliate-card">
            <a
              href={product.href}
              target="_blank"
              rel="noopener sponsored"
              className="affiliate-link"
            >
              <span className="affiliate-emoji" aria-hidden="true">{product.emoji}</span>
              <span className="affiliate-name">{product.name}</span>
              <span className="affiliate-blurb">{product.blurb}</span>
            </a>
          </li>
        ))}
      </ul>
      <p className="affiliate-disclosure">
        이 포스팅은 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다.
      </p>
    </section>
  );
}
