import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import {
  EMAIL,
  EMAIL_HREF,
  MAPS_HREF,
  PHONE_DISPLAY,
  PHONE_HREF,
  SOCIAL,
  hours,
  mediaUrl,
  nav,
  posterSrc,
} from "../data";
import {
  IconCalendar,
  IconClose,
  IconFacebook,
  IconInstagram,
  IconMenu,
  IconTikTok,
  IconYouTube,
} from "./Icons";

function ScrollToTop() {
  const { pathname, hash, state } = useLocation();
  useEffect(() => {
    const scrollTo =
      (hash ? hash.slice(1) : "") ||
      (state && typeof state === "object" && "scrollTo" in state ? String(state.scrollTo) : "");
    if (scrollTo) {
      const el = document.getElementById(scrollTo);
      if (el) {
        el.scrollIntoView({ block: "start" });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash, state]);
  return null;
}

export function HeroBackdrop({ file, src }: { file?: string; src?: string }) {
  return (
    <div className="hero-bg" aria-hidden="true">
      <img src={src ?? posterSrc(file ?? "")} alt="" />
      <span className="hero-scrim" />
    </div>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <Link to="/" className="brand" aria-label="American ATV Adventures, home">
            <img src={mediaUrl("logo.jpg")} alt="" width={96} height={96} />
            <span className="brand-copy">
              <strong>American ATV</strong>
              <small>Adventures · Est. 2020</small>
            </span>
          </Link>
          <nav className="desktop-nav" aria-label="Primary">
            {nav.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="header-actions">
            <Link to="/contact" className="book-now">
              <IconCalendar />
              <span>Book Now</span>
            </Link>
            <button
              type="button"
              className="menu-toggle"
              aria-expanded={open}
              aria-controls="mobile-nav"
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <IconClose /> : <IconMenu />}
              <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            </button>
          </div>
        </div>
      </header>
      {open && (
        <nav className="mobile-nav" id="mobile-nav" aria-label="Mobile">
          {nav.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end} className="mobile-link">
              {item.label}
            </NavLink>
          ))}
          <Link to="/contact" className="mobile-book">
            Book Now
          </Link>
          <a className="mobile-call" href={PHONE_HREF}>
            Call {PHONE_DISPLAY}
          </a>
        </nav>
      )}
    </>
  );
}

function Banners() {
  const { pathname } = useLocation();
  return (
    <>
      <div className="age-banner">
        <div className="banner-inner">
          <div className="banner-main">
            <div>
              <p className="banner-title">
                <strong>IMPORTANT:</strong> All riders must be at least{" "}
                <span className="underline">18+ years of age</span>
              </p>
              <p className="banner-sub">Please bring a valid ID for verification</p>
            </div>
          </div>
          <span className="age-pill">18+</span>
        </div>
      </div>
      {pathname === "/" && (
        <div className="deposit-banner">
          <div className="banner-inner banner-center">
            <p className="banner-title">$250 Refundable Deposit Required Per Booking</p>
            <p className="banner-sub">
              Fully refundable — charged only in the event of a wrecked or flipped ATV.
            </p>
          </div>
        </div>
      )}
    </>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <img src={mediaUrl("logo.jpg")} alt="American ATV Adventures, established 2020" width={96} height={96} />
          <p>
            Experience the thrill of Georgia’s wilderness with professional guides and unforgettable ATV
            adventures near Atlanta.
          </p>
          <div className="socials">
            <a href={SOCIAL.tiktok} target="_blank" rel="noopener noreferrer">
              <IconTikTok />
              <span className="sr-only">TikTok @american_atv_adventures</span>
            </a>
            <a href={SOCIAL.instagram} target="_blank" rel="noopener noreferrer">
              <IconInstagram />
              <span className="sr-only">Instagram @american.atv.adventures</span>
            </a>
            <a href={SOCIAL.facebook} target="_blank" rel="noopener noreferrer">
              <IconFacebook />
              <span className="sr-only">Facebook</span>
            </a>
            <a href={SOCIAL.youtube} target="_blank" rel="noopener noreferrer" title="Search YouTube for American ATV Adventures">
              <IconYouTube />
              <span className="sr-only">YouTube search for American ATV Adventures</span>
            </a>
          </div>
        </div>
        <div>
          <h2>Explore</h2>
          <ul>
            {nav.map((item) => (
              <li key={item.to}>
                <Link to={item.to}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2>Visit</h2>
          <ul>
            <li>
              <a href={MAPS_HREF} target="_blank" rel="noopener noreferrer">
                Fairburn, GA · 15 min from Atlanta
              </a>
            </li>
            <li>
              <a href={PHONE_HREF}>{PHONE_DISPLAY}</a>
            </li>
            <li>
              <a href={EMAIL_HREF}>{EMAIL}</a>
            </li>
            <li>Free parking · reservations required</li>
          </ul>
        </div>
        <div>
          <h2>Hours</h2>
          <ul className="footer-hours">
            {hours.map((row) => (
              <li key={row.day}>
                <span>{row.day}</span>
                <span>{row.time}</span>
              </li>
            ))}
          </ul>
          <p className="footer-note">Call to confirm a time. Wednesday is closed.</p>
        </div>
      </div>
      <div className="container footer-bottom">
        <p>© 2026 American ATV Adventures. All rights reserved.</p>
        <p className="footer-links">
          <Link to="/privacy">Privacy</Link>
          <Link to="/terms">Terms</Link>
          <Link to="/cookies">Cookies</Link>
        </p>
        <Link to="/contact" className="book-today">
          Book Today!
        </Link>
      </div>
    </footer>
  );
}

export function Layout() {
  return (
    <>
      <a
        className="skip-link"
        href="#main"
        onClick={(event) => {
          // HashRouter owns the URL hash, so move focus without replacing the route.
          event.preventDefault();
          document.getElementById("main")?.focus();
        }}
      >
        Skip to content
      </a>
      <ScrollToTop />
      <Header />
      <Banners />
      <main id="main" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
