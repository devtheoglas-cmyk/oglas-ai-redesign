import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Clock3,
  Database,
  FileText,
  Layers3,
  LockKeyhole,
  MessageSquare,
  Network,
  ShieldCheck,
  Workflow,
} from "lucide-react";
import Link from "next/link";
import type { ComponentType, ReactNode } from "react";
import { PageHero } from "@/components/page-hero";
import { TalkToOglas } from "@/components/talk-modal";

export const AU_BASE = "https://www.oglas-ai.com";

export type AuFaq = { question: string; answer: string };
export type AuCard = { title: string; copy: string };
export type AuProcessStep = { title: string; copy: string };

export type AuService = {
  key: string;
  path: string;
  title: string;
  h1: string;
  eyebrow: string;
  summary: string;
  description: string;
  cards: AuCard[];
  process: AuProcessStep[];
  useCases: AuCard[];
  faqs: AuFaq[];
  related: { label: string; href: string }[];
};

export const auServices: AuService[] = [
  {
    key: "chatbots",
    path: "/au/ai-chatbot-development-australia/",
    title: "AI Chatbots & Knowledge Assistants",
    h1: "AI Chatbot Development in Australia",
    eyebrow: "AI knowledge systems for Australian businesses",
    summary:
      "Oglas AI develops custom AI chatbots and knowledge assistants for Australian businesses that want employees and customers to find approved information faster. Delivery is remote from Dubai, with clear communication and consultation times arranged in AEST or AEDT.",
    description:
      "Australian organisations often have useful information spread across policies, product documents, operating procedures and internal systems. A custom chatbot can make selected knowledge easier to access without forcing employees or customers to search through disconnected sources. Oglas AI designs conversational systems around the information, users, permissions and escalation rules that matter to each organisation.",
    cards: [
      { title: "Internal knowledge assistants", copy: "Help teams find approved policies, procedures and operational information through a controlled conversational interface." },
      { title: "Customer support chatbots", copy: "Handle recurring product, service and support questions while directing complex or sensitive enquiries to the right team." },
      { title: "HR and policy assistants", copy: "Give employees a clearer way to access approved workplace information, subject to the permissions and source material agreed for the project." },
      { title: "Workflow-aware conversations", copy: "Connect questions with request forms, escalation paths or workflow information where suitable integrations are available." },
    ],
    process: [
      { title: "Discover", copy: "Identify the intended users, information sources, risks, response boundaries and business outcomes." },
      { title: "Prepare", copy: "Review documents and source systems, define ownership, and decide which information is approved for retrieval." },
      { title: "Design", copy: "Plan conversation flows, access rules, escalation behaviour and the interfaces the chatbot needs." },
      { title: "Build", copy: "Develop the knowledge retrieval, conversational experience and compatible integrations within the agreed scope." },
      { title: "Validate", copy: "Test answers, permissions, refusal behaviour, escalation paths and representative Australian business questions." },
      { title: "Improve", copy: "Monitor useful feedback and refine source content, prompts, workflows and controls as requirements evolve." },
    ],
    useCases: [
      { title: "Professional services", copy: "Help staff locate approved engagement, delivery and internal operating information." },
      { title: "Healthcare operations", copy: "Support access to approved administrative and process information without replacing clinical judgement." },
      { title: "Property and facilities", copy: "Make recurring service, maintenance and operational questions easier to route and answer." },
      { title: "Retail and e-commerce", copy: "Support product, order and policy enquiries through information that the business has approved." },
    ],
    faqs: [
      { question: "What does AI chatbot development cost in Australia?", answer: "The cost depends on the number of knowledge sources, integrations, users, controls and testing requirements. Oglas AI scopes a project in AUD after understanding the intended use case and provides a tailored estimate." },
      { question: "Can an AI chatbot use our internal documents?", answer: "Yes, where the documents are suitable and the organisation approves them as knowledge sources. Access, version control and response boundaries should be defined before implementation." },
      { question: "Can a chatbot hand an enquiry to a person?", answer: "Yes, escalation workflows can be designed for sensitive, unclear or out-of-scope enquiries that require human review." },
      { question: "Where is Oglas AI based?", answer: "Oglas AI delivers Australian projects remotely from Dubai, with structured communication and consultation times arranged around Australian working hours." },
    ],
    related: [
      { label: "Workflow automation services in Australia", href: "/au/workflow-automation-services-australia/" },
      { label: "Privacy and data security", href: "/au/privacy-and-data-security/" },
      { label: "How we work with Australian clients", href: "/au/how-we-work/" },
    ],
  },
  {
    key: "workflow",
    path: "/au/workflow-automation-services-australia/",
    title: "Workflow Automation",
    h1: "Workflow Automation Services in Australia",
    eyebrow: "Practical automation for Australian operations",
    summary:
      "Automate approvals, requests, assignments, notifications and recurring business processes with workflow software designed around how your Australian organisation already operates.",
    description:
      "Many businesses do not need another isolated tool. They need requests to move to the right person, documents to reach the right stage, and teams to know what needs attention. Oglas AI maps the current process, identifies avoidable manual work and builds connected workflows around existing systems, roles and business rules. Delivery is remote from Dubai, with transparent scope, AUD estimates and consultation times arranged in AEST or AEDT.",
    cards: [
      { title: "Approval workflows", copy: "Route requests through single or multi-level approvals with reminders, status changes and clear ownership." },
      { title: "Document routing", copy: "Move documents between teams, review stages and systems using defined rules and required checks." },
      { title: "Task assignment", copy: "Create tasks for the right team or role when an enquiry, exception, request or deadline requires action." },
      { title: "Notifications and escalation", copy: "Send useful alerts when a deadline approaches, a workflow changes state or an action is overdue." },
    ],
    process: [
      { title: "Map the current process", copy: "Document the people, systems, decisions, hand-offs and exceptions that make the process work today." },
      { title: "Prioritise the bottleneck", copy: "Choose a workflow where automation can reduce delay, rework, manual coordination or missed follow-up." },
      { title: "Define the rules", copy: "Agree roles, conditions, approval levels, notifications, audit information and exception handling." },
      { title: "Integrate", copy: "Connect compatible business systems and preserve useful information across the workflow." },
      { title: "Test", copy: "Validate normal, overdue, rejected, incomplete and exceptional scenarios with representative users." },
      { title: "Deploy and improve", copy: "Release the workflow in a controlled way and refine it as the organisation learns from real use." },
    ],
    useCases: [
      { title: "Finance and procurement", copy: "Coordinate purchase requests, invoice checks, approvals and exception follow-up." },
      { title: "People and operations", copy: "Organise leave, employee requests, onboarding tasks and internal approvals." },
      { title: "Sales and service", copy: "Assign enquiries, trigger follow-up tasks and keep customer-related work visible." },
      { title: "Compliance and quality", copy: "Support document reviews, evidence collection, sign-off and status reporting." },
    ],
    faqs: [
      { question: "What is workflow automation for an Australian business?", answer: "It is the design of software-driven steps that route work, apply business rules, notify people and record status across a recurring process." },
      { question: "Can workflow automation work with our existing systems?", answer: "Often yes, where suitable APIs, imports or other interfaces are available. Technical compatibility is assessed before the integration approach is confirmed." },
      { question: "How much do workflow automation services cost in Australia?", answer: "Pricing depends on the process, users, systems, approval complexity and testing required. Oglas AI provides an AUD estimate after a focused discovery conversation." },
      { question: "Does Oglas AI provide local Australian support?", answer: "Oglas AI delivers remotely from Dubai and plans communication and consultation around Australian working hours where required." },
    ],
    related: [
      { label: "Custom software development Australia", href: "/au/custom-software-development-australia/" },
      { label: "AI document processing Australia", href: "/au/ai-document-processing-australia/" },
      { label: "Pricing and engagement models", href: "/au/pricing/" },
    ],
  },
  {
    key: "documents",
    path: "/au/ai-document-processing-australia/",
    title: "AI Document Processing",
    h1: "AI Document Processing in Australia",
    eyebrow: "Structured information from business documents",
    summary:
      "Extract, classify, validate and route information from invoices, forms, contracts and business documents with AI document processing designed around Australian workflows.",
    description:
      "Document-heavy work creates avoidable delay when teams repeatedly read, check, copy and route information by hand. Oglas AI builds document processing workflows that combine extraction, classification, validation and human review where needed. The solution is designed around the documents your organisation actually receives, the fields that matter, the systems that should be updated and the controls needed for reliable use.",
    cards: [
      { title: "Invoice and form extraction", copy: "Capture selected fields from supported documents and prepare structured information for review or downstream processing." },
      { title: "Classification and routing", copy: "Identify document types and route them to the appropriate process, team or review queue." },
      { title: "Validation and exception handling", copy: "Apply defined checks and send uncertain, incomplete or unusual records to a person for review." },
      { title: "Business system integration", copy: "Connect approved document outputs with compatible finance, ERP, CRM or workflow systems." },
    ],
    process: [
      { title: "Understand the document set", copy: "Review formats, volumes, variations, fields, quality issues and the decisions that follow extraction." },
      { title: "Define the data contract", copy: "Agree required fields, validation rules, confidence handling, review ownership and audit information." },
      { title: "Configure the workflow", copy: "Design how documents are received, processed, checked, approved and sent to other systems." },
      { title: "Build and integrate", copy: "Implement the extraction and routing experience within the agreed technical scope." },
      { title: "Test real variations", copy: "Validate representative Australian invoices, ABN and GST paperwork, forms and other approved samples." },
      { title: "Monitor quality", copy: "Review exceptions and improve rules, source documents and human review steps over time." },
    ],
    useCases: [
      { title: "Invoices, ABN and GST paperwork", copy: "Prepare relevant information for finance review and reduce repeated manual transcription." },
      { title: "Contracts and supplier documents", copy: "Classify documents and surface selected information for review and follow-up." },
      { title: "Forms and applications", copy: "Move structured data from approved forms into a controlled business process." },
      { title: "Compliance evidence", copy: "Organise evidence and exceptions while keeping human review in the loop where judgement is needed." },
    ],
    faqs: [
      { question: "Can AI document processing handle Australian invoices?", answer: "It can be designed for the document formats, fields and validation rules relevant to Australian invoices and finance workflows, subject to sample review." },
      { question: "Does document automation remove human review?", answer: "Not necessarily. Oglas AI can design confidence thresholds and exception queues so people review records that need judgement or verification." },
      { question: "How does the Privacy Act affect AI document processing?", answer: "The workflow should consider the information collected, access controls, retention, approved processors and the organisation's obligations under applicable privacy requirements." },
      { question: "Can outputs connect to our ERP or accounting system?", answer: "Integration can be considered where the relevant system provides a suitable interface and the required data exchange is technically feasible." },
    ],
    related: [
      { label: "Privacy and data security Australia", href: "/au/privacy-and-data-security/" },
      { label: "Workflow automation services Australia", href: "/au/workflow-automation-services-australia/" },
      { label: "AI dashboard development Australia", href: "/au/ai-dashboard-development-australia/" },
    ],
  },
  {
    key: "custom-software",
    path: "/au/custom-software-development-australia/",
    title: "Custom Software Development",
    h1: "Custom Software Development in Australia",
    eyebrow: "Business software built around Australian operations",
    summary:
      "Build tailored applications, portals, ERP and CRM systems, integrations and AI-enabled tools for Australian businesses whose workflows do not fit off-the-shelf software.",
    description:
      "Off-the-shelf software can be useful until an organisation needs different rules, approvals, data flows or reporting. Oglas AI helps Australian businesses turn those requirements into practical software: from a focused internal application to a connected operational platform. The work starts with the business process and the decisions the software must support, then moves through architecture, delivery, testing and improvement. Oglas AI delivers remotely from Dubai and provides scope and estimates in AUD.",
    cards: [
      { title: "Business applications", copy: "Create software for operational workflows, records, requests, approvals, reporting and team coordination." },
      { title: "ERP and CRM systems", copy: "Connect functions such as finance, HR, sales, service, inventory and management information around agreed rules." },
      { title: "Portals and self-service", copy: "Give employees, customers, suppliers or partners a clearer way to access information and complete supported tasks." },
      { title: "Integrations and AI features", copy: "Connect compatible systems and add AI where it improves a real process, such as document handling, support or decision insight." },
    ],
    process: [
      { title: "Understand the business", copy: "Clarify the current process, stakeholders, constraints, systems, risks and desired outcome." },
      { title: "Define the first release", copy: "Separate essential functionality from later opportunities so the initial scope remains useful and achievable." },
      { title: "Design the solution", copy: "Plan user journeys, data structures, integrations, permissions, reporting and technical architecture." },
      { title: "Build in increments", copy: "Develop and review the agreed capabilities through a transparent delivery cycle." },
      { title: "Validate the workflows", copy: "Test permissions, integrations, edge cases, performance and representative operational scenarios." },
      { title: "Support improvement", copy: "Deploy the validated system and use agreed support and enhancement cycles as requirements evolve." },
    ],
    useCases: [
      { title: "Construction and property", copy: "Coordinate projects, documents, approvals, suppliers, assets and operational reporting." },
      { title: "Logistics and supply chain", copy: "Connect orders, inventory, delivery status, exceptions and management visibility." },
      { title: "Professional services", copy: "Support engagements, client information, approvals, billing workflows and knowledge access." },
      { title: "Growing Australian businesses", copy: "Replace spreadsheet-heavy processes with software that can adapt as the organisation develops." },
    ],
    faqs: [
      { question: "How much does custom software development cost in Australia?", answer: "Cost depends on scope, integrations, users, security, reporting and the number of workflows involved. Oglas AI provides an AUD estimate after understanding the first release and longer-term requirements." },
      { question: "Can Oglas AI work with our existing software?", answer: "Yes, integration can be designed around compatible systems and available interfaces. The approach is confirmed after a technical review." },
      { question: "Does Oglas AI have an Australian office?", answer: "Oglas AI delivers projects remotely from Dubai and works with Australian businesses through clear communication, agreed overlap hours and online collaboration." },
      { question: "Can AI be added to custom software later?", answer: "Yes. A practical architecture can leave room for AI features such as document processing, assistants, workflow support and decision intelligence when they serve a defined need." },
    ],
    related: [
      { label: "AI dashboard development Australia", href: "/au/ai-dashboard-development-australia/" },
      { label: "How we work with Australian clients", href: "/au/how-we-work/" },
      { label: "Pricing and engagement models", href: "/au/pricing/" },
    ],
  },
  {
    key: "dashboards",
    path: "/au/ai-dashboard-development-australia/",
    title: "AI Dashboards & Decision Intelligence",
    h1: "AI Dashboard Development in Australia",
    eyebrow: "Clearer operational insight for Australian teams",
    summary:
      "Connect business data with dashboards, alerts and AI-assisted analysis so Australian teams can spend less time assembling reports and more time acting on useful signals.",
    description:
      "A dashboard is useful when it helps someone make a decision. Oglas AI designs AI dashboards around the questions Australian organisations need to answer: what changed, where attention is required, which process is slowing down and what action should follow. The work can bring together compatible business systems, define useful metrics and present selected insights through dashboards, alerts and structured summaries.",
    cards: [
      { title: "KPI and management dashboards", copy: "Bring agreed measures into a clearer view for leaders, operations teams, finance, HR or service managers." },
      { title: "Data integration", copy: "Connect compatible sources and establish the definitions, refresh logic and ownership behind important metrics." },
      { title: "Alerts and exception signals", copy: "Surface meaningful changes, thresholds or unusual patterns so teams can investigate earlier." },
      { title: "AI-assisted analysis", copy: "Use AI to summarise selected movements, compare trends or support questions where the data and controls are suitable." },
    ],
    process: [
      { title: "Start with decisions", copy: "Identify the decisions, meetings and operational questions the dashboard should support." },
      { title: "Assess the data", copy: "Review sources, quality, ownership, refresh frequency, access and the definitions used today." },
      { title: "Design the view", copy: "Choose the KPIs, filters, trends, alerts and summaries that are useful to each audience." },
      { title: "Connect and build", copy: "Implement compatible data connections, dashboard views and agreed AI-assisted features." },
      { title: "Validate the signals", copy: "Check calculations, refresh behaviour, access controls and the relevance of generated summaries." },
      { title: "Improve the decision loop", copy: "Refine dashboards as teams learn which information helps them act and which creates noise." },
    ],
    useCases: [
      { title: "Operations", copy: "Monitor work queues, service levels, exceptions, throughput and process performance." },
      { title: "Finance and workforce", copy: "Bring selected financial, payroll, attendance or workforce information into a clearer management view." },
      { title: "Sales and customer service", copy: "Connect pipeline, follow-up, enquiry and service data with useful trend and exception views." },
      { title: "Asset and field operations", copy: "Present selected status, maintenance, safety or site information for faster operational review." },
    ],
    faqs: [
      { question: "What is AI dashboard development in Australia?", answer: "It is the design of dashboards and supporting data workflows that help Australian teams interpret business information and make decisions with less manual reporting effort." },
      { question: "Can an AI dashboard connect to our existing systems?", answer: "It can where suitable APIs, exports or other interfaces are available. Data quality and access should be assessed before the design is finalised." },
      { question: "Will AI make decisions for our team?", answer: "AI-assisted dashboards should support review and decision-making rather than replace appropriate human judgement, especially in regulated or high-impact processes." },
      { question: "How are dashboard projects priced?", answer: "Pricing depends on data sources, users, metrics, refresh requirements, integrations and AI features. Oglas AI scopes and quotes the work in AUD." },
    ],
    related: [
      { label: "Custom software development Australia", href: "/au/custom-software-development-australia/" },
      { label: "AI document processing Australia", href: "/au/ai-document-processing-australia/" },
      { label: "Australia case studies and proof", href: "/au/case-studies/" },
    ],
  },
];

export const auSupportPages = {
  services: { title: "Software and AI Services for Australia", description: "Explore Oglas AI software, automation and AI services for Australian businesses, delivered remotely from Dubai with AUD estimates." },
  how: { title: "How Oglas AI Works with Australian Clients", description: "Learn how Oglas AI delivers software and AI projects for Australian businesses remotely from Dubai, with clear communication and AEST or AEDT overlap." },
  cases: { title: "Oglas AI Australia Case Studies and Proof", description: "See how Oglas AI approaches software, workflow and AI projects that map to the needs of Australian businesses and operational teams." },
  pricing: { title: "Software Development Cost in Australia", description: "Understand how Oglas AI scopes software, automation and AI projects for Australian businesses and provides estimates in AUD." },
  privacy: { title: "Privacy and Data Security for Australia", description: "Understand the privacy, security, access and data-handling questions to address before deploying software or AI for an Australian business." },
  industries: { title: "Industries Oglas AI Supports in Australia", description: "Explore Australian industry use cases for custom software, workflow automation, AI document processing, dashboards and chatbots." },
  faq: { title: "AI and Software Development FAQ Australia", description: "Answers to common Australian questions about software development, workflow automation, AI services, pricing, delivery and privacy." },
  contact: { title: "Contact Oglas AI Australia", description: "Talk to Oglas AI about custom software, workflow automation or AI for your Australian business. Consultation times can be arranged in AEST or AEDT." },
} as const;

export function getAuService(key: string) {
  return auServices.find((service) => service.key === key);
}

export function auCanonical(path: string) {
  return `${AU_BASE}${path}`;
}

export function auMetadata(title: string, description: string, path: string) {
  const url = auCanonical(path);
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: "Oglas AI", locale: "en_AU", type: "website", images: [{ url: "/opengraph-image", alt: "Oglas AI" }] },
    twitter: { card: "summary_large_image" as const, title, description, images: [{ url: "/opengraph-image", alt: "Oglas AI" }] },
  };
}

export function AuStructuredData({ title, description, path, faqs = [], serviceName }: { title: string; description: string; path: string; faqs?: AuFaq[]; serviceName?: string }) {
  const url = auCanonical(path);
  const graph: Record<string, unknown>[] = [
    { "@type": "Organization", "@id": `${AU_BASE}/au/#organization`, name: "Oglas AI", url: AU_BASE, areaServed: { "@type": "Country", name: "Australia" }, sameAs: ["https://www.instagram.com/oglas_ai/", "https://www.facebook.com/profile.php?id=61593560519781", "https://www.linkedin.com/company/oglas-ai/", "https://x.com/oglas_ai"] },
    { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Australia", item: `${AU_BASE}/au/` }, { "@type": "ListItem", position: 2, name: title, item: url }] },
  ];
  if (serviceName) graph.push({ "@type": "Service", "@id": `${url}#service`, name: serviceName, serviceType: serviceName, description, areaServed: { "@type": "Country", name: "Australia" }, provider: { "@type": "Organization", name: "Oglas AI", url: AU_BASE }, url });
  if (faqs.length) graph.push({ "@type": "FAQPage", mainEntity: faqs.map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })) });
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c") }} />;
}

function SectionTitle({ children, supporting }: { children: ReactNode; supporting?: string }) {
  return <div className="max-w-3xl"><h2 className="text-4xl leading-[1.05] text-onyx md:text-[3.2rem]">{children}</h2>{supporting ? <p className="mt-5 text-base leading-8 text-steel md:text-lg">{supporting}</p> : null}</div>;
}

function RegionNotice() {
  return <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-white/75"><span>Remote delivery from Dubai</span><span>AEST/AEDT consultation overlap</span><span>AUD estimates</span></div>;
}

function AuCta({ label = "Book an Australia consultation" }: { label?: string }) {
  return <div className="mt-10 flex flex-wrap items-center gap-4"><Link href="/au/contact/" className="btn btn-light">{label}<ArrowRight className="h-4 w-4" /></Link><Link href="/au/how-we-work/" className="text-sm font-semibold text-onyx underline decoration-brand/30 underline-offset-4">How remote delivery works</Link></div>;
}

function CardGrid({ cards, icon: Icon = CheckCircle2 }: { cards: AuCard[]; icon?: ComponentType<{ className?: string }> }) {
  return <div className="mt-12 grid gap-5 md:grid-cols-2">{cards.map((card) => <article key={card.title} className="rounded-2xl border border-brand/10 bg-white p-7"><Icon className="h-6 w-6 text-emerald" /><h3 className="mt-5 text-xl font-semibold text-onyx">{card.title}</h3><p className="mt-3 text-base leading-8 text-steel">{card.copy}</p></article>)}</div>;
}

function ProcessGrid({ steps }: { steps: AuProcessStep[] }) {
  return <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">{steps.map((step, index) => <article key={step.title} className="rounded-2xl border border-brand/10 bg-pearl p-6"><span className="text-xs font-semibold tracking-[0.16em] text-champagne">0{index + 1}</span><h3 className="mt-5 text-2xl font-semibold text-onyx">{step.title}</h3><p className="mt-3 text-base leading-8 text-steel">{step.copy}</p></article>)}</div>;
}

function FaqList({ faqs }: { faqs: AuFaq[] }) {
  return <div className="mt-10 divide-y divide-black/10 rounded-2xl border border-black/10 bg-white">{faqs.map((faq) => <details key={faq.question} className="group p-6"><summary className="flex cursor-pointer list-none justify-between gap-6 pr-2 text-lg font-semibold text-onyx marker:hidden">{faq.question}<span className="text-emerald transition-transform group-open:rotate-45">+</span></summary><p className="mt-4 max-w-3xl text-base leading-8 text-steel">{faq.answer}</p></details>)}</div>;
}

function RelatedLinks({ links }: { links: { label: string; href: string }[] }) {
  return <div className="mt-12 grid gap-3 sm:grid-cols-3">{links.map((link) => <Link key={link.href} href={link.href} className="rounded-xl border border-brand/10 bg-white p-5 text-sm font-semibold leading-6 text-onyx transition hover:border-brand/30 hover:text-brand">{link.label}<ArrowRight className="mt-3 h-4 w-4 text-emerald" /></Link>)}</div>;
}

export function AustraliaServicePage({ service }: { service: AuService }) {
  return <>
    <AuStructuredData title={service.h1} description={service.summary} path={service.path} serviceName={service.title} faqs={service.faqs} />
    <PageHero eyebrow={service.eyebrow} title={service.h1} summary={service.summary}><RegionNotice /><AuCta /></PageHero>
    <section className="bg-white py-20 md:py-24"><div className="mx-auto w-full max-w-[1160px] px-4"><SectionTitle supporting="Built around the systems, people and decisions that matter to your organisation">A practical approach to {service.title.toLowerCase()}</SectionTitle><div className="mt-8 max-w-4xl space-y-5 text-base leading-8 text-steel md:text-lg"><p>{service.description}</p><p>Australian work is planned with clear scope and honest assumptions. Oglas AI does not present a local office or local-pack presence that it does not have. Instead, we make the delivery model explicit, define the working rhythm, and focus the solution on measurable operational needs.</p></div><CardGrid cards={service.cards} icon={service.key === "chatbots" ? MessageSquare : service.key === "workflow" ? Workflow : service.key === "documents" ? FileText : service.key === "custom-software" ? Layers3 : BarChart3} /></div></section>
    <section className="bg-bloom py-20 md:py-24"><div className="mx-auto w-full max-w-[1160px] px-4"><SectionTitle supporting="A requirements-led delivery model keeps the first release focused and useful">How we deliver {service.title.toLowerCase()}</SectionTitle><ProcessGrid steps={service.process} /></div></section>
    <section className="bg-onyx py-20 text-white md:py-24"><div className="mx-auto w-full max-w-[1160px] px-4"><div className="max-w-3xl"><h2 className="text-4xl leading-[1.05] md:text-[3.2rem]">Australian use cases worth exploring</h2><p className="mt-5 text-base leading-8 text-white/75 md:text-lg">The right use case depends on your process, data, users and existing systems. These examples show where the service may fit without assuming the same solution for every organisation.</p></div><div className="mt-12 grid gap-5 md:grid-cols-2">{service.useCases.map((card) => <article key={card.title} className="rounded-2xl border border-white/10 bg-white/5 p-7"><CheckCircle2 className="h-6 w-6 text-cyan" /><h3 className="mt-5 text-xl font-semibold text-white">{card.title}</h3><p className="mt-3 text-base leading-8 text-white/75">{card.copy}</p></article>)}</div></div></section>
    <section className="bg-white py-20 md:py-24"><div className="mx-auto w-full max-w-[960px] px-4"><SectionTitle supporting="Direct answers for Australian buyers">Frequently asked questions</SectionTitle><FaqList faqs={service.faqs} /><RelatedLinks links={service.related} /></div></section>
    <section className="bg-mesh overflow-hidden py-16 md:py-20"><div className="mx-auto flex w-full max-w-[1160px] flex-col gap-6 px-4 md:flex-row md:items-center md:justify-between"><div className="max-w-3xl"><p className="pill-glass">Oglas AI Australia</p><h2 className="mt-5 text-4xl leading-[1.05] text-white md:text-[3.2rem]">Plan the right first release for your Australian business</h2><p className="mt-5 text-base leading-8 text-white/75 md:text-lg">Bring your current process, systems and questions. We can discuss the opportunity, delivery model, timing and an AUD estimate around your requirements.</p></div><TalkToOglas className="btn btn-light shrink-0" defaultProjectType={service.title}>Book a Free Consultation<ArrowRight className="h-4 w-4" /></TalkToOglas></div></section>
  </>;
}

export function AustraliaHubPage() {
  const cards = auServices.map((service) => ({ title: service.title, copy: service.summary, href: service.path }));
  return <>
    <AuStructuredData title="AI Solutions Company Australia" description="Oglas AI helps Australian businesses with custom software, workflow automation and practical AI, delivered remotely from Dubai." path="/au/" />
    <PageHero eyebrow="Oglas AI Australia" title="AI Solutions Company for Australian Businesses" summary="Oglas AI helps Australian organisations improve operations through custom software, workflow automation and practical AI. We deliver remotely from Dubai with clear communication, AEST or AEDT consultation overlap and AUD estimates."><RegionNotice /><AuCta label="Start an Australia consultation" /></PageHero>
    <section className="bg-white py-20 md:py-24"><div className="mx-auto w-full max-w-[1160px] px-4"><SectionTitle supporting="A focused Australia section for businesses that need useful systems, not generic technology">Software and AI built around the way work gets done</SectionTitle><div className="mt-8 max-w-4xl space-y-5 text-base leading-8 text-steel md:text-lg"><p>Australian businesses often manage a mix of legacy systems, spreadsheets, specialist software and manual coordination. Oglas AI works with the people responsible for those processes to understand what should improve, what must stay reliable and where software or AI can create practical value.</p><p>There is no Australian office or Australian entity to imply here. Our delivery model is remote from Dubai, with agreed communication, documented scope and consultation times arranged for Australian working hours. That keeps the relationship honest while giving Australian teams access to a dedicated software and AI partner.</p></div><div className="mt-12 grid gap-5 md:grid-cols-3"><article className="rounded-2xl border border-brand/10 bg-pearl p-7"><Workflow className="h-7 w-7 text-emerald" /><h3 className="mt-5 text-xl font-semibold text-onyx">Automate recurring work</h3><p className="mt-3 text-base leading-8 text-steel">Connect requests, approvals, documents, tasks and notifications around real operating rules.</p></article><article className="rounded-2xl border border-brand/10 bg-pearl p-7"><Database className="h-7 w-7 text-emerald" /><h3 className="mt-5 text-xl font-semibold text-onyx">Make business data useful</h3><p className="mt-3 text-base leading-8 text-steel">Turn selected documents, systems and metrics into information teams can review and act on.</p></article><article className="rounded-2xl border border-brand/10 bg-pearl p-7"><ShieldCheck className="h-7 w-7 text-emerald" /><h3 className="mt-5 text-xl font-semibold text-onyx">Keep delivery clear</h3><p className="mt-3 text-base leading-8 text-steel">Define scope, access, testing, ownership and support before a solution is released.</p></article></div></div></section>
    <section className="bg-bloom py-20 md:py-24"><div className="mx-auto w-full max-w-[1160px] px-4"><SectionTitle supporting="Start with the service closest to the process you want to improve">Priority services for Australia</SectionTitle><div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">{cards.map((card) => <Link key={card.href} href={card.href} className="group rounded-2xl border border-brand/10 bg-white p-7 transition hover:-translate-y-1 hover:border-brand/30"><p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand">Australia service</p><h3 className="mt-5 text-2xl font-semibold text-onyx">{card.title}</h3><p className="mt-3 text-base leading-8 text-steel">{card.copy}</p><ArrowRight className="mt-6 h-5 w-5 text-emerald transition group-hover:translate-x-1" /></Link>)}</div></div></section>
    <section className="bg-white py-20 md:py-24"><div className="mx-auto w-full max-w-[1160px] px-4"><SectionTitle supporting="Trust is earned through clarity, proof and useful delivery">Explore the Australia plan</SectionTitle><div className="mt-12 grid gap-5 md:grid-cols-3"><Link href="/au/services/" className="rounded-2xl border border-brand/10 bg-pearl p-7"><h3 className="text-xl font-semibold text-onyx">All Australia services</h3><p className="mt-3 text-base leading-8 text-steel">See the priority service set and how the services connect.</p></Link><Link href="/au/how-we-work/" className="rounded-2xl border border-brand/10 bg-pearl p-7"><h3 className="text-xl font-semibold text-onyx">How remote delivery works</h3><p className="mt-3 text-base leading-8 text-steel">Understand communication, overlap hours, scope and support.</p></Link><Link href="/au/case-studies/" className="rounded-2xl border border-brand/10 bg-pearl p-7"><h3 className="text-xl font-semibold text-onyx">Case studies and proof</h3><p className="mt-3 text-base leading-8 text-steel">See relevant delivery patterns without invented Australian claims.</p></Link><Link href="/au/pricing/" className="rounded-2xl border border-brand/10 bg-pearl p-7"><h3 className="text-xl font-semibold text-onyx">Pricing in AUD</h3><p className="mt-3 text-base leading-8 text-steel">Understand what changes scope and how estimates are prepared.</p></Link><Link href="/au/privacy-and-data-security/" className="rounded-2xl border border-brand/10 bg-pearl p-7"><h3 className="text-xl font-semibold text-onyx">Privacy and data security</h3><p className="mt-3 text-base leading-8 text-steel">Start the right questions before using AI or sensitive business data.</p></Link><Link href="/au/industries/" className="rounded-2xl border border-brand/10 bg-pearl p-7"><h3 className="text-xl font-semibold text-onyx">Australian industries</h3><p className="mt-3 text-base leading-8 text-steel">Explore mining, construction, logistics, healthcare, retail and services.</p></Link><Link href="/au/faq/" className="rounded-2xl border border-brand/10 bg-pearl p-7"><h3 className="text-xl font-semibold text-onyx">Australia FAQ</h3><p className="mt-3 text-base leading-8 text-steel">Get direct answers about delivery, pricing, privacy and capability.</p></Link><Link href="/au/contact/" className="rounded-2xl border border-brand/10 bg-pearl p-7"><h3 className="text-xl font-semibold text-onyx">Contact and consultation</h3><p className="mt-3 text-base leading-8 text-steel">Start a conversation around your Australian business process.</p></Link></div></div></section>
    <section className="bg-mesh overflow-hidden py-16 md:py-20"><div className="mx-auto flex w-full max-w-[1160px] flex-col gap-6 px-4 md:flex-row md:items-center md:justify-between"><div className="max-w-3xl"><p className="pill-glass">Australia and global delivery</p><h2 className="mt-5 text-4xl leading-[1.05] text-white md:text-[3.2rem]">Start with one operational bottleneck</h2><p className="mt-5 text-base leading-8 text-white/75 md:text-lg">Tell us what is slowing the team down. We will help you decide whether custom software, automation or practical AI is the right next step.</p></div><Link href="/au/contact/" className="btn btn-light shrink-0">Book an Australia consultation<ArrowRight className="h-4 w-4" /></Link></div></section>
  </>;
}

export function AustraliaServicesPage() {
  return <><AuStructuredData title={auSupportPages.services.title} description={auSupportPages.services.description} path="/au/services/" /><PageHero eyebrow="Australia services" title="Software and AI Services for Australia" summary={auSupportPages.services.description}><RegionNotice /><AuCta /></PageHero><section className="bg-white py-20 md:py-24"><div className="mx-auto w-full max-w-[1160px] px-4"><SectionTitle supporting="Five focused service pages form the first Australia launch set">Choose the service closest to your next business outcome</SectionTitle><div className="mt-12 grid gap-5 md:grid-cols-2">{auServices.map((service) => <Link key={service.key} href={service.path} className="group rounded-2xl border border-brand/10 bg-pearl p-7 transition hover:-translate-y-1 hover:border-brand/30"><p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand">{service.eyebrow}</p><h2 className="mt-5 text-2xl font-semibold text-onyx">{service.title}</h2><p className="mt-3 text-base leading-8 text-steel">{service.summary}</p><ArrowRight className="mt-6 h-5 w-5 text-emerald transition group-hover:translate-x-1" /></Link>)}</div><div className="mt-12 max-w-3xl space-y-5 text-base leading-8 text-steel md:text-lg"><p>The broader Oglas AI capability set also includes ERP and payroll automation, computer vision, industrial IoT, marketing automation and ESS and HR portals. These can be assessed for an Australian project when the first service and industry demand data show a clear opportunity.</p><p>Each Australia page is written for Australian buyers rather than copying the UAE pages. The delivery model remains explicit: remote from Dubai, with agreed communication and AUD estimates.</p></div></div></section></>;
}

export function AustraliaHowWeWorkPage() {
  const cards: AuCard[] = [
    { title: "Remote from Dubai", copy: "Oglas AI does not present a fictional Australian office. Projects are delivered remotely by a Dubai-based team with clear ownership and online collaboration." },
    { title: "Australian working overlap", copy: "Consultation and review times can be arranged in AEST or AEDT so Australian stakeholders have a predictable communication rhythm." },
    { title: "AUD estimates", copy: "Commercial discussions and project estimates for Australian opportunities are presented in AUD, with assumptions made visible." },
    { title: "Documented delivery", copy: "Requirements, scope, decisions, access, testing and support expectations are recorded so the project does not depend on informal assumptions." },
    { title: "Clear escalation", copy: "Questions, risks, changes and exceptions have an agreed route so decisions can be made without hidden delays." },
    { title: "Practical support", copy: "After launch, support and improvement work can be planned around the system, users and response expectations agreed for the project." },
  ];
  return <><AuStructuredData title={auSupportPages.how.title} description={auSupportPages.how.description} path="/au/how-we-work/" /><PageHero eyebrow="Australia delivery model" title="How Oglas AI Works with Australian Clients" summary={auSupportPages.how.description}><RegionNotice /><AuCta /></PageHero><section className="bg-white py-20 md:py-24"><div className="mx-auto w-full max-w-[1160px] px-4"><SectionTitle supporting="The delivery model is part of the decision, not something to discover after signing">A clear remote model for Australian projects</SectionTitle><div className="mt-8 max-w-4xl space-y-5 text-base leading-8 text-steel md:text-lg"><p>Australian businesses can work with Oglas AI without being told that we have a local office, local address or local entity that does not exist. Our team delivers remotely from Dubai. The advantage is access to a dedicated software and AI team, with communication, scope and working hours agreed around the people involved.</p><p>Before development begins, we discuss the problem, the systems involved, the users, the information that needs protection and the outcome that would make the work worthwhile. If the right answer is not custom software or AI, that should be clear too.</p></div><CardGrid cards={cards} icon={Clock3} /></div></section><section className="bg-bloom py-20 md:py-24"><div className="mx-auto w-full max-w-[1160px] px-4"><SectionTitle supporting="A structured sequence helps the team make progress without losing the business context">From first conversation to improvement</SectionTitle><ProcessGrid steps={[{ title: "Conversation", copy: "Discuss the current process, the people involved and the result you want to improve." }, { title: "Discovery", copy: "Review requirements, systems, data, risks and the first release that can create value." }, { title: "Proposal", copy: "Receive a clear scope, assumptions, delivery approach, timeline and AUD estimate." }, { title: "Build", copy: "Review working increments and resolve decisions as the solution takes shape." }, { title: "Validate", copy: "Test the agreed workflows, roles, integrations and exception cases." }, { title: "Launch", copy: "Deploy the validated release and agree the support and improvement rhythm." }]} /></div></section><section className="bg-mesh overflow-hidden py-16 md:py-20"><div className="mx-auto flex w-full max-w-[1160px] flex-col gap-6 px-4 md:flex-row md:items-center md:justify-between"><div className="max-w-3xl"><p className="pill-glass">Ready to discuss the fit?</p><h2 className="mt-5 text-4xl leading-[1.05] text-white md:text-[3.2rem]">Bring the process, not a perfect brief</h2><p className="mt-5 text-base leading-8 text-white/75 md:text-lg">A first conversation can start with the bottleneck, current tools and questions your team is already asking.</p></div><Link href="/au/contact/" className="btn btn-light shrink-0">Book an Australia consultation<ArrowRight className="h-4 w-4" /></Link></div></section></>;
}

export function AustraliaCaseStudiesPage() {
  const cases: AuCard[] = [
    { title: "Employee self-service and HR operations", copy: "A portal-led workflow reduced repetitive HR questions and gave employees a clearer way to raise requests and follow status. The result is a useful reference for Australian organisations reviewing employee portals and workflow automation." },
    { title: "Payroll and connected operations", copy: "A connected payroll and employee process reduced manual coordination and created a more structured operating environment. The numbers and scope should be assessed against the requirements of each Australian project." },
    { title: "Operational dashboards", copy: "A decision-focused dashboard approach can bring selected business information together so teams spend less time assembling reports and more time reviewing exceptions and trends." },
    { title: "Document and workflow automation", copy: "Document extraction, validation and routing can reduce repeated data entry when the document set, rules and review responsibilities are defined clearly." },
  ];
  return <><AuStructuredData title={auSupportPages.cases.title} description={auSupportPages.cases.description} path="/au/case-studies/" /><PageHero eyebrow="Australia proof" title="Case Studies and Proof for Australian Buyers" summary="Oglas AI uses real delivery experience from UAE and India projects to show how software, workflow and AI solutions can improve operations. Client names and numbers are only used where they can be supported; otherwise the example is described honestly and without invented Australian claims."><RegionNotice /><AuCta label="Discuss a similar problem" /></PageHero><section className="bg-white py-20 md:py-24"><div className="mx-auto w-full max-w-[1160px] px-4"><SectionTitle supporting="Proof should help you judge the approach, not create a false impression of local presence">Relevant delivery patterns</SectionTitle><CardGrid cards={cases} icon={CheckCircle2} /><div className="mt-12 max-w-3xl space-y-5 text-base leading-8 text-steel md:text-lg"><p>These examples are intended to help Australian buyers recognise the types of problems Oglas AI works on: repetitive administration, disconnected processes, payroll and employee operations, document-heavy work and unclear management information.</p><p>As Australian projects are completed, this section can be expanded with permission-based case studies, client names, testimonials and measurable outcomes. Until then, we will not imply that a project was delivered for an Australian client when it was not.</p></div></div></section><section className="bg-bloom py-20 md:py-24"><div className="mx-auto w-full max-w-[1160px] px-4"><SectionTitle supporting="A good case study connects the starting problem to the delivered system and measured result">What future Australian proof should include</SectionTitle><ProcessGrid steps={[{ title: "Context", copy: "What was the organisation trying to improve, and who was affected?" }, { title: "Constraint", copy: "Which systems, rules, data or operational conditions shaped the work?" }, { title: "Solution", copy: "What was designed, built or integrated, and how did people use it?" }, { title: "Measure", copy: "Which result can be supported with a real number, comparison or documented outcome?" }, { title: "Permission", copy: "What can be named, quoted and shown publicly with the client's approval?" }, { title: "Lesson", copy: "What should another Australian business understand before starting a similar project?" }]} /></div></section></>;
}

export function AustraliaPricingPage() {
  const cards: AuCard[] = [
    { title: "Focused automation", copy: "A contained workflow, document process or internal tool can be scoped as a focused first release when the process and integrations are clear." },
    { title: "Business application", copy: "A larger application, portal, dashboard or connected workflow needs a broader review of users, data, integrations and support." },
    { title: "Operational platform", copy: "A multi-team system or AI-enabled platform requires staged architecture, testing, access controls and a longer improvement plan." },
  ];
  return <><AuStructuredData title={auSupportPages.pricing.title} description={auSupportPages.pricing.description} path="/au/pricing/" /><PageHero eyebrow="AUD pricing and engagement" title="Software Development Cost in Australia" summary="Oglas AI provides scope-led estimates in AUD for Australian software, workflow automation and AI projects. We do not publish a misleading one-size-fits-all price because the cost depends on the process, systems, users, integrations and controls involved."><RegionNotice /><AuCta label="Request an AUD estimate" /></PageHero><section className="bg-white py-20 md:py-24"><div className="mx-auto w-full max-w-[1160px] px-4"><SectionTitle supporting="The useful question is not only what software costs, but what the first release needs to achieve">How we scope an Australian project</SectionTitle><div className="mt-8 max-w-4xl space-y-5 text-base leading-8 text-steel md:text-lg"><p>Australian businesses can request an estimate in AUD after a focused discovery conversation. We look at the process being improved, the users and roles involved, existing systems, data and document needs, integrations, security expectations, testing, deployment and the support model.</p><p>A first release is often a better starting point than trying to price an entire future platform at once. The proposal should make the assumptions visible so you can compare options and decide what to build now, what to defer and what to validate first.</p></div><CardGrid cards={cards} icon={DollarSignIcon} /></div></section><section className="bg-bloom py-20 md:py-24"><div className="mx-auto w-full max-w-[1160px] px-4"><SectionTitle supporting="An estimate becomes more useful when it explains what changes the number">What affects the estimate</SectionTitle><CardGrid cards={[{ title: "Scope and workflow complexity", copy: "More roles, decisions, exceptions, permissions and reporting create more design and testing work." }, { title: "Integrations and data", copy: "Existing system interfaces, data quality, imports, synchronisation and document variation affect the technical approach." }, { title: "Security and support", copy: "Access controls, audit information, environments, testing and post-launch response expectations should be agreed early." }, { title: "AI suitability", copy: "AI features need suitable data, clear review boundaries, quality testing and a defined business purpose." }]} /></div></section><section className="bg-onyx py-20 text-white md:py-24"><div className="mx-auto w-full max-w-[1160px] px-4"><h2 className="max-w-3xl text-4xl leading-[1.05] md:text-[3.2rem]">A transparent estimate starts with a real process</h2><p className="mt-5 max-w-3xl text-base leading-8 text-white/75 md:text-lg">Share the current workflow, the systems involved and what success would look like. We will help separate must-have scope from future options before presenting an AUD estimate.</p><Link href="/au/contact/" className="btn btn-light mt-9">Request an AUD estimate<ArrowRight className="h-4 w-4" /></Link></div></section></>;
}

function DollarSignIcon({ className = "" }: { className?: string }) { return <span aria-hidden className={`block h-6 w-6 rounded-full border-2 border-emerald text-center text-sm font-bold leading-5 text-emerald ${className}`}>$</span>; }

export function AustraliaPrivacyPage() {
  const cards: AuCard[] = [
    { title: "Purpose and data minimisation", copy: "Start with the information the workflow actually needs and avoid collecting data simply because a system can store it." },
    { title: "Access and permissions", copy: "Define who can view, change, export or approve information and how access should be reviewed." },
    { title: "Retention and deletion", copy: "Agree how long information is needed, where it is retained and how it is removed or archived when appropriate." },
    { title: "AI review boundaries", copy: "Decide where AI may assist, where a person must review, and how uncertain or sensitive outputs are handled." },
  ];
  return <><AuStructuredData title={auSupportPages.privacy.title} description={auSupportPages.privacy.description} path="/au/privacy-and-data-security/" /><PageHero eyebrow="Australian privacy and security" title="Privacy and Data Security for Australia" summary="Plan software and AI with privacy, security, access, retention and intellectual-property questions in view. This page is practical guidance, not legal advice, and requirements should be confirmed with your advisers."><RegionNotice /><AuCta /></PageHero><section className="bg-white py-20 md:py-24"><div className="mx-auto w-full max-w-[1160px] px-4"><SectionTitle supporting="Privacy should be designed into the workflow, not added as a final paragraph">Questions to address before deployment</SectionTitle><div className="mt-8 max-w-4xl space-y-5 text-base leading-8 text-steel md:text-lg"><p>Australian organisations should consider the information being collected, the purpose for using it, access responsibilities, retention, third-party services, security controls and the way people can raise questions or requests. The Privacy Act 1988 and Australian Privacy Principles may be relevant depending on the organisation and activity.</p><p>Oglas AI can help map these questions into the software and workflow design. We do not claim Australian certification, compliance or data residency unless it has been specifically confirmed for the proposed project.</p></div><CardGrid cards={cards} icon={LockKeyhole} /></div></section><section className="bg-bloom py-20 md:py-24"><div className="mx-auto w-full max-w-[1160px] px-4"><SectionTitle supporting="Security and privacy decisions should be visible in the project scope">A practical review sequence</SectionTitle><ProcessGrid steps={[{ title: "Identify information", copy: "List the personal, confidential, operational and public information the solution will handle." }, { title: "Map the flow", copy: "Record where information comes from, where it goes, who uses it and which systems are involved." }, { title: "Set controls", copy: "Define permissions, authentication, audit information, review steps and exception handling." }, { title: "Confirm providers", copy: "Review relevant hosting, AI, integration and support providers against the project's requirements." }, { title: "Test access", copy: "Check normal, restricted, expired, exported and changed-user scenarios before launch." }, { title: "Review changes", copy: "Revisit controls when the workflow, data, provider or intended use changes." }]} /></div></section><section className="bg-onyx py-20 text-white md:py-24"><div className="mx-auto w-full max-w-[1160px] px-4"><h2 className="max-w-3xl text-4xl leading-[1.05] md:text-[3.2rem]">Protect the information your process depends on</h2><p className="mt-5 max-w-3xl text-base leading-8 text-white/75 md:text-lg">Bring your privacy and security questions into the first conversation so the proposed architecture and workflow reflect them.</p><Link href="/au/contact/" className="btn btn-light mt-9">Discuss privacy and security<ArrowRight className="h-4 w-4" /></Link></div></section></>;
}

export function AustraliaIndustriesPage() {
  const industries: AuCard[] = [
    { title: "Mining and resources", copy: "Connect operational information, documents, approvals, alerts and reporting around the realities of distributed sites and teams." },
    { title: "Construction and property", copy: "Support project, supplier, document, approval, asset and service workflows with clearer ownership." },
    { title: "Logistics and supply chain", copy: "Improve visibility across orders, inventory, delivery status, exceptions and recurring coordination." },
    { title: "Healthcare operations", copy: "Organise approved administrative information and workflows while keeping appropriate professional judgement in the process." },
    { title: "Retail and e-commerce", copy: "Connect customer, product, service, inventory and internal processes around the information teams need." },
    { title: "Professional services and finance", copy: "Build controlled workflows for clients, documents, approvals, reporting, knowledge and recurring operations." },
  ];
  return <><AuStructuredData title={auSupportPages.industries.title} description={auSupportPages.industries.description} path="/au/industries/" /><PageHero eyebrow="Australian industries" title="Industries Oglas AI Supports in Australia" summary={auSupportPages.industries.description}><RegionNotice /><AuCta /></PageHero><section className="bg-white py-20 md:py-24"><div className="mx-auto w-full max-w-[1160px] px-4"><SectionTitle supporting="The industry context changes the workflow, data and controls a useful solution needs">Explore the operating context</SectionTitle><CardGrid cards={industries} icon={Network} /><p className="mt-12 max-w-3xl text-base leading-8 text-steel md:text-lg">These are starting points, not claims that every organisation in an industry has the same requirements. A useful project begins with the process, systems and outcome of the specific business.</p></div></section></>;
}

export function AustraliaFaqPage() {
  const faqs: AuFaq[] = [
    { question: "Does Oglas AI have an office in Australia?", answer: "No. Oglas AI delivers Australian projects remotely from Dubai and does not present a fictional Australian office or address." },
    { question: "Can Australian projects be quoted in AUD?", answer: "Yes. Oglas AI can scope and present estimates in AUD, with assumptions and exclusions made visible." },
    { question: "Can consultation times be arranged in AEST or AEDT?", answer: "Yes. Consultation and review times can be arranged around Australian working hours where required." },
    { question: "What software services does Oglas AI provide in Australia?", answer: "The first Australia service set covers custom software, workflow automation, AI chatbots, AI document processing and AI dashboard development." },
    { question: "Can Oglas AI work with our existing systems?", answer: "Often yes, where suitable APIs, exports or other interfaces are available. Compatibility and data requirements are assessed before integration is confirmed." },
    { question: "What does custom software cost in Australia?", answer: "There is no responsible fixed price without understanding scope, users, integrations, security and testing. Oglas AI provides an AUD estimate after discovery." },
    { question: "How should Australian privacy requirements be handled?", answer: "The project should consider the Privacy Act 1988, Australian Privacy Principles and the organisation's specific obligations with appropriate legal and security advice." },
    { question: "Can Oglas AI claim Australian compliance or local data hosting?", answer: "Only where it has been specifically confirmed for the proposed project. Oglas AI does not make unsupported certification, compliance or data-residency claims." },
  ];
  return <><AuStructuredData title={auSupportPages.faq.title} description={auSupportPages.faq.description} path="/au/faq/" faqs={faqs} /><PageHero eyebrow="Australia FAQ" title="AI and Software Development FAQ Australia" summary={auSupportPages.faq.description}><RegionNotice /><AuCta /></PageHero><section className="bg-white py-20 md:py-24"><div className="mx-auto w-full max-w-[960px] px-4"><SectionTitle supporting="Short, direct answers for Australian buyers">Frequently asked questions</SectionTitle><FaqList faqs={faqs} /></div></section></>;
}

export function AustraliaContactPage() {
  return <><AuStructuredData title={auSupportPages.contact.title} description={auSupportPages.contact.description} path="/au/contact/" /><PageHero eyebrow="Australia consultation" title="Contact Oglas AI Australia" summary={auSupportPages.contact.description}><RegionNotice /><div className="mt-8"><TalkToOglas className="btn btn-light" defaultProjectType="Australia software and AI consultation">Book a Free Consultation<ArrowRight className="h-4 w-4" /></TalkToOglas></div></PageHero><section className="bg-white py-20 md:py-24"><div className="mx-auto grid w-full max-w-[1160px] gap-12 px-4 lg:grid-cols-[0.9fr_1.1fr]"><div><SectionTitle supporting="Start with the business problem and the current process">What to bring to the conversation</SectionTitle><div className="mt-8 space-y-4 text-base leading-8 text-steel md:text-lg"><p>The first conversation does not need a finished brief. Bring the bottleneck, current tools, people involved, documents or data that matter, and what you would like to improve.</p><ul className="space-y-3">{["The process that is slow, repetitive or difficult to track", "The systems and spreadsheets the team uses today", "The users, approvals, reports or integrations involved", "The timing, security and budget questions you need answered"].map((item) => <li key={item} className="flex items-start gap-3"><CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-emerald" />{item}</li>)}</ul></div></div><div className="rounded-3xl bg-bloom p-8 md:p-10"><p className="pill">Australia delivery</p><h2 className="mt-6 text-3xl leading-tight text-onyx">Remote from Dubai, planned around Australian stakeholders</h2><p className="mt-5 text-base leading-8 text-steel">Oglas AI can arrange consultation and review times in AEST or AEDT, scope the work in AUD and explain the delivery model before any project decision.</p><TalkToOglas className="btn btn-dark mt-8" defaultProjectType="Australia software and AI consultation">Talk to Oglas AI<ArrowRight className="h-4 w-4" /></TalkToOglas></div></div></section></>;
}

export const auRouteKeys = ["services", "ai-chatbot-development-australia", "workflow-automation-services-australia", "ai-document-processing-australia", "custom-software-development-australia", "ai-dashboard-development-australia", "how-we-work", "case-studies", "pricing", "privacy-and-data-security", "industries", "faq", "contact"] as const;
