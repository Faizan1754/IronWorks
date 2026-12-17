import { useState } from 'react';
import { PLANS } from '../data/content.js';

export default function Plans() {
  const [yearly, setYearly] = useState(false);

  return (
    <section id="plans" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <h2>Simple pricing</h2>
        <p className="lead">Pick a plan, train, and change it whenever you like. Pay yearly and get two months free.</p>
        <div className="toggle" role="group" aria-label="Billing period">
          <button aria-pressed={!yearly} onClick={() => setYearly(false)}>Monthly</button>
          <button aria-pressed={yearly} onClick={() => setYearly(true)}>Yearly</button>
        </div>
        <div className="grid3">
          {PLANS.map((p) => (
            <article className={'plan' + (p.best ? ' best' : '')} key={p.name}>
              <h3>{p.name}{p.best && <span className="badge">Most popular</span>}</h3>
              <div className="price">
                ${yearly ? Math.round((p.monthly * 10) / 12) : p.monthly}
                <span> / month{yearly ? ', billed yearly' : ''}</span>
              </div>
              <p className="blurb">{p.blurb}</p>
              <ul>{p.perks.map((x) => <li key={x}>{x}</li>)}</ul>
              <a className={'btn' + (p.best ? ' primary' : '')} href="#join">Choose {p.name}</a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
