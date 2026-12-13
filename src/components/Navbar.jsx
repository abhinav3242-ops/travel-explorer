import { useEffect, useState } from "react";
import { Compass, Menu, Search, X } from "lucide-react";
import { favouritesHref } from "../lib/router.js";
import { useFavouritesContext } from "../lib/FavouritesContext.js";
import "./Navbar.css";

const navLinks = [
  { label: "Home", href: "#top", route: "home" },
  { label: "Explore", href: "#explore" },
  { label: "Categories", href: "#categories" },
  { label: "About", href: "#inspiration" },
  { label: "Favourites", href: favouritesHref, route: "favourites" },
];

export default function Navbar({ onSearch, activeRoute = "home" }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { count } = useFavouritesContext();

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const onKeyDown = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header className={`navbar ${scrolled ? "navbar--scrolled" : ""}`}>
      <div className="container navbar__inner">
        <a className="navbar__brand" href="#top" onClick={closeMenu}>
          <span className="navbar__brand-icon" aria-hidden="true">
            <Compass size={17} strokeWidth={1.6} />
          </span>
          <span className="navbar__brand-text">
            Travel <em>Explorer</em>
          </span>
        </a>

        <nav
          id="primary-navigation"
          className={`navbar__nav ${menuOpen ? "navbar__nav--open" : ""}`}
          aria-label="Primary"
        >
          <ul className="navbar__links">
            {navLinks.map((link) => {
              const isActive = link.route === activeRoute;
              const showCount = link.route === "favourites" && count > 0;

              return (
                <li key={link.label}>
                  <a
                    className={`navbar__link ${isActive ? "navbar__link--active" : ""}`}
                    href={link.href}
                    onClick={closeMenu}
                    aria-current={isActive ? "page" : undefined}
                    aria-label={
                      showCount
                        ? `${link.label}, ${count} saved`
                        : undefined
                    }
                  >
                    {link.label}
                    {showCount && (
                      <span className="navbar__count" aria-hidden="true">
                        {count}
                      </span>
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          <button
            type="button"
            className="navbar__search-pill"
            aria-label="Search destinations"
            onClick={() => {
              closeMenu();
              onSearch?.();
            }}
          >
            <Search size={15} strokeWidth={1.8} aria-hidden="true" />
            <span>Where to next?</span>
          </button>
        </nav>

        <button
          type="button"
          className="navbar__toggle"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>
    </header>
  );
}
