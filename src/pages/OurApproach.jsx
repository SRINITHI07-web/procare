import { ArrowRight, Clock3, PhoneCall } from "lucide-react";
import { Link } from "react-router-dom";
import Delivery from "../components/Delivery.jsx";
import PageBanner from "../components/PageBanner.jsx";
import { company } from "../data/siteData.js";

export default function OurApproach() {
  return (
    <>
      <PageBanner
        title="Our Approach"
        breadcrumbs={[{ label: "Our Approach" }]}
        image="/images/page-banner-approach.jpg"
        fallback="https://images.unsplash.com/photo-1515263487990-61b07816b324?auto=format&fit=crop&w=2000&q=85"
      />
      <section className="approach-intro section-pad">
        <div className="container approach-intro__inner">
          <span className="eyebrow">A clear path from issue to outcome</span>
          <h2>Good work starts with a shared understanding.</h2>
          <p>We make maintenance easier to manage with an open, practical process. You know what happens next, who is coordinating it and how to get an update.</p>
        </div>
      </section>
      <Delivery />
      <section className="approach-expectations section-pad">
        <div className="container approach-expectations__grid">
          <div>
            <span className="eyebrow">What you can expect</span>
            <h2>Communication that keeps the work moving.</h2>
          </div>
          <ul>
            <li><span>01</span> An agreed scope and point of contact.</li>
            <li><span>02</span> Practical coordination around occupied sites.</li>
            <li><span>03</span> Progress updates and a clear completion handover.</li>
          </ul>
        </div>
      </section>
      <section className="emergency emergency--page">
        <div className="container emergency__inner">
          <div className="emergency__icon"><Clock3 size={24} aria-hidden="true" /></div>
          <div className="emergency__copy">
            <span>Urgent building issue?</span>
            <h2>24/7 emergency & after-hours response.</h2>
            <p>Call our team to discuss urgent maintenance needs and next steps.</p>
          </div>
          <a className="button button--light" href={`tel:${company.phoneLink}`}>
            <PhoneCall size={17} aria-hidden="true" /> Call {company.phone} <ArrowRight size={16} />
          </a>
        </div>
      </section>
      <section className="approach-bottom-cta">
        <div className="container">
          <h2>Have a building issue to work through?</h2>
          <Link className="button button--amber" to="/#contact">Request a site inspection <ArrowRight size={17} /></Link>
        </div>
      </section>
    </>
  );
}
