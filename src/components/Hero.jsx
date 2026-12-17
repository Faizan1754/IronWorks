import { SITE, DAYS, SCHEDULE } from '../data/content.js';

function Plate() {
  return (
    <svg className="plate" viewBox="0 0 400 400" role="img" aria-label="Weight plate">
      <defs>
        <path id="ring" d="M200,200 m-122,0 a122,122 0 1,1 244,0 a122,122 0 1,1 -244,0" />
      </defs>
      <circle cx="200" cy="200" r="196" fill="#F5C518" />
      <circle cx="200" cy="200" r="178" fill="none" stroke="#12203A" strokeWidth="6" />
      <circle cx="200" cy="200" r="158" fill="#12203A" />
      <circle cx="200" cy="200" r="150" fill="none" stroke="#F5C518" strokeWidth="2" strokeDasharray="3 9" />
      <text fontFamily="'Barlow Condensed', sans-serif" fontWeight="800" fontSize="30" letterSpacing="5" fill="#F5C518">
        <textPath href="#ring">IRONWORKS · 20 KG · IRONWORKS · 20 KG ·</textPath>
      </text>
      <circle cx="200" cy="200" r="78" fill="#F5C518" />
      <circle cx="200" cy="200" r="60" fill="none" stroke="#12203A" strokeWidth="4" />
      <circle cx="200" cy="200" r="30" fill="#12203A" />
      <circle cx="200" cy="200" r="14" fill="#EDEFF2" />
    </svg>
  );
}

export default function Hero() {
  const today = DAYS[new Date().getDay()];
  const slots = SCHEDULE[today].slice(0, 3);
  const photo = SITE.heroImage
    ? {
        backgroundImage: `linear-gradient(rgba(10,16,30,.82), rgba(10,16,30,.82)), url(${SITE.heroImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }
    : undefined;

  return (
    <section className="hero" id="top" style={photo}>
      <div className="wrap">
        <div>
          <h1>
            Show up on Monday.
            <span className="y">Lift heavier by March.</span>
          </h1>
          <p className="lead">{SITE.name} is a coached, no-nonsense gym where beginners and regulars train side by side. Real coaches, honest programs and a floor that’s never too crowded to squat.</p>
          <div className="cta">
            <a className="btn primary" href="#join">Start your free week</a>
            <a className="btn ghost" href="#classes">See the timetable</a>
          </div>
          <small>No joining fee. Cancel any time with 30 days’ notice.</small>
        </div>

        <div className="stage">
          <Plate />
          <aside className="today" aria-label="Today’s classes">
            <h3>Today, {today}</h3>
            <p className="sub">Drop in or book a spot. First class is on us.</p>
            {slots.map(([time, name, coach]) => (
              <div className="slot" key={time + name}>
                <div><b>{time} · {name}</b><span>with {coach}</span></div>
                <a className="btn" href="#join">Book</a>
              </div>
            ))}
          </aside>
        </div>
      </div>
    </section>
  );
}
