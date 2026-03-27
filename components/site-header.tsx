"use client";

import { useState } from "react";

type Locale = "ru" | "en";

type NavLink = {
  href: string;
  label: string;
};

export function SiteHeader({
  logoUrl,
  hostedBy,
  brandTitle,
  navLinks,
  locale,
  onLocaleChange,
  menuLabel,
  closeLabel,
  langRuLabel,
  langEnLabel
}: {
  logoUrl: string;
  hostedBy: string;
  brandTitle: string;
  navLinks: NavLink[];
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
  menuLabel: string;
  closeLabel: string;
  langRuLabel: string;
  langEnLabel: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="header-wrap">
        <div className="header-top">
          <div className="header-brand">
            <img src={logoUrl} alt="BRICS India 2026 logo" className="header-logo" />
            <div>
              <p>{hostedBy}</p>
              <strong>{brandTitle}</strong>
            </div>
          </div>

          <div className="header-controls">
            <div className="lang-switch" aria-label="Language switch">
              <button
                type="button"
                className={`lang-btn ${locale === "ru" ? "active" : ""}`}
                onClick={() => onLocaleChange("ru")}
              >
                {langRuLabel}
              </button>
              <button
                type="button"
                className={`lang-btn ${locale === "en" ? "active" : ""}`}
                onClick={() => onLocaleChange("en")}
              >
                {langEnLabel}
              </button>
            </div>

            <button
              className="mobile-menu-btn"
              type="button"
              aria-expanded={open}
              aria-controls="main-navigation"
              onClick={() => setOpen((prev) => !prev)}
            >
              {open ? closeLabel : menuLabel}
            </button>
          </div>
        </div>

        <nav
          id="main-navigation"
          className={`header-nav ${open ? "open" : ""}`}
          aria-label="Main navigation"
        >
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
