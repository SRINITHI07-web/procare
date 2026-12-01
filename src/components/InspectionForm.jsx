import {
  ArrowUpRight,
  ArrowRight,
  CheckCircle2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { useState } from "react";
import { company, services } from "../data/siteData.js";
import SectionHeading from "./SectionHeading.jsx";

const initialForm = {
  name: "",
  companyName: "",
  phone: "",
  email: "",
  service: "",
  suburb: "",
  details: "",
};

export default function InspectionForm() {
  const [form, setForm] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);

  const updateForm = (event) => {
    setSubmitted(false);
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const message = [
      "Hello Procare, I'd like to arrange a site inspection.",
      `Name: ${form.name}`,
      `Organisation: ${form.companyName || "Not provided"}`,
      `Phone: ${form.phone}`,
      `Email: ${form.email || "Not provided"}`,
      `Service: ${form.service || "Not selected"}`,
      `Site suburb: ${form.suburb || "Not provided"}`,
      `Project details: ${form.details}`,
    ].join("\n");
    window.open(
      `${company.whatsapp}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer",
    );
    setSubmitted(true);
  };

  return (
    <section className="contact section-pad" id="contact">
      <div className="container contact__layout">
        <div className="contact__info">
          <SectionHeading
            eyebrow="Let’s get started"
            title="Let’s take a closer look."
            description="Tell us what your property needs. Our Melbourne team will help you work out a practical next step."
          />
          <div className="contact__details">
            <div className="contact-detail">
              <span className="contact-detail__icon">
                <MapPin size={19} aria-hidden="true" />
              </span>
              <div>
                <span>Melbourne office</span>
                <address>
                  {company.address[0]}
                  <br />
                  {company.address[1]}
                </address>
              </div>
            </div>
            <div className="contact-detail">
              <span className="contact-detail__icon">
                <Phone size={18} aria-hidden="true" />
              </span>
              <div>
                <span>Call our team</span>
                <a href={`tel:${company.phoneLink}`}>{company.phone}</a>
              </div>
            </div>
            <div className="contact-detail">
              <span className="contact-detail__icon">
                <Mail size={18} aria-hidden="true" />
              </span>
              <div>
                <span>Email our team</span>
                <a href={`mailto:${company.email}`}>{company.email}</a>
              </div>
            </div>
          </div>
          <div className="contact__callout">
            <span className="contact__callout-dot" />
            <p>
              Not sure what you need yet? That&apos;s okay. Start with a
              conversation.
            </p>
          </div>
        </div>
        <form className="inspection-form" onSubmit={handleSubmit}>
          <div className="inspection-form__heading">
            <div>
              <span className="eyebrow">Site inspection request</span>
              <h3>Tell us about your site.</h3>
            </div>
            <span className="inspection-form__icon">
              <Send size={20} aria-hidden="true" />
            </span>
          </div>
          <div className="form-grid">
            <label>
              Your name <span>*</span>
              <input autoComplete="name" name="name" onChange={updateForm} placeholder="Full name" required value={form.name} />
            </label>
            <label>
              Organisation
              <input autoComplete="organization" name="companyName" onChange={updateForm} placeholder="Company or owners corporation" value={form.companyName} />
            </label>
            <label>
              Phone <span>*</span>
              <input autoComplete="tel" name="phone" onChange={updateForm} placeholder="04xx xxx xxx" required type="tel" value={form.phone} />
            </label>
            <label>
              Email
              <input autoComplete="email" name="email" onChange={updateForm} placeholder="you@company.com.au" type="email" value={form.email} />
            </label>
            <label>
              What can we help with?
              <select name="service" onChange={updateForm} value={form.service}>
                <option value="">Select a service</option>
                {services.map((service) => (
                  <option value={service.title} key={service.id}>{service.title}</option>
                ))}
                <option value="Other property works">Other property works</option>
              </select>
            </label>
            <label>
              Site suburb
              <input autoComplete="address-level2" name="suburb" onChange={updateForm} placeholder="e.g. Southbank" value={form.suburb} />
            </label>
            <label className="form-grid__full">
              A few details <span>*</span>
              <textarea name="details" onChange={updateForm} placeholder="What would you like us to know about the property or works?" required rows="3" value={form.details} />
            </label>
          </div>
          <div className="inspection-form__submit">
            <p><span>*</span> Required fields</p>
            <button className="button button--amber" type="submit">
              Send via WhatsApp <ArrowRight size={17} aria-hidden="true" />
            </button>
          </div>
          {submitted && (
            <p className="form-success" role="status">
              <CheckCircle2 size={17} aria-hidden="true" />
              Your inspection request is ready in WhatsApp. Send the message to reach our team.
            </p>
          )}
        </form>
      </div>
      <div className="contact-map">
        <div className="container">
          <div className="contact-map__heading">
            <div>
              <span className="eyebrow">Visit our Melbourne office</span>
              <h3>Melbourne, VIC, Australia.</h3>
            </div>
            <a
              className="text-link"
              href={company.mapDirectionsUrl}
              target="_blank"
              rel="noreferrer"
            >
              Open in Maps <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="contact-map__frame">
          <iframe
            title="Map of Melbourne, VIC, Australia"
            src={company.mapEmbedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}
