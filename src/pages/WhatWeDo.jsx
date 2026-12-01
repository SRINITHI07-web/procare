import {
  ArrowUpRight,
  Droplets,
  HardHat,
  ShieldCheck,
  Workflow,
  Wrench,
} from "lucide-react";
import { Link } from "react-router-dom";
import PageBanner from "../components/PageBanner.jsx";
import { services } from "../data/siteData.js";

const iconMap = { Wrench, ShieldCheck, HardHat, Droplets, ArrowUpRight, Workflow };

export default function WhatWeDo() {
  return (
    <>
      <PageBanner
        title="What We Do"
        breadcrumbs={[{ label: "What We Do" }]}
        image="/images/page-banner-what-we-do.jpg"
        fallback="https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=2000&q=85"
      />
      <section className="capabilities-page section-pad">
        <div className="container">
          <div className="capabilities-intro">
            <span className="eyebrow">Our capabilities</span>
            <h2>One accountable team for building maintenance and improvement.</h2>
            <p>From responsive repairs to planned remediation, Procare brings clear scoping and coordinated delivery to occupied Melbourne properties.</p>
          </div>
          <div className="capability-list">
            {services.map((service, index) => {
              const Icon = iconMap[service.icon];
              return (
                <article className="capability-row" key={service.id} id={service.id}>
                  <div className="capability-row__number">{service.number}</div>
                  <div className="capability-row__icon"><Icon size={24} strokeWidth={1.7} aria-hidden="true" /></div>
                  <div className="capability-row__main">
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                    <ul>
                      {service.scope.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                  </div>
                  <div
                    className="capability-row__image"
                    role="img"
                    aria-label={`Illustrative ${service.title.toLowerCase()} photography`}
                    style={{
                      backgroundImage: `url("${service.image}"), url("${service.imageFallback}")`,
                    }}
                  />
                  <Link className="capability-row__link" to="/#contact" aria-label={`Request an inspection for ${service.title}`}>
                    <ArrowUpRight size={19} aria-hidden="true" />
                  </Link>
                  {index < services.length - 1 && <span className="capability-row__rule" />}
                </article>
              );
            })}
          </div>
          <div className="capabilities-cta">
            <p>Have a property requirement you don&apos;t see listed?</p>
            <Link className="button button--amber" to="/#contact">Discuss your project <ArrowUpRight size={16} /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
