export const company = {
  name: "Procare Maintenance Group",
  shortName: "Procare",
  phone: "(03) 9140 0966",
  phoneLink: "+61391400966",
  email: "info@procaremg.com.au",
  whatsapp: "https://wa.me/61391400966",
  address: ["Level M, 51 Queen Street", "Melbourne VIC 3000"],
  mapEmbedUrl:
    "https://maps.google.com/maps?q=Melbourne%20VIC%20Australia&t=&z=15&ie=UTF8&iwloc=&output=embed",
  mapDirectionsUrl:
    "https://www.google.com/maps/dir//''/data=!4m7!4m6!1m1!4e2!1m2!1m1!1s0x6ad646b5d2ba4df7:0x4045675218ccd90!3e0?g_mp=CiVnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLkdldFBsYWNlEAMYASAF",
  abn: "89 694 438 367",
};

export const trustPoints = [
  "Melbourne-based team",
  "Clear scopes & communication",
  "One accountable point of contact",
];

export const clientTypes = [
  {
    number: "01",
    title: "Strata managers",
    description:
      "Practical support for owners corporations, committees and the people keeping shared buildings running.",
    icon: "Building2",
  },
  {
    number: "02",
    title: "Facility managers",
    description:
      "Responsive maintenance and coordinated trades that help protect asset performance and tenant experience.",
    icon: "ClipboardCheck",
  },
  {
    number: "03",
    title: "Commercial property managers",
    description:
      "Reliable building works, planned upgrades and defect rectification across occupied commercial properties.",
    icon: "BriefcaseBusiness",
  },
];

export const services = [
  {
    id: "building-maintenance",
    number: "01",
    title: "Building maintenance",
    description:
      "Keep common areas, building fabric and day-to-day operations in dependable shape.",
    icon: "Wrench",
    image: "/images/building-maintenance.jpg",
    imageFallback:
      "https://images.unsplash.com/photo-1531834685032-c34bf0d84c77?auto=format&fit=crop&w=1200&q=85",
    scope: [
      "Common-area and building-fabric repairs",
      "Routine maintenance and minor works",
      "On-site assessment and clear recommendations",
      "Coordinated access and completion updates",
    ],
  },
  {
    id: "defect-rectification",
    number: "02",
    title: "Defect rectification & waterproofing",
    description:
      "Investigate building issues and coordinate practical, fit-for-purpose rectification works.",
    icon: "ShieldCheck",
    image: "/images/waterproofing-works.jpg",
    imageFallback:
      "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1200&q=85",
    scope: [
      "Building defect inspections and scope definition",
      "Water ingress investigation and rectification",
      "Waterproofing works to suitable areas",
      "Repair planning and close-out communication",
    ],
  },
  {
    id: "high-rise-facade",
    number: "03",
    title: "High-rise & façade",
    description:
      "Planned external building works with careful attention to access, safety and coordination.",
    icon: "HardHat",
    image: "/images/facade-remediation.jpg",
    imageFallback:
      "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1200&q=85",
    scope: [
      "Façade and external-envelope maintenance",
      "High-rise repair and remediation coordination",
      "Access planning and stakeholder communication",
      "Works scheduled around occupied properties",
    ],
  },
  {
    id: "wet-area",
    number: "04",
    title: "Wet area works",
    description:
      "Resolve wet-area wear and water-related issues with a coordinated repair approach.",
    icon: "Droplets",
    image: "/images/wet-area-upgrade.jpg",
    imageFallback:
      "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=1200&q=85",
    scope: [
      "Bathroom, balcony and wet-area repairs",
      "Waterproofing and finish rectification",
      "Targeted investigation of reported issues",
      "Trade coordination through to completion",
    ],
  },
  {
    id: "asset-upgrades",
    number: "05",
    title: "Asset upgrades",
    description:
      "Refresh and improve property assets with considered scopes and organised delivery.",
    icon: "ArrowUpRight",
    image: "/images/melbourne-highrise.jpg",
    imageFallback:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=85",
    scope: [
      "Common-property improvement works",
      "Building refreshes and planned upgrades",
      "Staged works for occupied buildings",
      "Scope, sequencing and progress updates",
    ],
  },
  {
    id: "multi-trade",
    number: "06",
    title: "Multi-trade works",
    description:
      "Bring the right trades together through one coordinated point of contact.",
    icon: "Workflow",
    image: "/images/exterior-maintenance-technician.jpg",
    imageFallback:
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=85",
    scope: [
      "Multi-trade repair and maintenance packages",
      "Sequencing and site coordination",
      "Communication with building stakeholders",
      "Clear progress and completion updates",
    ],
  },
];

export const deliverySteps = [
  {
    number: "01",
    title: "Listen & inspect",
    description:
      "We understand the issue, the site and what matters to your building stakeholders.",
  },
  {
    number: "02",
    title: "Scope & plan",
    description:
      "You receive a clear approach, practical recommendations and an agreed way forward.",
  },
  {
    number: "03",
    title: "Coordinate & deliver",
    description:
      "Our team coordinates the work and keeps you informed as it progresses.",
  },
  {
    number: "04",
    title: "Close out",
    description:
      "We confirm completion and share the next steps or maintenance considerations.",
  },
];

export const caseStudyCategories = [
  "All",
  "Waterproofing & Leaks",
  "High-Rise & Façade",
  "Strata Maintenance",
  "Wet Area Upgrades",
];

export const caseStudies = [
  {
    slug: "southbank-high-rise-balcony-waterproofing",
    title: "Southbank High-Rise Balcony Waterproofing",
    category: "Waterproofing & Leaks",
    clientType: "Owners corporation",
    location: "Southbank, Melbourne",
    summary:
      "A staged balcony water-ingress investigation and rectification plan for an occupied residential tower.",
    challenge:
      "Residents and building management reported recurring water ingress around balcony areas. Access, weather exposure and keeping apartments occupied required a careful, coordinated approach.",
    investigation:
      "The team reviewed reported locations, inspected accessible balcony details and mapped the affected areas. A staged scope was prepared to address identified waterproofing and finish defects while coordinating access with residents.",
    execution:
      "Works were sequenced by area, with resident access arranged in advance and site progress communicated to the building representative. Waterproofing and associated finishes were completed to the agreed scope.",
    outcome:
      "The owners corporation received a documented scope close-out and a coordinated repair to the nominated balcony areas, with clear next steps for ongoing observation.",
    buildingSpecs: [
      ["Property type", "Residential high-rise (illustrative)"],
      ["Site context", "Occupied strata building"],
      ["Work package", "Balcony waterproofing & finishes"],
      ["Location", "Southbank, Melbourne"],
    ],
    image: "/images/case-card-southbank.jpg",
    imageFallback:
      "https://images.unsplash.com/photo-1448630360428-65456885c650?auto=format&fit=crop&w=1400&q=85",
    bannerImage: "/images/case-detail-southbank.jpg",
    bannerImageFallback:
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=2000&q=85",
    featuredImage: "/images/featured-project-one.jpg",
    featuredImageFallback:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85",
    challengeImage: "/images/challenge-southbank.jpg",
    challengeImageFallback:
      "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=1200&q=85",
    solutionImage: "/images/solution-southbank.jpg",
    solutionImageFallback:
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=85",
    gallery: [
      {
        image: "/images/gallery-southbank-1.jpg",
        fallback:
          "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=85",
        alt: "Illustrative building works on a concrete deck",
        caption: "Concrete deck works",
      },
      {
        image: "/images/gallery-southbank-2.jpg",
        fallback:
          "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85",
        alt: "Illustrative maintenance technician at work",
        caption: "On-site trade coordination",
      },
    ],
  },
  {
    slug: "docklands-facade-remedial-rope-access",
    title: "Docklands Façade Remedial & Rope Access",
    category: "High-Rise & Façade",
    clientType: "Commercial property manager",
    location: "Docklands, Melbourne",
    summary:
      "Targeted façade inspections and remedial works planned around an active commercial building.",
    challenge:
      "The property team needed to investigate visible external deterioration at height without disrupting building operations or overlooking safe access planning.",
    investigation:
      "Reported façade areas were reviewed to establish priorities and access requirements. A work plan set out the inspection and repair sequence, site controls and communication with building management.",
    execution:
      "Specialist access and trade activities were coordinated to the agreed programme. The team maintained communication with the site contact and recorded progress across the nominated elevations.",
    outcome:
      "The priority façade items were addressed within the agreed scope and the property manager received a clear summary of completed works and follow-up recommendations.",
    buildingSpecs: [
      ["Property type", "Commercial high-rise (illustrative)"],
      ["Site context", "Active commercial building"],
      ["Work package", "Façade inspection & remedial works"],
      ["Access", "Specialist access planning"],
    ],
    image: "/images/case-card-docklands.jpg",
    imageFallback:
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1400&q=85",
    bannerImage: "/images/case-detail-docklands.jpg",
    bannerImageFallback:
      "https://images.unsplash.com/photo-1523726491678-bf852e717f6a?auto=format&fit=crop&w=2000&q=85",
    featuredImage: "/images/featured-project-two.jpg",
    featuredImageFallback:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85",
    challengeImage: "/images/challenge-docklands.jpg",
    challengeImageFallback:
      "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1200&q=85",
    solutionImage: "/images/solution-docklands.jpg",
    solutionImageFallback:
      "https://images.unsplash.com/photo-1581092334651-ddf26d9a09d0?auto=format&fit=crop&w=1200&q=85",
    gallery: [
      {
        image: "/images/gallery-docklands-1.jpg",
        fallback:
          "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=1200&q=85",
        alt: "Illustrative high-rise façade",
        caption: "High-rise façade",
      },
      {
        image: "/images/gallery-docklands-2.jpg",
        fallback:
          "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85",
        alt: "Illustrative exterior maintenance technician",
        caption: "On-site trade coordination",
      },
    ],
  },
  {
    slug: "collins-street-commercial-wet-area-upgrade",
    title: "Collins St Commercial Wet Area Upgrade",
    category: "Wet Area Upgrades",
    clientType: "Facility manager",
    location: "Melbourne CBD",
    summary:
      "A coordinated wet-area refresh delivered with attention to tenant amenity and building access.",
    challenge:
      "A well-used commercial wet area required an upgrade, and the facility team needed the works planned around daily building use and access windows.",
    investigation:
      "The existing area was reviewed with the site representative. The team confirmed the work boundaries, finishes, trade sequence and access arrangements before scheduling the upgrade.",
    execution:
      "Works were staged to limit disruption, with trades coordinated through the agreed access periods. Progress and practical site considerations were shared with the facility contact.",
    outcome:
      "The nominated wet-area upgrade was completed to the agreed scope, returning the space to use with a coordinated close-out for the building team.",
    buildingSpecs: [
      ["Property type", "Commercial office (illustrative)"],
      ["Site context", "Occupied commercial building"],
      ["Work package", "Wet-area finishes & upgrade"],
      ["Location", "Melbourne CBD"],
    ],
    image: "/images/case-card-collins.jpg",
    imageFallback:
      "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1400&q=85",
    bannerImage: "/images/case-detail-collins.jpg",
    bannerImageFallback:
      "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=2000&q=85",
    featuredImage: "/images/featured-project-three.jpg",
    featuredImageFallback:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85",
    challengeImage: "/images/challenge-collins.jpg",
    challengeImageFallback:
      "https://images.unsplash.com/photo-1581092795360-fd1ca04f0952?auto=format&fit=crop&w=1200&q=85",
    solutionImage: "/images/solution-collins.jpg",
    solutionImageFallback:
      "https://images.unsplash.com/photo-1464938050520-ef2270bb8ce8?auto=format&fit=crop&w=1200&q=85",
    gallery: [
      {
        image: "/images/gallery-collins-1.jpg",
        fallback:
          "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=85",
        alt: "Illustrative updated wet-area interior",
        caption: "Wet-area finishes",
      },
      {
        image: "/images/gallery-collins-2.jpg",
        fallback:
          "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=85",
        alt: "Illustrative maintenance crew on an active site",
        caption: "Site coordination",
      },
    ],
  },
  {
    slug: "st-kilda-strata-basement-leak-rectification",
    title: "St Kilda Strata Basement Leak Rectification",
    category: "Strata Maintenance",
    clientType: "Owners corporation",
    location: "St Kilda, Melbourne",
    summary:
      "A structured investigation of a reported basement leak and coordinated rectification works.",
    challenge:
      "Water ingress had been reported in a shared basement area. The committee wanted the source investigated and a practical repair path that considered residents and common-property access.",
    investigation:
      "The affected area and reported conditions were assessed on site. Findings informed a targeted scope and sequence for the repair, with access requirements communicated to the building representative.",
    execution:
      "Rectification works were coordinated with building management, and the affected common area was monitored through the work period. The team kept stakeholders updated as the agreed tasks progressed.",
    outcome:
      "The nominated repair works were completed and the committee received a clear close-out of the scope, along with guidance on monitoring the area after completion.",
    buildingSpecs: [
      ["Property type", "Multi-residential strata (illustrative)"],
      ["Site context", "Shared basement area"],
      ["Work package", "Leak investigation & rectification"],
      ["Location", "St Kilda, Melbourne"],
    ],
    image: "/images/case-card-st-kilda.jpg",
    imageFallback:
      "https://images.unsplash.com/photo-1524230572899-a752b3835840?auto=format&fit=crop&w=1400&q=85",
    bannerImage: "/images/case-detail-st-kilda.jpg",
    bannerImageFallback:
      "https://images.unsplash.com/photo-1533158326339-7f3cf2404354?auto=format&fit=crop&w=2000&q=85",
    challengeImage: "/images/challenge-st-kilda.jpg",
    challengeImageFallback:
      "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=1200&q=85",
    solutionImage: "/images/solution-st-kilda.jpg",
    solutionImageFallback:
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=85",
    gallery: [
      {
        image: "/images/gallery-st-kilda-1.jpg",
        fallback:
          "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1200&q=85",
        alt: "Illustrative concrete repair and waterproofing work",
        caption: "Concrete and waterproofing works",
      },
      {
        image: "/images/gallery-st-kilda-2.jpg",
        fallback:
          "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=85",
        alt: "Illustrative crew coordinating building works",
        caption: "Coordinated site works",
      },
    ],
  },
];
