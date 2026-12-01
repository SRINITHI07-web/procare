import {
  ArrowDown,
  ArrowRight,
  Check,
  MapPin,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { trustPoints } from "../data/siteData.js";

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero__image" aria-hidden="true" />
      <div className="hero__shade" aria-hidden="true" />
      <div className="container hero__content">
        <div className="hero__copy">
          <div className="location-badge">
            <MapPin size={15} aria-hidden="true" />
            Melbourne strata & commercial specialists
          </div>
          <p className="hero__overline">Building care. Delivered with purpose.</p>
          <h1>
            Better buildings
            <br />
            start with <span>better care.</span>
          </h1>
          <p className="hero__intro">
            Responsive maintenance and considered building works for Melbourne&apos;s
            strata and commercial properties.
          </p>
          <div className="hero__actions">
            <a className="button button--amber" href="#contact">
              Book a site inspection <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a className="button button--outline-light" href="#services">
              Explore our services
            </a>
          </div>
          <button
            className="hero__scroll"
            type="button"
            aria-label="Scroll to discover about Procare"
            onClick={() =>
              document
                .getElementById("about")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            <ArrowDown size={15} aria-hidden="true" /> Scroll to discover
          </button>
        </div>
        <div className="hero__note" aria-label="Our focus">
          <div className="hero__note-icon">
            <Wrench size={19} aria-hidden="true" />
          </div>
          <div>
            <strong>Practical expertise.</strong>
            <span>One team, from first call to close-out.</span>
          </div>
        </div>
      </div>
      <div className="hero__trust">
        <div className="container hero__trust-inner">
          {trustPoints.map((point, index) => (
            <div className="trust-point" key={point}>
              <span className="trust-point__icon">
                {index === 0 ? (
                  <MapPin size={16} aria-hidden="true" />
                ) : index === 1 ? (
                  <Check size={16} aria-hidden="true" />
                ) : (
                  <ShieldCheck size={16} aria-hidden="true" />
                )}
              </span>
              {point}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
