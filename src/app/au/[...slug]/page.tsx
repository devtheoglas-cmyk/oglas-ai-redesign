import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  AustraliaCaseStudiesPage,
  AustraliaContactPage,
  AustraliaFaqPage,
  AustraliaHowWeWorkPage,
  AustraliaIndustriesPage,
  AustraliaPricingPage,
  AustraliaPrivacyPage,
  AustraliaServicePage,
  AustraliaServicesPage,
  auMetadata,
  auRouteKeys,
  auServices,
  auSupportPages,
  getAuService,
} from "../au-content";

export function generateStaticParams() {
  return auRouteKeys.map((slug) => ({ slug: [slug] }));
}

function pageKey(slug: string[]) {
  return slug.join("/");
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string[] }> }): Promise<Metadata> {
  const { slug } = await params;
  const key = pageKey(slug);
  const service = auServices.find((item) => item.path.replace(/^\/au\//, "").replace(/\/$/, "") === key);
  if (service) return auMetadata(`${service.title} Australia | Oglas AI`, service.summary, service.path);
  const support = {
    services: [auSupportPages.services, "/au/services/"],
    "how-we-work": [auSupportPages.how, "/au/how-we-work/"],
    "case-studies": [auSupportPages.cases, "/au/case-studies/"],
    pricing: [auSupportPages.pricing, "/au/pricing/"],
    "privacy-and-data-security": [auSupportPages.privacy, "/au/privacy-and-data-security/"],
    industries: [auSupportPages.industries, "/au/industries/"],
    faq: [auSupportPages.faq, "/au/faq/"],
    contact: [auSupportPages.contact, "/au/contact/"],
  } as const;
  const item = support[key as keyof typeof support];
  return item ? auMetadata(item[0].title, item[0].description, item[1]) : {};
}

export default async function AustraliaNestedPage({ params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params;
  const key = pageKey(slug);
  const service = auServices.find((item) => item.path.replace(/^\/au\//, "").replace(/\/$/, "") === key);
  if (service) return <AustraliaServicePage service={service} />;
  switch (key) {
    case "services": return <AustraliaServicesPage />;
    case "how-we-work": return <AustraliaHowWeWorkPage />;
    case "case-studies": return <AustraliaCaseStudiesPage />;
    case "pricing": return <AustraliaPricingPage />;
    case "privacy-and-data-security": return <AustraliaPrivacyPage />;
    case "industries": return <AustraliaIndustriesPage />;
    case "faq": return <AustraliaFaqPage />;
    case "contact": return <AustraliaContactPage />;
    default: notFound();
  }
}
