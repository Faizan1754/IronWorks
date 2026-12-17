import { STORIES } from '../data/content.js';

export default function Stories() {
  return (
    <section style={{ paddingTop: 0 }}>
      <div className="wrap">
        <h2>What members say</h2>
        <div className="grid3">
          {STORIES.map(([text, who]) => (
            <blockquote className="quote" key={who} style={{ margin: 0 }}>
              <p>“{text}”</p>
              <cite>{who}</cite>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
