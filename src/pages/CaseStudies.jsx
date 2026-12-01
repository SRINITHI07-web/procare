import { ArrowRight, MapPin } from "lucide-react";
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import PageBanner from "../components/PageBanner.jsx";
import {
  caseStudies,
  caseStudyCategories,
  latestProjectImages,
} from "../data/caseStudiesData.js";

export default function CaseStudies() {
  const [activeCategory, setActiveCategory] = useState("All Projects");
  const visibleProjects = useMemo(
    () =>
      activeCategory === "All Projects"
        ? caseStudies
        : caseStudies.filter((project) => project.category === activeCategory),
    [activeCategory],
  );

  return (
    <>
      <PageBanner
        title="Case Studies"
        breadcrumbs={[{ label: "Projects" }]}
        image="/images/case-studies-rope-hero.jpg"
        fallback="https://images.unsplash.com/photo-1517581177682-a085bb7ffb15?auto=format&fit=crop&w=2000&q=85"
      />
      <section className="portfolio-page section-pad">
        <div className="container">
          <section className="latest-project" aria-labelledby="latest-project-title">
            <div className="latest-project__copy">
              <span>Projects</span>
              <h2 id="latest-project-title">Latest Project</h2>
              <p>
                Procare delivers structured maintenance and remedial projects
                across Melbourne strata and commercial buildings.
              </p>
              <p>
                From water ingress and waterproofing to high-access works, we
                coordinate clear scopes and practical delivery around each site.
              </p>
            </div>
            {latestProjectImages.map((photo) => (
              <div className="latest-project__photo" key={photo.image}>
                <img src={photo.image} alt={photo.alt} loading="lazy" />
              </div>
            ))}
          </section>
          <div className="portfolio-heading">
            <div>
              <span className="eyebrow">Melbourne project portfolio</span>
              <h2>Work delivered with care and accountability.</h2>
            </div>
            <span className="portfolio-heading__count">
              {visibleProjects.length.toString().padStart(2, "0")} Projects
            </span>
          </div>
          <div className="case-filter portfolio-filter" role="group" aria-label="Filter projects by category">
            {caseStudyCategories.map((category) => (
              <button
                type="button"
                key={category}
                className={`case-filter__button${activeCategory === category ? " case-filter__button--active" : ""}`}
                aria-pressed={activeCategory === category}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
          <div className="portfolio-grid" aria-live="polite">
            {visibleProjects.map((project) => (
              <Link
                className="portfolio-card"
                to={`/case-studies/${project.slug}`}
                key={project.slug}
                aria-label={`Read more about ${project.title}`}
              >
                <span className="portfolio-card__image"
                  style={{
                    backgroundImage: `url("${project.image}")`,
                  }}
                  aria-hidden="true"
                />
                <span className="portfolio-card__overlay">
                  <span className="portfolio-card__meta">
                    <span>{project.category}</span>
                    <MapPin size={14} aria-hidden="true" />
                    {project.location}
                  </span>
                  <strong className="portfolio-card__title">{project.title}</strong>
                  <span className="portfolio-card__summary">{project.summary}</span>
                  <span className="portfolio-card__link">
                    Read more <ArrowRight size={16} aria-hidden="true" />
                  </span>
                </span>
              </Link>
            ))}
          </div>
          {visibleProjects.length === 0 && (
            <p className="empty-projects">No projects in this category yet.</p>
          )}
          <p className="portfolio-note">
            Project photography is illustrative and may not depict the specific site or works described.
          </p>
        </div>
      </section>
    </>
  );
}
