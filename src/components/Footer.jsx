import { SITE } from '../data/content.js';

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <span>© {SITE.year} {SITE.name}. All rights reserved.</span>
        <span>Designed and developed by {SITE.developer}</span>
      </div>
    </footer>
  );
}
