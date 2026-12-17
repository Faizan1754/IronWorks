import { COACHES } from '../data/content.js';

export default function Coaches() {
  return (
    <section id="coaches">
      <div className="wrap">
        <h2>Meet the coaches</h2>
        <p className="lead">The same four faces every week, so you’re never starting from scratch with a stranger.</p>
        <div className="grid3">
          {COACHES.map(([name, role, bio]) => (
            <article className="coach" key={name}>
              <div className="avatar" aria-hidden="true">{name.split(' ').map((n) => n[0]).join('')}</div>
              <h3>{name}</h3>
              <strong>{role}</strong>
              <p>{bio}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
