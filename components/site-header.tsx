"use client";

import { useEffect, useState } from "react";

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
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;

    const onScroll = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastY;

      if (open) {
        setHidden(false);
        lastY = currentY;
        return;
      }

      if (currentY < 24) {
        setHidden(false);
      } else if (delta > 8) {
        setHidden(true);
      } else if (delta < -6) {
        setHidden(false);
      }

      lastY = currentY;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [open]);

  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    return () => {
      document.body.classList.remove("menu-open");
    };
  }, [open]);

  return (
    <header className={`site-header ${hidden ? "header-hidden" : ""}`}>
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
              className={`mobile-menu-btn ${open ? "open" : ""}`}
              type="button"
              aria-expanded={open}
              aria-controls="main-navigation"
              aria-label={open ? closeLabel : menuLabel}
              onClick={() => setOpen((prev) => !prev)}
            >
              <span className="burger-line" />
              <span className="burger-line" />
              <span className="burger-line" />
              <span className="sr-only">{open ? closeLabel : menuLabel}</span>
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
      <button
        type="button"
        className={`mobile-nav-overlay ${open ? "open" : ""}`}
        aria-label={closeLabel}
        onClick={() => setOpen(false)}
      />
    </header>
  );
}
