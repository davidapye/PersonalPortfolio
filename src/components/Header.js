"use client";

import { useEffect, useState } from "react";

export default function Header({ menuOpen, setMenuOpen, navItems }) {
  const [renderMenu, setRenderMenu] = useState(menuOpen);

  useEffect(() => {
    if (menuOpen) {
      setRenderMenu(true);
      return;
    }

    const timeout = setTimeout(() => setRenderMenu(false), 220);
    return () => clearTimeout(timeout);
  }, [menuOpen]);

  return (
    <>
      {renderMenu && (
        <div
          className={menuOpen ? "mobile-drawer-overlay mobile-drawer-overlay-open" : "mobile-drawer-overlay mobile-drawer-overlay-closing"}
          onClick={() => setMenuOpen(false)}
        >
          <aside
            className={menuOpen ? "mobile-drawer mobile-drawer-open" : "mobile-drawer mobile-drawer-closing"}
            role="navigation"
            aria-label="Main Navigation Menu"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mobile-drawer-header">
              <div className="brand">
                <div className="brand-mark">DP</div>
                <div>
                  <strong>David Pye</strong>
                  <span>Senior Software Engineer • AI Engineer</span>
                </div>
              </div>
            </div>

            <nav className="mobile-drawer-links">
              {navItems.map((item) => (
                <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
                  {item.label}
                </a>
              ))}
              <a
                className="mobile-drawer-cta"
                href="/DavidPye_Resume2026.pdf"
                target="_blank"
                rel="noreferrer"
                onClick={() => setMenuOpen(false)}
              >
                View Resume
              </a>
            </nav>
          </aside>
        </div>
      )}

      <header className="topbar">
        <div className="topbar-row">
          <a className="brand" href="#top">
            <div className="brand-mark">DP</div>
            <div>
              <strong>David Pye</strong>
              <span>Senior Software Engineer • AI Engineer</span>
            </div>
          </a>

          <button
            className={menuOpen ? "menu-toggle menu-toggle-open" : "menu-toggle"}
            type="button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="menu-bar" />
            <span className="menu-bar" />
            <span className="menu-bar" />
          </button>
        </div>

        <nav className="nav-links">
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
      </header>
    </>
  );
}
