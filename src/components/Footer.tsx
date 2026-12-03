import { Link } from 'react-router-dom';
import { SITE } from '../data/site';
import { BrandLogo } from './BrandLogo';
import './Footer.css';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div className="site-footer__brand">
          <div className="site-footer__wordmark">
            <BrandLogo className="site-footer__logo" tone="light" />
            <div>
              <p className="site-footer__name">{SITE.photographerName}</p>
              <p className="site-footer__role">{SITE.roleSubtitle}</p>
            </div>
          </div>
          <p className="site-footer__bio">{SITE.shortBio}</p>
        </div>

        <nav className="site-footer__nav" aria-label="Footer navigation">
          <p className="site-footer__col-label">Navigation</p>
          <ul className="site-footer__list">
            {SITE.navItems.map((item) => (
              <li key={item.path}>
                <Link to={item.path} className="site-footer__link">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="site-footer__meta">
          <p className="site-footer__col-label">Connect</p>
          <p className="site-footer__contact-row">
            <a
              href={SITE.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="site-footer__contact-link"
            >
              Instagram ({SITE.instagramHandle})
            </a>
          </p>
          <p className="site-footer__contact-row">
            <Link to="/contact" className="site-footer__contact-link">
              {SITE.email}
            </Link>
          </p>
          <p className="site-footer__copyright">
            © {SITE.copyrightYear} {SITE.photographerName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
