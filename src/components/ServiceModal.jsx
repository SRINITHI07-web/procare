import { ArrowRight, Check, X } from "lucide-react";
import { useEffect } from "react";

export default function ServiceModal({ service, onClose }) {
  useEffect(() => {
    if (!service) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    document.body.classList.add("modal-open");
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.classList.remove("modal-open");
    };
  }, [service, onClose]);

  if (!service) return null;

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        className="service-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="service-modal-title"
      >
        <button
          className="service-modal__close"
          type="button"
          onClick={onClose}
          aria-label="Close service details"
        >
          <X size={20} />
        </button>
        <span className="eyebrow">Service scope · {service.number}</span>
        <h2 id="service-modal-title">{service.title}</h2>
        <p>{service.description}</p>
        <h3>How we can help</h3>
        <ul>
          {service.scope.map((item) => (
            <li key={item}>
              <Check size={17} aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
        <a className="button button--amber" href="#contact" onClick={onClose}>
          Request an inspection <ArrowRight size={17} aria-hidden="true" />
        </a>
      </section>
    </div>
  );
}
