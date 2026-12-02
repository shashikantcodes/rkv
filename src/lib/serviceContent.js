import servicesData from "@/data/services.json";
import companyData from "@/data/company.json";

const GROUP_PROFILES = {
  "business-solutions": {
    audience: [
      "Founders launching new startups, Private Limited companies, or LLPs",
      "MSMEs and growing enterprises formalizing statutory & tax compliance",
      "Businesses seeking structured accounting, MIS, and Virtual CFO oversight",
      "Existing firms expanding operations or updating MCA corporate records",
    ],
    eligibility: [
      "Valid identity & address proof (PAN, Aadhaar/Passport) of promoters or directors",
      "Registered business address proof in India (ownership deed or rent agreement with NOC)",
      "Active business email and mobile number for OTP-based portal verification",
      "Entity-specific incorporation or prior registration records where applicable",
    ],
    documents: [
      "PAN Card & Aadhaar Card of Directors / Partners / Proprietor",
      "Passport-size photographs & Digital Signature Certificate (DSC) where required",
      "Registered Office Proof (Utility Bill not older than 2 months + Rent Agreement/NOC)",
      "Certificate of Incorporation / Partnership Deed / MOA & AOA (for existing entities)",
      "Bank statement / cancelled cheque and GST / Udyam records if already registered",
    ],
    process: [
      {
        step: "01",
        title: "Requirement & Eligibility Assessment",
        desc: "Our advisory desk reviews your business structure, objectives, and applicable statutory scope.",
      },
      {
        step: "02",
        title: "Document Collection & Verification",
        desc: "We provide a tailored checklist and verify all KYC, financial, and address records for accuracy.",
      },
      {
        step: "03",
        title: "Drafting & Authorized Filing",
        desc: "Qualified professionals prepare declarations, resolutions, or tax forms and submit them on official portals.",
      },
      {
        step: "04",
        title: "Follow-up & Query Resolution",
        desc: "We track departmental processing and respond promptly to any clarification or scrutiny notices.",
      },
      {
        step: "05",
        title: "Certificate & Compliance Handover",
        desc: "Final registration certificates, acknowledgments, and ongoing compliance calendars are delivered digitally.",
      },
    ],
    timeline: "3 – 10 Working Days (subject to portal & regulatory processing)",
    complianceNote: `${companyData.complianceDisclaimer} Regulated CA, CS, and statutory tax filings are executed through appropriately qualified and authorised professionals.`,
  },
  "legal-certifications": {
    audience: [
      "Brands and startups safeguarding logos, wordmarks, software, or product designs",
      "Manufacturing, food, IT, and healthcare businesses pursuing ISO or quality marks",
      "Vendors qualifying for government tenders, GeM, and enterprise procurement",
      "Exporters requiring CE marking or international quality compliance",
    ],
    eligibility: [
      "Individual creators, startups, MSMEs, or incorporated entities with active operations",
      "Distinctive brand name/logo or documented operational quality/security processes",
      "Clear ownership or authorization for intellectual property or facility audits",
      "Valid business registration (Udyam/COI/GST) for entity-level certifications",
    ],
    documents: [
      "Applicant KYC (PAN, Aadhaar) & Certificate of Incorporation / Udyam Certificate",
      "Brand Logo / Wordmark artwork or technical product/process documentation",
      "Signed Power of Attorney (Form TM-48) or Audit Authorization Letter",
      "User Affidavit / prior use evidence (if claiming prior trademark usage)",
      "Existing SOPs, quality manuals, or facility layout (for ISO / HACCP / GMP)",
    ],
    process: [
      {
        step: "01",
        title: "Pre-Filing Search / Gap Analysis",
        desc: "We conduct class-wise IP conflict searches or ISO readiness gap assessments.",
      },
      {
        step: "02",
        title: "Documentation & Application Drafting",
        desc: "Applications, specifications, or quality manuals are drafted to align with regulatory norms.",
      },
      {
        step: "03",
        title: "Registry Filing / Certification Audit",
        desc: "Submission on IP India portals or coordination with accredited certification bodies.",
      },
      {
        step: "04",
        title: "Objection Handling & Closure",
        desc: "Structured replies to examination reports or closure of audit non-conformities.",
      },
      {
        step: "05",
        title: "Certificate Issuance & Renewal Tracking",
        desc: "Delivery of official registration/ISO certificate with surveillance and renewal reminders.",
      },
    ],
    timeline: "5 – 15 Working Days for filing/audit initiation (statutory examination timelines vary)",
    complianceNote: `${companyData.complianceDisclaimer} Trademark filings and accredited certification audits are coordinated with authorised IP attorneys and accredited bodies.`,
  },
  "finance-funding": {
    audience: [
      "DPIIT-recognized startups preparing for seed grants, angel rounds, or VC raises",
      "MSMEs seeking collateral-free CGTMSE loans, PMEGP subsidies, or working capital",
      "Manufacturing & service units investing in machinery, expansion, or project finance",
      "Founders needing investor-grade pitch decks, valuations, and financial models",
    ],
    eligibility: [
      "Registered business entity (Proprietorship, Partnership, LLP, or Pvt Ltd)",
      "Clean credit history (CIBIL/CMR) and verifiable banking/GST turnover where applicable",
      "Viable business model or bankable project report aligned with scheme/lender norms",
      "Udyam MSME or DPIIT Startup India recognition for government scheme routes",
    ],
    documents: [
      "Entity KYC, Certificate of Incorporation, MOA/AOA, and Udyam / DPIIT Certificate",
      "Last 2–3 years ITRs, audited financials, and 12 months bank statements",
      "GST returns (GSTR-3B) and existing debt schedule (if any)",
      "Detailed Project Report (DPR) / CMA Data / Pitch Deck & Financial Model",
      "Machinery quotations or property papers (for equipment or secured finance)",
    ],
    process: [
      {
        step: "01",
        title: "Eligibility & Capital Mapping",
        desc: "We assess your financials, credit profile, and stage to identify optimal funding or scheme routes.",
      },
      {
        step: "02",
        title: "DPR, Pitch Deck & Financial Modelling",
        desc: "Preparation of bankable CMA data, project reports, or investor-ready financial models.",
      },
      {
        step: "03",
        title: "Dossier Verification & Submission",
        desc: "Complete packaging and submission to partner banks, NBFCs, government portals, or investors.",
      },
      {
        step: "04",
        title: "Appraisal & Due Diligence Support",
        desc: "Assisting founders during lender credit appraisals, queries, or investor Q&A sessions.",
      },
      {
        step: "05",
        title: "Sanction & Disbursement Coordination",
        desc: "Tracking sanction terms, subsidy claims, or term-sheet closure milestones.",
      },
    ],
    timeline: "7 – 21 Working Days for dossier & submission (sanction timelines depend on lender/authority)",
    complianceNote: `${companyData.complianceDisclaimer} RK VNEXA PRIVATE LIMITED is a consultancy and facilitation platform, not a bank, NBFC, or direct lender, and does not guarantee loan sanctions, grants, or subsidies.`,
  },
  "technology-cyber": {
    audience: [
      "Startups and enterprises launching scalable web platforms, SaaS, or mobile apps",
      "Businesses automating customer support, CRM, and WhatsApp operations with AI",
      "Organizations requiring VAPT, bug testing, or ISO 27001 security readiness",
      "Companies facing active website hacks, malware infections, or server breaches",
    ],
    eligibility: [
      "Clear project scope, business workflow goals, or target digital asset ownership",
      "Written authorization for security testing, VAPT, or emergency server recovery",
      "Access to domain, hosting, cloud, or repository credentials as required",
      "Designated technical or business point of contact for sprint sign-offs",
    ],
    documents: [
      "Scope of Work (SOW) / Feature Brief / System Architecture Overview",
      "Brand guidelines, UI references, and content/API documentation",
      "Domain / Cloud / Hosting access & Authorization Letter (for security audits)",
      "Existing codebase or staging environment URLs (for redesigns, integrations, or VAPT)",
    ],
    process: [
      {
        step: "01",
        title: "Discovery & Architecture Blueprint",
        desc: "Technical scoping, threat modelling, or UX wireframing aligned to your business goals.",
      },
      {
        step: "02",
        title: "Agile Engineering / Security Audit",
        desc: "Clean code development, AI workflow integration, or deep manual & automated VAPT.",
      },
      {
        step: "03",
        title: "QA, Performance & Security Hardening",
        desc: "Cross-device testing, Core Web Vitals tuning, and OWASP vulnerability patching.",
      },
      {
        step: "04",
        title: "Production Deployment & Verification",
        desc: "Zero-downtime rollout on cloud infrastructure with SSL, WAF, and monitoring.",
      },
      {
        step: "05",
        title: "AMC, Monitoring & Scale Support",
        desc: "Ongoing SLA maintenance, feature iterations, and continuous security oversight.",
      },
    ],
    timeline: "1 – 6 Weeks depending on project complexity (24–48 hrs for emergency cyber response)",
    complianceNote: `${companyData.complianceDisclaimer} All ethical hacking, VAPT, and server remediation activities are conducted strictly under written client authorization.`,
  },
  "growth-operations": {
    audience: [
      "B2B & B2C brands scaling lead generation, paid media, and organic visibility",
      "Growing companies outsourcing inside sales, telecalling, HR, or back-office ops",
      "Importers and exporters entering global markets with DGFT & trade compliance",
      "Businesses undergoing corporate restructuring or compliant entity closure",
    ],
    eligibility: [
      "Active commercial entity with defined product, service, or operational requirements",
      "Clear KPIs, target geographies, or headcount/outsourcing scope",
      "Compliant statutory standing (or pre-closure audit readiness for exit services)",
      "Designated stakeholder for weekly reporting and campaign/ops approvals",
    ],
    documents: [
      "Company profile, product/service catalog, and target audience brief",
      "Brand assets, ad account access, or CRM credentials (for marketing & sales)",
      "Job descriptions / SOPs / HR policy templates (for recruitment & BPO)",
      "IEC, bank AD code, or board resolutions (for trade or restructuring)",
    ],
    process: [
      {
        step: "01",
        title: "Audit & Growth / Ops Strategy",
        desc: "Baseline performance audit, funnel mapping, or operational SLA definition.",
      },
      {
        step: "02",
        title: "Setup, Playbooks & Team Alignment",
        desc: "Configuring campaigns, CRM pipelines, HR workflows, or export documentation.",
      },
      {
        step: "03",
        title: "Active Execution & Outreach",
        desc: "Launching campaigns, SDR calling desks, hiring drives, or back-office operations.",
      },
      {
        step: "04",
        title: "Optimization & MIS Reporting",
        desc: "Weekly data-driven tuning, conversion tracking, and transparent MIS dashboards.",
      },
      {
        step: "05",
        title: "Scale & Continuous Improvement",
        desc: "Expanding high-ROI channels, territories, or operational capacity sustainably.",
      },
    ],
    timeline: "5 – 14 Working Days for onboarding & launch (ongoing monthly retainers available)",
    complianceNote: `${companyData.complianceDisclaimer} Legal restructuring, strike-off filings, and statutory labour/trade filings are executed through authorised professionals.`,
  },
};

export function getAllDivisions() {
  return servicesData;
}

export function getDivisionBySlug(divisionSlug) {
  return servicesData.find((div) => div.slug === divisionSlug) || null;
}

export function getAllServiceParams() {
  const params = [];
  for (const division of servicesData) {
    for (const service of division.services) {
      params.push({
        divisionSlug: division.slug,
        serviceSlug: service.slug,
      });
    }
  }
  return params;
}

export function getServiceDetail(divisionSlug, serviceSlug) {
  const division = getDivisionBySlug(divisionSlug);
  if (!division) return null;

  const service = division.services.find((s) => s.slug === serviceSlug);
  if (!service) return null;

  const profile =
    GROUP_PROFILES[division.navGroup] || GROUP_PROFILES["business-solutions"];

  const relatedServices = division.services
    .filter((s) => s.slug !== service.slug)
    .slice(0, 6);

  return {
    division,
    service,
    overview: `${service.shortDesc} Under our ${division.title} division, RK VNEXA PRIVATE LIMITED delivers structured, audit-ready execution tailored for startups, MSMEs, and growing enterprises.`,
    benefits: [
      `Dedicated specialist support for ${service.name} from discovery to final delivery`,
      "Transparent milestone tracking with zero hidden procedural surprises",
      "Documentation prepared to align with current MCA, tax, banking, or technical standards",
      "Integrated access to 21+ business, legal, finance, and technology divisions under one roof",
    ],
    targetAudience: profile.audience,
    eligibility: profile.eligibility,
    documents: profile.documents,
    process: profile.process,
    timeline: profile.timeline,
    pricing: {
      tier: "Custom Quote",
      note: "Tailored to your entity type, transaction volume, and scope. Request a free consultation for an exact transparent fee breakdown.",
    },
    faqs: [
      {
        q: `How does RK VNEXA assist with ${service.name}?`,
        a: `We provide end-to-end documentation review, structured preparation, portal/process coordination, and timely follow-up through our ${division.title} specialists and authorised partners.`,
      },
      {
        q: `What is the typical timeline for ${service.name}?`,
        a: `Standard execution typically takes ${profile.timeline}. Exact turnaround depends on document completeness and third-party or statutory processing times.`,
      },
      {
        q: "Are government fees or third-party charges included?",
        a: "Statutory government fees, stamp duties, or accredited audit fees are communicated transparently at actuals alongside our professional consultancy quote before initiation.",
      },
      {
        q: "Can we combine this with other business or compliance services?",
        a: "Yes. Most clients bundle related services across our 21 divisions—such as registration, GST, funding readiness, web/AI, or cyber security—for streamlined execution.",
      },
    ],
    relatedServices,
    complianceNote: profile.complianceNote,
  };
}

