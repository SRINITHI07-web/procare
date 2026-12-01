import {
  ArrowUpRight,
  ArrowRight,
  Droplets,
  HardHat,
  ShieldCheck,
  Workflow,
  Wrench,
} from "lucide-react";
import { useState } from "react";
import { services } from "../data/siteData.js";
import SectionHeading from "./SectionHeading.jsx";
import ServiceModal from "./ServiceModal.jsx";

const iconMap = { Wrench, ShieldCheck, HardHat, Droplets, ArrowUpRight, Workflow };

export default function Services() {
  const [selectedService, setSelectedService] = useState(null);

  return (
    <section className="services section-pad" id="services">
      <div className="container">
        <div className="services__heading">
          <SectionHeading
            eyebrow="What we do"
            title="The right team for the work that matters."
            description="From a single building repair to coordinated property works, we help keep your assets safe, functional and cared for."
          />
          <span className="services__side-note">
            Property maintenance
            <br />
            made more manageable.
          </span>
        </div>
        <div className="service-grid">
          {services.map((service) => {
            const Icon = iconMap[service.icon];
            return (
              <button
                className="service-card"
                key={service.id}
                type="button"
                onClick={() => setSelectedService(service)}
                aria-label={`View scope for ${service.title}`}
              >
                <span className="service-card__top">
                  <span className="service-card__icon">
                    <Icon size={22} strokeWidth={1.7} aria-hidden="true" />
                  </span>
                  <span className="service-card__number">{service.number}</span>
                </span>
                <span className="service-card__title">{service.title}</span>
                <span className="service-card__description">{service.description}</span>
                <span className="service-card__link">
                  View service scope <ArrowUpRight size={16} aria-hidden="true" />
                </span>
              </button>
            );
          })}
        </div>
        <div className="services__bottom">
          <span>Have a project that doesn&apos;t fit neatly into a category?</span>
          <a className="text-link" href="#contact">
            Tell us about it <ArrowRight size={17} aria-hidden="true" />
          </a>
        </div>
      </div>
      <ServiceModal service={selectedService} onClose={() => setSelectedService(null)} />
    </section>
  );
}
