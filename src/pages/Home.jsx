import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import About from "../components/About.jsx";
import Delivery from "../components/Delivery.jsx";
import EmergencyBanner from "../components/EmergencyBanner.jsx";
import Hero from "../components/Hero.jsx";
import InspectionForm from "../components/InspectionForm.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import Services from "../components/Services.jsx";
import { caseStudies } from "../data/caseStudiesData.js";

function FeaturedProjects() {
  return (
    <section className="featured-projects section-pad">
      <div className="container">
        <div className="featured-projects__heading">
          <SectionHeading
            eyebrow="Selected work"
            title="A considered approach. On every site."
            description="Explore recent maintenance, water-ingress and high-access work delivered by our Melbourne team."
          />
          <Link className="text-link" to="/case-studies">
            View all case studies <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </div>
        <div className="project-preview-grid">
          {caseStudies.slice(0, 3).map((project) => (
            <Link
              className="project-preview"
              to={`/case-studies/${project.slug}`}
              key={project.slug}
            >
              <span
                className="project-preview__image"
                style={{
                  backgroundImage: `url("${project.image}")`,
                }}
                aria-hidden="true"
              />
              <span className="project-preview__body">
                <span className="project-preview__category">{project.category}</span>
                <strong>{project.title}</strong>
                <span className="project-preview__link">
                  View project <ArrowRight size={15} aria-hidden="true" />
                </span>
              </span>
            </Link>
          ))}
        </div>
        <p className="project-disclaimer">
          Project photographs are illustrative and may not depict the specific site or works described.
        </p>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <FeaturedProjects />
      <Delivery />
      <EmergencyBanner />
      <InspectionForm />
    </>
  );
}
