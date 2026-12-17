import { STATS } from '../data/content.js';

export default function Stats() {
  return (
    <section className="stats">
      <div className="wrap">
        {STATS.map(([value, label]) => (
          <div className="stat" key={label}>
            <b>{value}</b>
            <span>{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
