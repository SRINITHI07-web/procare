import { useEffect } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import Footer from "./components/Footer.jsx";
import Navbar from "./components/Navbar.jsx";
import WhatsAppButton from "./components/WhatsAppButton.jsx";
import CaseStudies from "./pages/CaseStudies.jsx";
import CaseStudyDetail from "./pages/CaseStudyDetail.jsx";
import Home from "./pages/Home.jsx";
import NotFound from "./pages/NotFound.jsx";
import OurApproach from "./pages/OurApproach.jsx";
import WhatWeDo from "./pages/WhatWeDo.jsx";
import WhoWeAre from "./pages/WhoWeAre.jsx";
import { caseStudies } from "./data/caseStudiesData.js";

function ScrollToRoute() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (hash) {
        document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView();
      } else {
        window.scrollTo({ top: 0, left: 0, behavior: "auto" });
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, [pathname, hash]);

  return null;
}

function RouteDocumentTitle() {
  const { pathname } = useLocation();

  useEffect(() => {
    const project = caseStudies.find(
      (item) => pathname === `/case-studies/${item.slug}`,
    );
    const routeTitles = {
      "/": "Commercial & Strata Building Maintenance in Melbourne",
      "/case-studies": "Melbourne Maintenance Project Case Studies",
      "/what-we-do": "Commercial & Strata Maintenance Services",
      "/who-we-are": "Who We Are",
      "/our-approach": "Our Building Maintenance Approach",
    };
    document.title = `${project?.title || routeTitles[pathname] || "Page Not Found"} | Procare Maintenance Group`;
  }, [pathname]);

  return null;
}

function SiteRoutes() {
  return (
    <>
      <ScrollToRoute />
      <RouteDocumentTitle />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/case-studies" element={<CaseStudies />} />
          <Route path="/case-studies/:slug" element={<CaseStudyDetail />} />
          <Route path="/what-we-do" element={<WhatWeDo />} />
          <Route path="/who-we-are" element={<WhoWeAre />} />
          <Route path="/our-approach" element={<OurApproach />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <SiteRoutes />
    </BrowserRouter>
  );
}
