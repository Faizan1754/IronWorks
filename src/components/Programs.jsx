import { PROGRAMS } from '../data/content.js';

const ICONS = [
  // dumbbell
  <path key="a" d="M6 7v10M3 9.5v5M18 7v10M21 9.5v5M6 12h12" />,
  // bolt
  <path key="b" d="M13 2 4 14h7l-1 8 9-12h-7z" />,
  // target
  <g key="c"><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1" /></g>,
  // wave
  <path key="d" d="M2 12c3-6 6-6 10 0s7 6 10 0" />,
];

export default function Programs() {
  return (
    <section id="programs" style={{ paddingTop: 24 }}>
      <div className="wrap">
        <h2>Train the way that suits you</h2>
        <p className="lead">Four ways to train here. Mix and match them as your goals change.</p>
        <div className="grid3">
          {PROGRAMS.map(([title, text, who], i) => (
            <article className="prog" key={title}>
              <div className="ico">
                <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  {ICONS[i % ICONS.length]}
                </svg>
              </div>
              <h3>{title}</h3>
              <p>{text}</p>
              <em>{who}</em>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
