import { bakeryPromo } from '../config/monetization';

export default function BakeryPromo() {
  return (
    <section className="bakery-section" aria-label={bakeryPromo.name}>
      <h2 className="bakery-title">🥖 {bakeryPromo.name}</h2>
      <p className="bakery-tagline">{bakeryPromo.tagline}</p>
      <ul className="bakery-grid">
        {bakeryPromo.items.map((item) => (
          <li key={item.id} className="bakery-card">
            <span className="bakery-emoji" aria-hidden="true">{item.emoji}</span>
            <span className="bakery-name">{item.name}</span>
            <span className="bakery-blurb">{item.blurb}</span>
          </li>
        ))}
      </ul>
      <a
        href={bakeryPromo.reservationUrl}
        target="_blank"
        rel="noopener"
        className="bakery-cta"
      >
        네이버에서 예약하기
      </a>
    </section>
  );
}
