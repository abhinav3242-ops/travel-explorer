import { ArrowUp, Compass } from "lucide-react";
import "./Footer.css";

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
      <path d="M17.7 3h3.1l-6.8 7.8L22 21h-6.3l-4.9-6.4L5.2 21H2.1l7.3-8.3L2 3h6.4l4.4 5.9L17.7 3Zm-1.1 16.1h1.7L7.5 4.8H5.7l10.9 14.3Z" />
    </svg>
  );
}

function YouTubeIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
      <path d="M10 9.2v5.6l5-2.8-5-2.8Z" fill="currentColor" stroke="none" />
    </svg>
  );
}

const footerLinks = [
  { label: "Home", href: "#top" },
  { label: "Explore", href: "#explore" },
  { label: "Categories", href: "#categories" },
  { label: "Inspiration", href: "#inspiration" },
  { label: "Favourites", href: "#/favourites" },
];

const socialLinks = [
  { label: "Instagram", href: "https://instagram.com", Icon: InstagramIcon },
  { label: "X (Twitter)", href: "https://x.com", Icon: XIcon },
  { label: "YouTube", href: "https://youtube.com", Icon: YouTubeIcon },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <a className="footer__logo" href="#top">
            <span className="footer__logo-icon" aria-hidden="true">
              <Compass size={17} strokeWidth={1.6} />
            </span>
            <span className="footer__logo-text">
              Travel <em>Explorer</em>
            </span>
          </a>
          <p className="footer__tagline">
            A quiet corner of the internet for finding your next destination:
            curated places, honest photography and room to wander.
          </p>
        </div>

        <nav className="footer__nav" aria-label="Footer">
          <h2 className="footer__heading">Explore</h2>
          <ul className="footer__links">
            {footerLinks.map((link) => (
              <li key={link.label}>
                <a className="footer__link" href={link.href}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer__social">
          <h2 className="footer__heading">Follow along</h2>
          <div className="footer__social-row">
            {socialLinks.map(({ label, href, Icon }) => (
              <a
                key={label}
                className="footer__social-link"
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
              >
                <Icon />
              </a>
            ))}
          </div>
          <a className="footer__top-link" href="#top">
            Back to top
            <ArrowUp size={14} strokeWidth={1.8} aria-hidden="true" />
          </a>
        </div>
      </div>

      <p className="footer__signoff" aria-hidden="true">
        Travel <em>Explorer</em>
      </p>

      <div className="container footer__bottom">
        <p>
          © {new Date().getFullYear()} Travel Explorer. Crafted for people who
          wander.
        </p>
        <p className="footer__note">
          A destination discovery showcase, not a booking service.
        </p>
      </div>
    </footer>
  );
}
