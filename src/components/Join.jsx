import { useState } from 'react';
import { SITE } from '../data/content.js';

export default function Join() {
  const [data, setData] = useState({ name: '', email: '', goal: 'Build strength' });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const set = (key) => (e) => setData({ ...data, [key]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const next = {};
    if (data.name.trim().length < 2) next.name = 'Enter your name so we know who to look out for.';
    if (!/^\S+@\S+\.\S+$/.test(data.email)) next.email = 'Enter a valid email address, like name@example.com.';
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    // TODO: send `data` to your backend, Formspree or EmailJS here.
    setSent(true);
  };

  return (
    <section className="band" id="join">
      <div className="wrap join">
        <div>
          <h2>Claim your free week</h2>
          <p className="lead">Tell us what you want to work on. A coach will email you within one working day to book your first session.</p>
          <div className="hours">
            <strong style={{ color: 'var(--deep-ink)' }}>Visit us</strong>
            <span>{SITE.address}</span>
            {SITE.hours.map((h) => <span key={h}>{h}</span>)}
            <span>{SITE.phone} · {SITE.email}</span>
          </div>
        </div>

        {sent ? (
          <div className="ok" role="status">
            <h3>You’re in, {data.name.trim().split(' ')[0]}.</h3>
            <p>We’ve got your request. Look out for an email from {SITE.short} within one working day.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            <label>Full name
              <input value={data.name} onChange={set('name')} autoComplete="name" aria-invalid={!!errors.name} />
              {errors.name && <span className="err">{errors.name}</span>}
            </label>
            <label>Email
              <input type="email" value={data.email} onChange={set('email')} autoComplete="email" aria-invalid={!!errors.email} />
              {errors.email && <span className="err">{errors.email}</span>}
            </label>
            <label>Main goal
              <select value={data.goal} onChange={set('goal')}>
                <option>Build strength</option>
                <option>Lose weight</option>
                <option>Improve fitness</option>
                <option>Get moving again after a break</option>
              </select>
            </label>
            <button className="btn primary" type="submit">Request my free week</button>
          </form>
        )}
      </div>
    </section>
  );
}
