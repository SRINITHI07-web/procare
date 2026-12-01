import { Link } from "react-router-dom";
import PageBanner from "../components/PageBanner.jsx";

export default function NotFound() {
  return (
    <>
      <PageBanner title="Page not found" breadcrumbs={[{ label: "Not Found" }]} />
      <section className="not-found section-pad">
        <div className="container">
          <h2>We couldn&apos;t find that page.</h2>
          <p>The link may have changed. Head back to the home page to find what you need.</p>
          <Link className="button button--amber" to="/">Back to home</Link>
        </div>
      </section>
    </>
  );
}
