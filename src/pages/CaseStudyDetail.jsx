import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  House,
  MapPin,
} from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { caseStudies } from "../data/caseStudiesData.js";
import NotFound from "./NotFound.jsx";

export default function CaseStudyDetail() {
  const { slug } = useParams();
  const project = caseStudies.find((item) => item.slug === slug);

  if (!project) return <NotFound />;

  const sections = [
    ["Project Overview", project.summary],
    ["The Challenge", project.challenge],
    ["Investigation & Root Cause", project.investigation],
    ["Rectification & Execution", project.execution],
    ["Final Outcome", project.outcome],
  ];

  return (
    <>
      <section
        className="project-detail-hero"
        style={{ backgroundImage: `url("${project.image}")` }}
      >
        <div className="project-detail-hero__shade" aria-hidden="true" />
        <div className="container project-detail-hero__content">
          <nav className="project-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">
              <House size={14} aria-hidden="true" />
              Home
            </Link>
            <ChevronRight size={14} aria-hidden="true" />
            <Link to="/case-studies">Case Studies</Link>
            <ChevronRight size={14} aria-hidden="true" />
            <span aria-current="page">{project.title}</span>
          </nav>
          <div className="project-detail-hero__meta">
            <span>{project.category}</span>
            <span><MapPin size={15} aria-hidden="true" />{project.location}</span>
          </div>
          <h1>{project.title}</h1>
        </div>
      </section>
      <article className="project-detail section-pad">
        <div className="container">
          <Link className="back-link" to="/case-studies">
            <ArrowLeft size={16} aria-hidden="true" />
            All case studies
          </Link>
          <div className="project-detail__layout">
            <div className="project-detail__sections">
              {sections.map(([title, copy], index) => (
                <section className="project-detail__section" key={title}>
                  <span className="project-detail__number">
                    {(index + 1).toString().padStart(2, "0")}
                  </span>
                  <div>
                    <h2>{title}</h2>
                    <p>{copy}</p>
                  </div>
                </section>
              ))}
            </div>
            <aside className="project-detail__cta">
              <span className="project-detail__cta-icon">
                <CheckCircle2 size={20} aria-hidden="true" />
              </span>
              <span className="eyebrow">Talk to our Melbourne team</span>
              <h2>Need help with a similar building issue?</h2>
              <p>
                Arrange a site inspection and discuss the right next step for
                your property.
              </p>
              <Link className="button button--amber" to="/#contact">
                Request a similar site inspection
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </aside>
          </div>
          <p className="project-detail__photo-note">
            Project photography is illustrative and may not depict the specific site or works described.
          </p>
        </div>
      </article>
    </>
  );
}
