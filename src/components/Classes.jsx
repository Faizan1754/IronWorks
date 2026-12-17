import { useState } from 'react';
import { DAYS, SCHEDULE } from '../data/content.js';

const WEEK = [...DAYS.slice(1), DAYS[0]]; // Monday first

export default function Classes() {
  const [day, setDay] = useState(DAYS[new Date().getDay()]);

  return (
    <section className="band" id="classes">
      <div className="wrap">
        <h2>Weekly timetable</h2>
        <p className="lead">Classes are capped at 14 people so coaches can see every rep.</p>
        <div className="tabs" role="tablist" aria-label="Choose a day">
          {WEEK.map((d) => (
            <button
              key={d}
              role="tab"
              className="tab"
              aria-selected={d === day}
              onClick={() => setDay(d)}
            >
              {d.slice(0, 3)}
            </button>
          ))}
        </div>
        <div role="tabpanel">
          {SCHEDULE[day].map(([time, name, coach, level]) => (
            <div className="row" key={time + name}>
              <span className="t">{time}</span>
              <span><strong>{name}</strong><br /><span className="lvl">with {coach}</span></span>
              <span className="lvl">{level}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
