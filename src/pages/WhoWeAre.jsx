import { ArrowRight, ClipboardCheck, HardHat } from "lucide-react";
import { Link } from "react-router-dom";
import PageBanner from "../components/PageBanner.jsx";

export default function WhoWeAre() {
  return (
    <>
      <PageBanner
        title="About Us"
        breadcrumbs={[{ label: "About Us" }]}
        image="/images/about-lift-inspection.jpg"
      />

      <section className="about-story">
        <div className="container about-story__grid">
          <div className="about-story__copy">
            <span className="about-story__eyebrow">Who we are</span>
            <h2>Building Maintenance &amp; Remedial Solutions</h2>
            <p>
              Procare Maintenance Group delivers integrated maintenance,
              waterproofing and remedial services across Melbourne, supporting
              strata, commercial and residential property portfolios.
            </p>
            <p>
              We provide structured and well-coordinated solutions focused on
              safety, compliance and long-term asset performance.
            </p>
            <div className="about-feature">
              <span className="about-feature__icon">
                <HardHat size={22} aria-hidden="true" />
              </span>
              <div>
                <h3>Our Experience</h3>
                <p>
                  With over 13 years of industry experience, Procare
                  Maintenance Group has delivered works across a broad range
                  of building environments, including high-rise residential,
                  commercial and mixed-use assets. Our experience enables us
                  to manage both routine maintenance and complex rectification
                  works, with a strong understanding of building systems, site
                  constraints and compliance requirements.
                </p>
              </div>
            </div>
          </div>
          <div className="about-story__image">
            <img
              src="/images/about-rope-access-team.jpg"
              alt="Two rope-access technicians working on a glass high-rise facade"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      <section className="about-capability">
        <div className="container about-capability__grid">
          <div className="about-capability__image">
            <img
              src="/images/about-waterproofing.jpg"
              alt="Technician applying a waterproofing membrane to a rooftop surface"
              loading="lazy"
            />
          </div>
          <div className="about-capability__copy">
            <span className="about-story__eyebrow">What we deliver</span>
            <h2>Our Capability</h2>
            <p>
              Our capability spans maintenance, waterproofing and remedial
              works, with the ability to deliver across both internal and
              external building environments, including high-rise conditions.
            </p>
            <p>
              We provide integrated solutions combining investigation,
              rectification and reinstatement, ensuring works are completed
              efficiently and to a consistent professional standard.
            </p>
            <div className="about-feature about-feature--dark">
              <span className="about-feature__icon">
                <ClipboardCheck size={22} aria-hidden="true" />
              </span>
              <div>
                <h3>Our Approach to Delivery</h3>
                <p>
                  We operate with a structured and solutions-driven approach,
                  ensuring all works are properly assessed, planned and
                  executed with minimal disruption to occupants and building
                  operations. Our focus is on accurate diagnosis, coordinated
                  delivery and long-term performance outcomes.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="about-cta">
        <img
          className="about-cta__image"
          src="/images/about-site-inspection.jpg"
          alt=""
          loading="lazy"
        />
        <div className="about-cta__overlay" aria-hidden="true" />
        <div className="container about-cta__content">
          <span className="about-story__eyebrow">Procare Maintenance Group</span>
          <h2>Experience You Can Rely On</h2>
          <p>
            With extensive experience operating within occupied environments,
            Procare Maintenance Group delivers works with a strong focus on
            safety, coordination and operational efficiency. We prioritise
            clear communication, minimal disruption and consistent delivery
            standards across all projects.
          </p>
          <Link className="button button--amber" to="/#contact">
            Speak with our team
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
