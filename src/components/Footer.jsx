import { ArrowRight, ChevronRight, Mail, MapPin, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import { company } from "../data/siteData.js";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__main">
          <div className="footer__brand">
            <Link className="brand brand--footer" to="/" aria-label="Procare home">
              <img className="brand__logo" src="/images/procare-logo.png" alt="" />
            </Link>
            <p>
              Procare Maintenance Group delivers reliable, compliant, and
              high-quality multi-trade building maintenance services across
              Melbourne, specialising in strata, commercial and residential
              properties.
            </p>
          </div>
          <div className="footer__column">
            <h3>Quick Links</h3>
            <Link to="/what-we-do"><ChevronRight size={16} aria-hidden="true" />What We Do</Link>
            <Link to="/who-we-are"><ChevronRight size={16} aria-hidden="true" />Who We Are</Link>
            <Link to="/our-approach"><ChevronRight size={16} aria-hidden="true" />Our Approach</Link>
            <Link to="/case-studies"><ChevronRight size={16} aria-hidden="true" />Case Studies</Link>
          </div>
          <div className="footer__column footer__contact">
            <h3>Contact Info</h3>
            <span>
              <MapPin size={16} aria-hidden="true" />
              {company.address[0]},<br />{company.address[1]}
            </span>
            <a href={`tel:${company.phoneLink}`}>
              <Phone size={16} aria-hidden="true" />
              {company.phone}
            </a>
            <a href={`mailto:${company.email}`}>
              <Mail size={16} aria-hidden="true" />
              {company.email}
            </a>
          </div>
          <div className="footer__column footer__request">
            <h3>Request a Site Inspection</h3>
            <p>
              Speak with our team to discuss maintenance, rectification or
              project requirements.
            </p>
            <Link className="button button--amber footer__inspection" to="/#contact">
              Request an inspection <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
        <div className="footer__bottom">
          <span>© {new Date().getFullYear()} {company.name}</span>
          <span>ABN {company.abn}</span>
          <span className="footer__image-credit">
            Image: Workers are cleaning the windows of a tall building using ropes in a clear sky by{" "}
            <a
              href="https://commons.wikimedia.org/wiki/File:Workers_are_cleaning_the_windows_of_a_tall_building_using_ropes_in_a_clear_sky.jpg"
              target="_blank"
              rel="noreferrer"
            >
              Shixart1985
            </a>
            {" "}via Wikimedia Commons ·{" "}
            <a href="https://creativecommons.org/licenses/by/2.0/" target="_blank" rel="noreferrer">
              CC BY 2.0
            </a>
          </span>
          <Link to="/">Back to top ↑</Link>
        </div>
      </div>
    </footer>
  );
}
