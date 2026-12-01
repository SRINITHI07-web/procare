import {
  ArrowUpRight,
  Mail,
  MapPin,
  Menu,
  Phone,
  X,
} from "lucide-react";
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { company } from "../data/siteData.js";

const links = [
  { label: "Home", to: "/" },
  { label: "What we do", to: "/what-we-do" },
  { label: "Case studies", to: "/case-studies" },
  { label: "Who we are", to: "/who-we-are" },
  { label: "Our approach", to: "/our-approach" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="utility-bar">
        <div className="container utility-bar__inner">
          <Link className="brand" to="/" aria-label="Procare Maintenance Group home" onClick={closeMenu}>
            <img className="brand__logo" src="images/procare-logo.png" alt="" />
          </Link>
          <div className="utility-details">
            <a
              className="utility-detail"
              href={company.mapDirectionsUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="View our Melbourne office in Google Maps"
            >
              <MapPin size={17} aria-hidden="true" />
              <span>
                <strong>Melbourne, Victoria</strong>
                <small>{company.address[0]}</small>
              </span>
            </a>
            <a className="utility-detail" href={`tel:${company.phoneLink}`}>
              <Phone size={17} aria-hidden="true" />
              <span>
                <strong>Talk to our team</strong>
                <small>{company.phone}</small>
              </span>
            </a>
            <a className="utility-detail" href={`mailto:${company.email}`}>
              <Mail size={17} aria-hidden="true" />
              <span>
                <strong>Email enquiry</strong>
                <small>{company.email}</small>
              </span>
            </a>
          </div>
        </div>
      </div>
      <div className="main-nav-shell">
        <nav className="main-nav container" aria-label="Main navigation">
          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
          <div className={`nav-links${menuOpen ? " nav-links--open" : ""}`}>
            {links.map(({ label, to }) => (
              <NavLink
                end={to === "/"}
                key={to}
                to={to}
                onClick={closeMenu}
                className={({ isActive }) => (isActive ? "nav-link nav-link--active" : "nav-link")}
              >
                {label}
              </NavLink>
            ))}
            <Link className="nav-cta" to="/#contact" onClick={closeMenu}>
              Request a site inspection <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
