import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { navItems, profile } from '../data/profile';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState('home');
  const headerRef = useRef(null);

  useEffect(() => {
    const sectionIds = navItems.map((item) => item.href.slice(1));
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (sections.length === 0) return undefined;

    const supportsScrollTargetGroup =
      typeof CSS !== 'undefined' && CSS.supports?.('scroll-target-group: auto');

    if (supportsScrollTargetGroup) {
      const syncFromNative = () => {
        const current = document.querySelector('.site-nav a:target-current');
        const href = current?.getAttribute('href');
        if (href?.startsWith('#')) {
          setActiveId(href.slice(1));
        }
      };

      syncFromNative();
      document.addEventListener('scrollend', syncFromNative);
      window.addEventListener('hashchange', syncFromNative);

      return () => {
        document.removeEventListener('scrollend', syncFromNative);
        window.removeEventListener('hashchange', syncFromNative);
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible?.target?.id) {
          setActiveId(visible.target.id);
        }
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    const handlePointerDown = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handlePointerDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [menuOpen]);

  const handleNavClick = (href) => {
    setActiveId(href.slice(1));
    setMenuOpen(false);
  };

  return (
    <header className="site-header" ref={headerRef}>
      <div className="container header-inner">
        <a
          className="site-logo"
          href="#home"
          onClick={() => handleNavClick('#home')}
        >
          {profile.name}
          <span className="site-logo-dot" aria-hidden="true">
            .
          </span>
        </a>

        <nav className="site-nav" aria-label="Primary">
          <button
            type="button"
            className="menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="primary-nav-list"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? (
              <X size={20} aria-hidden="true" />
            ) : (
              <Menu size={20} aria-hidden="true" />
            )}
          </button>

          <ul
            id="primary-nav-list"
            className={`nav-list${menuOpen ? ' is-open' : ''}`}
          >
            {navItems.map((item) => {
              const id = item.href.slice(1);
              const isActive = activeId === id;
              return (
                <li key={item.href}>
                  <a
                    className={`nav-link${isActive ? ' is-active' : ''}`}
                    href={item.href}
                    aria-current={isActive ? 'true' : undefined}
                    onClick={() => handleNavClick(item.href)}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
