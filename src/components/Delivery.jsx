import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { deliverySteps } from "../data/siteData.js";
import SectionHeading from "./SectionHeading.jsx";

export default function Delivery() {
  return (
    <section className="delivery section-pad" id="approach">
      <div className="container">
        <div className="delivery__heading">
          <SectionHeading
            eyebrow="A better way to work"
            title="Clear from first conversation to final check."
            description="Good outcomes come from good communication. Our straightforward delivery model keeps you informed at every step."
          />
          <Link className="text-link" to="/#contact">
            Start a conversation <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </div>
        <ol className="timeline">
          {deliverySteps.map((step) => (
            <li className="timeline__step" key={step.number}>
              <span className="timeline__number">{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
