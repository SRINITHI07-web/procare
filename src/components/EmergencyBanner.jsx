import { ArrowUpRight, Clock3, PhoneCall } from "lucide-react";
import { company } from "../data/siteData.js";

export default function EmergencyBanner() {
  return (
    <section className="emergency" aria-labelledby="emergency-title">
      <div className="container emergency__inner">
        <div className="emergency__icon">
          <Clock3 size={24} aria-hidden="true" />
        </div>
        <div className="emergency__copy">
          <span>Urgent building issue?</span>
          <h2 id="emergency-title">24/7 emergency & after-hours support.</h2>
          <p>Call our team to discuss urgent maintenance needs and next steps.</p>
        </div>
        <a className="button button--light" href={`tel:${company.phoneLink}`}>
          <PhoneCall size={17} aria-hidden="true" />
          Call {company.phone}
          <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
