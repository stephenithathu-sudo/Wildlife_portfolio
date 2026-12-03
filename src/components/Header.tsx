import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { SITE } from '../data/site';
import { BrandLogo } from './BrandLogo';
import './Header.css';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link to="/" className="site-header__wordmark" aria-label={`${SITE.photographerName} — Home`}>
          <BrandLogo className="site-header__logo" tone="dark" />
          <span className="site-header__wordmark-text">
            <span className="site-header__name">{SITE.photographerName}</span>
            <span className="site-header__subtitle">{SITE.roleSubtitle}</span>
          </span>
        </Link>

        <nav className="site-header__nav" aria-label="Primary navigation">
          <ul className="site-header__list">
            {SITE.navItems.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  end={item.path === '/'}
                  className={({ isActive }) =>
                    `site-header__link ${item.isDistinct ? 'site-header__link--distinct' : ''} ${
                      isActive ? 'is-active' : ''
                    }`.trim()
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          className="site-header__menu-btn"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <X size={22} strokeWidth={1.5} /> : <Menu size={22} strokeWidth={1.5} />}
        </button>
      </div>

      {menuOpen && (
        <nav
          id="mobile-navigation"
          className="site-header__mobile-nav"
          aria-label="Mobile navigation"
        >
          <div className="container">
            <ul className="site-header__mobile-list">
              {SITE.navItems.map((item) => (
                <li key={item.path}>
                  <NavLink
                    to={item.path}
                    end={item.path === '/'}
                    className={({ isActive }) =>
                      `site-header__mobile-link ${isActive ? 'is-active' : ''}`
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      )}
    </header>
  );
}
