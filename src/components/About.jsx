import {
  ArrowUpRight,
  Building2,
  BriefcaseBusiness,
  ClipboardCheck,
} from "lucide-react";
import { Link } from "react-router-dom";
import { clientTypes } from "../data/siteData.js";
import SectionHeading from "./SectionHeading.jsx";

const iconMap = { Building2, ClipboardCheck, BriefcaseBusiness };

export default function About() {
  return (
    <>
      <section className="about section-pad" id="about">
        <div className="container about__layout">
          <div className="about__content">
            <SectionHeading eyebrow="Who we are" title="About Procare" />
            <p className="about__lead">
              Building care. Done properly.
            </p>
            <p>
              Procare Maintenance Group supports Melbourne strata, commercial
              and residential assets with responsive building maintenance,
              defect rectification and coordinated property works.
            </p>
            <p>
              From a targeted repair to planned building improvements, we
              connect the right trades, keep stakeholders informed and make
              property maintenance easier to manage across the life of your asset.
            </p>
            <Link className="button button--amber about__button" to="/who-we-are">
              More about us <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>
          <figure className="about__visual">
            <img
              src="/images/about-worker.jpg"
              alt="Procare rope access technician performing facade maintenance in Melbourne"
              className="rounded-lg shadow-lg w-full h-[420px] object-cover"
              loading="lazy"
              onError={(event) => {
                event.currentTarget.onerror = null;
                event.currentTarget.src =
                  "https://images.unsplash.com/photo-1729101199373-08ef5221cb87?auto=format&fit=crop&w=1400&q=85";
              }}
            />
          </figure>
        </div>
      </section>
      <section className="clients section-pad" id="who-we-help">
        <div className="container">
          <div className="clients__heading">
            <SectionHeading
              eyebrow="Who we work with"
              title="Built around your building."
              description="Property maintenance should fit the people and place it serves. We work alongside the teams responsible for keeping Melbourne properties performing."
            />
            <span className="clients__index">01 — 03</span>
          </div>
          <div className="client-grid">
            {clientTypes.map((client) => {
              const Icon = iconMap[client.icon];
              return (
                <article className="client-card" key={client.number}>
                  <div className="client-card__top">
                    <span className="client-card__number">{client.number}</span>
                    <Icon size={22} strokeWidth={1.7} aria-hidden="true" />
                  </div>
                  <h3>{client.title}</h3>
                  <p>{client.description}</p>
                  <a href="#contact" aria-label={`Discuss support for ${client.title}`}>
                    <ArrowUpRight size={18} aria-hidden="true" />
                  </a>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
