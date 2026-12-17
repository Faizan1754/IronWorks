import { MARQUEE } from '../data/content.js';

export default function Marquee() {
  const items = [...MARQUEE, ...MARQUEE, ...MARQUEE, ...MARQUEE];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="track">
        {items.map((word, i) => (
          <span key={i}>{word}<i></i></span>
        ))}
      </div>
    </div>
  );
}
