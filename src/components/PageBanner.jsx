import { ChevronRight, House } from "lucide-react";
import { Link } from "react-router-dom";

export default function PageBanner({
  title,
  breadcrumbs = [],
  image,
  fallback,
}) {
  const trail = [{ label: "Home", to: "/" }, ...breadcrumbs];

  return (
    <section className="page-banner">
      <div
        className="page-banner__image"
        aria-hidden="true"
        style={{
          backgroundImage: image
            ? `url("${image}")${fallback ? `, url("${fallback}")` : ""}`
            : undefined,
        }}
      />
      <div className="page-banner__overlay" aria-hidden="true" />
      <div className="container page-banner__content">
        <p className="page-banner__eyebrow">Procare Maintenance Group · Melbourne</p>
        <h1>{title}</h1>
        <nav className="breadcrumb-pill" aria-label="Breadcrumb">
          {trail.map((item, index) => (
            <span className="breadcrumb-pill__item" key={`${item.label}-${index}`}>
              {index > 0 && <ChevronRight size={14} aria-hidden="true" />}
              {item.to && index !== trail.length - 1 ? (
                <Link to={item.to} aria-label={index === 0 ? "Home" : undefined}>
                    {index === 0 ? (
                      <>
                        <House size={13} aria-hidden="true" />
                        Home
                      </>
                    ) : item.label}
                </Link>
              ) : (
                <span aria-current="page">{item.label}</span>
              )}
            </span>
          ))}
        </nav>
      </div>
    </section>
  );
}
