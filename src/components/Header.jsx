import { SITE } from '../data/content.js';

export default function Header() {
  return (
    <header>
      <div className="wrap">
        <a className="logo" href="#top"><i></i>{SITE.short}</a>
        <nav aria-label="Main">
          <a href="#programs">Programs</a>
          <a href="#classes">Classes</a>
          <a href="#coaches">Coaches</a>
          <a href="#plans">Plans</a>
          <a className="btn primary" href="#join">Free week</a>
        </nav>
      </div>
    </header>
  );
}
