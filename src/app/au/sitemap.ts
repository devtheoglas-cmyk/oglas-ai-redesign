import type { MetadataRoute } from "next";
import { auServices, auSupportPages, AU_BASE } from "./au-content";

const UAE_EQUIVALENTS: Record<string, string> = {
  "/au/ai-chatbot-development-australia/": "/ai-chatbot-development-in-dubai-uae",
  "/au/workflow-automation-services-australia/": "/workflow-automation-in-dubai-uae",
  "/au/ai-document-processing-australia/": "/ai-powered-document-processing-in-dubai-uae",
  "/au/custom-software-development-australia/": "/custom-software-development-services-in-dubai-uae",
  "/au/ai-dashboard-development-australia/": "/ai-powered-dashboards-in-dubai-uae",
};

const supportRoutes = [
  ["/au/", "AI Solutions Company Australia"],
  ["/au/services/", auSupportPages.services.title],
  ["/au/how-we-work/", auSupportPages.how.title],
  ["/au/case-studies/", auSupportPages.cases.title],
  ["/au/pricing/", auSupportPages.pricing.title],
  ["/au/privacy-and-data-security/", auSupportPages.privacy.title],
  ["/au/industries/", auSupportPages.industries.title],
  ["/au/faq/", auSupportPages.faq.title],
  ["/au/contact/", auSupportPages.contact.title],
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const serviceRoutes = auServices.map((service) => [service.path, service.title] as const);
  return [...supportRoutes, ...serviceRoutes].map(([path, title]) => {
    const uae = UAE_EQUIVALENTS[path];
    return {
      url: `${AU_BASE}${path}`,
      changeFrequency: "monthly" as const,
      alternates: uae ? { languages: { "en-AU": `${AU_BASE}${path}`, "en-AE": `${AU_BASE}${uae}`, "x-default": `${AU_BASE}${uae}` } } : undefined,
      images: [],
      lastModified: new Date(),
    };
  });
}
