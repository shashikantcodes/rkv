import servicesData from "@/data/services.json";
import schemesData from "@/data/schemes.json";
import cyberData from "@/data/cyberSecurity.json";

export default function sitemap() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://rkvnexa.com";
  const now = new Date().toISOString();

  const staticRoutes = [
    "",
    "/about",
    "/contact",
    "/services",
    "/schemes",
    "/cyber-security",
    "/privacy-policy",
    "/terms",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : 0.8,
  }));

  const divisionRoutes = servicesData.map((div) => ({
    url: `${baseUrl}/services/${div.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  const serviceRoutes = servicesData.flatMap((div) =>
    div.services.map((srv) => ({
      url: `${baseUrl}/services/${div.slug}/${srv.slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    }))
  );

  const schemeRoutes = schemesData.map((scheme) => ({
    url: `${baseUrl}/schemes/${scheme.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  const cyberRoutes = cyberData.services.map((srv) => ({
    url: `${baseUrl}/cyber-security/${srv.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  return [
    ...staticRoutes,
    ...divisionRoutes,
    ...serviceRoutes,
    ...schemeRoutes,
    ...cyberRoutes,
  ];
}

